"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _classPrivateFieldGet2 = _interopRequireDefault(require("@babel/runtime/helpers/classPrivateFieldGet"));
var _classPrivateFieldSet2 = _interopRequireDefault(require("@babel/runtime/helpers/classPrivateFieldSet"));
var _viem = require("viem");
var _chains = require("viem/chains");
var _ens = require("viem/ens");
function _classPrivateMethodInitSpec(obj, privateSet) { _checkPrivateRedeclaration(obj, privateSet); privateSet.add(obj); }
function _classPrivateFieldInitSpec(obj, privateMap, value) { _checkPrivateRedeclaration(obj, privateMap); privateMap.set(obj, value); }
function _checkPrivateRedeclaration(obj, privateCollection) { if (privateCollection.has(obj)) { throw new TypeError("Cannot initialize the same private elements twice on an object"); } }
function _classPrivateMethodGet(receiver, privateSet, fn) { if (!privateSet.has(receiver)) { throw new TypeError("attempted to get private field on non-instance"); } return fn; }
var _result = /*#__PURE__*/new WeakMap();
var _error = /*#__PURE__*/new WeakMap();
var _provider = /*#__PURE__*/new WeakMap();
var _getEnsClient = /*#__PURE__*/new WeakSet();
var UtilsWallet = /*#__PURE__*/function () {
  function UtilsWallet() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    (0, _classCallCheck2["default"])(this, UtilsWallet);
    // ENS is resolved by viem through the Universal Resolver, using the SDK's own provider for RPC calls
    _classPrivateMethodInitSpec(this, _getEnsClient);
    _classPrivateFieldInitSpec(this, _result, {
      writable: true,
      value: void 0
    });
    _classPrivateFieldInitSpec(this, _error, {
      writable: true,
      value: void 0
    });
    _classPrivateFieldInitSpec(this, _provider, {
      writable: true,
      value: void 0
    });
    (0, _classPrivateFieldSet2["default"])(this, _result, options === null || options === void 0 ? void 0 : options.result);
    (0, _classPrivateFieldSet2["default"])(this, _error, options === null || options === void 0 ? void 0 : options.error);
    (0, _classPrivateFieldSet2["default"])(this, _provider, options === null || options === void 0 ? void 0 : options.provider);
  }
  (0, _createClass2["default"])(UtilsWallet, [{
    key: "reverseEnsLookup",
    value: function () {
      var _reverseEnsLookup = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee(options) {
        var client, ensName;
        return _regenerator["default"].wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 3;
              return _classPrivateMethodGet(this, _getEnsClient, _getEnsClient2).call(this);
            case 3:
              client = _context.sent;
              _context.next = 6;
              return client.getEnsName({
                address: options.address
              });
            case 6:
              ensName = _context.sent;
              return _context.abrupt("return", (0, _classPrivateFieldGet2["default"])(this, _result).handle({
                ens: ensName || null
              }));
            case 10:
              _context.prev = 10;
              _context.t0 = _context["catch"](0);
              return _context.abrupt("return", (0, _classPrivateFieldGet2["default"])(this, _error).handle(_context.t0, null, options));
            case 13:
            case "end":
              return _context.stop();
          }
        }, _callee, this, [[0, 10]]);
      }));
      function reverseEnsLookup(_x) {
        return _reverseEnsLookup.apply(this, arguments);
      }
      return reverseEnsLookup;
    }()
  }, {
    key: "ensLookup",
    value: function () {
      var _ensLookup = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee2(options) {
        var client, address;
        return _regenerator["default"].wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _context2.prev = 0;
              _context2.next = 3;
              return _classPrivateMethodGet(this, _getEnsClient, _getEnsClient2).call(this);
            case 3:
              client = _context2.sent;
              _context2.next = 6;
              return client.getEnsAddress({
                name: (0, _ens.normalize)(options.ensName)
              });
            case 6:
              address = _context2.sent;
              return _context2.abrupt("return", (0, _classPrivateFieldGet2["default"])(this, _result).handle({
                address: address || null
              }));
            case 10:
              _context2.prev = 10;
              _context2.t0 = _context2["catch"](0);
              return _context2.abrupt("return", (0, _classPrivateFieldGet2["default"])(this, _error).handle(_context2.t0, null, options));
            case 13:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this, [[0, 10]]);
      }));
      function ensLookup(_x2) {
        return _ensLookup.apply(this, arguments);
      }
      return ensLookup;
    }()
  }]);
  return UtilsWallet;
}();
function _getEnsClient2() {
  return _getEnsClient3.apply(this, arguments);
}
function _getEnsClient3() {
  _getEnsClient3 = (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee4() {
    var provider, _yield$provider$getNe, chainId;
    return _regenerator["default"].wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          provider = (0, _classPrivateFieldGet2["default"])(this, _provider);
          _context4.next = 3;
          return provider.getNetwork();
        case 3:
          _yield$provider$getNe = _context4.sent;
          chainId = _yield$provider$getNe.chainId;
          return _context4.abrupt("return", (0, _viem.createPublicClient)({
            chain: [_chains.mainnet, _chains.sepolia].find(function (chain) {
              return chain.id === Number(chainId);
            }),
            transport: (0, _viem.custom)({
              request: function request(_ref) {
                return (0, _asyncToGenerator2["default"])( /*#__PURE__*/_regenerator["default"].mark(function _callee3() {
                  var method, params, _e$info, response;
                  return _regenerator["default"].wrap(function _callee3$(_context3) {
                    while (1) switch (_context3.prev = _context3.next) {
                      case 0:
                        method = _ref.method, params = _ref.params;
                        _context3.prev = 1;
                        _context3.next = 4;
                        return provider.send(method, params);
                      case 4:
                        return _context3.abrupt("return", _context3.sent);
                      case 7:
                        _context3.prev = 7;
                        _context3.t0 = _context3["catch"](1);
                        // Ethers wraps the JSON-RPC error (v5: e.error, v5 WebSocket: e.response, v6: e.info.error).
                        // Viem needs the original to read revert data.
                        response = typeof (_context3.t0 === null || _context3.t0 === void 0 ? void 0 : _context3.t0.response) === 'string' ? JSON.parse(_context3.t0.response) : null;
                        throw (_context3.t0 === null || _context3.t0 === void 0 ? void 0 : _context3.t0.error) || (_context3.t0 === null || _context3.t0 === void 0 ? void 0 : (_e$info = _context3.t0.info) === null || _e$info === void 0 ? void 0 : _e$info.error) || (response === null || response === void 0 ? void 0 : response.error) || _context3.t0;
                      case 11:
                      case "end":
                        return _context3.stop();
                    }
                  }, _callee3, null, [[1, 7]]);
                }))();
              }
            })
          }));
        case 6:
        case "end":
          return _context4.stop();
      }
    }, _callee4, this);
  }));
  return _getEnsClient3.apply(this, arguments);
}
var _default = UtilsWallet;
exports["default"] = _default;