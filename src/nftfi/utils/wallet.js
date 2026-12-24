import { createPublicClient, custom } from 'viem';
import { mainnet, sepolia } from 'viem/chains';
import { normalize } from 'viem/ens';

class UtilsWallet {
  #result;
  #error;
  #provider;

  constructor(options = {}) {
    this.#result = options?.result;
    this.#error = options?.error;
    this.#provider = options?.provider;
  }

  // ENS is resolved by viem through the Universal Resolver, using the SDK's own provider for RPC calls
  async #getEnsClient() {
    const provider = this.#provider;
    const { chainId } = await provider.getNetwork();
    return createPublicClient({
      chain: [mainnet, sepolia].find(chain => chain.id === Number(chainId)),
      transport: custom({
        async request({ method, params }) {
          try {
            return await provider.send(method, params);
          } catch (e) {
            // Ethers wraps the JSON-RPC error (v5: e.error, v5 WebSocket: e.response, v6: e.info.error).
            // Viem needs the original to read revert data.
            const response = typeof e?.response === 'string' ? JSON.parse(e.response) : null;
            throw e?.error || e?.info?.error || response?.error || e;
          }
        }
      })
    });
  }

  async reverseEnsLookup(options) {
    try {
      const client = await this.#getEnsClient();
      const ensName = await client.getEnsName({ address: options.address });
      return this.#result.handle({
        ens: ensName || null
      });
    } catch (e) {
      return this.#error.handle(e, null, options);
    }
  }

  async ensLookup(options) {
    try {
      const client = await this.#getEnsClient();
      const address = await client.getEnsAddress({ name: normalize(options.ensName) });
      return this.#result.handle({
        address: address || null
      });
    } catch (e) {
      return this.#error.handle(e, null, options);
    }
  }
}

export default UtilsWallet;
