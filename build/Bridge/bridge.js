export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
    (function(global, globalThis, window, $app_exports$, $app_evaluate$) {
        var setTimeout = global.setTimeout;
        var setInterval = global.setInterval;
        var clearTimeout = global.clearTimeout;
        var clearInterval = global.clearInterval;
        var $app_require$1 = global.$app_require$ || org_app_require;
        var createPageHandler = function() {
            return (()=>{
                var __webpack_modules__ = {
                    "./src/common/scripts/fetchbridge.js" (__unused_rspack_module, exports) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports["default"] = void 0;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.fetch"));
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        var _system3 = _interopRequireDefault($app_require$1("@app-module/system.interconnect"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var LOCAL_PROTOCOL_VERSION = 3;
                        var LOCAL_CHUNK_SUPPORTED = true;
                        var LOCAL_MAX_CHUNK_SIZE = 4096;
                        var LOCAL_ENCODINGS = [
                            'text',
                            'base64',
                            'hex'
                        ];
                        var LOCAL_COMPRESSIONS = [
                            'none'
                        ];
                        var LOCAL_ACK_SUPPORTED = true;
                        var LOCAL_ACK_WINDOW = 4;
                        var HANDSHAKE_TIMEOUT = 8000;
                        var FETCH_DEFAULT_TIMEOUT = 30000;
                        var CHUNK_ASSEMBLY_TIMEOUT = 60000;
                        var MAX_UNCHUNKED_WIRE_LEN = 16384;
                        var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
                        function base64Decode(str) {
                            var len = str.length;
                            var out = [];
                            var i = 0;
                            str = str.replace(/[^A-Za-z0-9+/]/g, '');
                            len = str.length;
                            while(i < len){
                                var c1 = B64.indexOf(str.charAt(i++));
                                var c2 = B64.indexOf(str.charAt(i++));
                                var c3 = B64.indexOf(str.charAt(i++));
                                var c4 = B64.indexOf(str.charAt(i++));
                                if (c1 < 0 || c2 < 0) break;
                                var byte1 = c1 << 2 | c2 >> 4;
                                out.push(byte1);
                                if (c3 >= 0 && c3 < 64) {
                                    var byte2 = (15 & c2) << 4 | c3 >> 2;
                                    out.push(byte2);
                                    if (c4 >= 0 && c4 < 64) {
                                        var byte3 = (3 & c3) << 6 | c4;
                                        out.push(byte3);
                                    }
                                }
                            }
                            return out;
                        }
                        function bytesToUtf8(bytes) {
                            var str = '';
                            var i = 0;
                            while(i < bytes.length){
                                var b = bytes[i];
                                if (b < 0x80) {
                                    str += String.fromCharCode(b);
                                    i++;
                                } else if (b >= 0xC0 && b < 0xE0) {
                                    var c2 = bytes[i + 1] || 0;
                                    str += String.fromCharCode((31 & b) << 6 | 63 & c2);
                                    i += 2;
                                } else if (b >= 0xE0 && b < 0xF0) {
                                    var c2 = bytes[i + 1] || 0;
                                    var c3 = bytes[i + 2] || 0;
                                    str += String.fromCharCode((15 & b) << 12 | (63 & c2) << 6 | 63 & c3);
                                    i += 3;
                                } else if (b >= 0xF0) {
                                    var c2 = bytes[i + 1] || 0;
                                    var c3 = bytes[i + 2] || 0;
                                    var c4 = bytes[i + 3] || 0;
                                    var cp = (7 & b) << 18 | (63 & c2) << 12 | (63 & c3) << 6 | 63 & c4;
                                    cp -= 0x10000;
                                    str += String.fromCharCode(0xD800 + (cp >> 10));
                                    str += String.fromCharCode(0xDC00 + (1023 & cp));
                                    i += 4;
                                } else i++;
                            }
                            return str;
                        }
                        function hexDecode(str) {
                            var bytes = [];
                            var i = 0;
                            str = str.replace(/[^0-9a-fA-F]/g, '');
                            while(i + 1 < str.length){
                                bytes.push(parseInt(str.substr(i, 2), 16));
                                i += 2;
                            }
                            return bytes;
                        }
                        function decodeBody(encodedStr, encoding) {
                            if (!encodedStr) return '';
                            if ('text' === encoding || !encoding) return encodedStr;
                            if ('base64' === encoding) {
                                var bytes = base64Decode(encodedStr);
                                return bytesToUtf8(bytes);
                            }
                            if ('hex' === encoding) {
                                var bytes = hexDecode(encodedStr);
                                return bytesToUtf8(bytes);
                            }
                            return bytesToUtf8(base64Decode(encodedStr));
                        }
                        var state = {
                            session: null,
                            connected: false,
                            handshakeDone: false,
                            negotiated: null,
                            enabled: false,
                            reqIdCounter: 0,
                            pending: {},
                            chunkBuffers: {},
                            handshakeCallbacks: [],
                            statusCallback: null,
                            reconnectTimer: null,
                            failCount: 0
                        };
                        function genId() {
                            state.reqIdCounter = state.reqIdCounter + 1;
                            return 'r' + state.reqIdCounter;
                        }
                        function safeJsonParse(str) {
                            if ('object' == typeof str) return str;
                            try {
                                return JSON.parse(str);
                            } catch (e) {
                                return null;
                            }
                        }
                        function notifyStatus(status) {
                            if (state.statusCallback) {
                                try {
                                    state.statusCallback(status);
                                } catch (e) {}
                            }
                        }
                        function sendMessage(obj) {
                            if (!state.session) return false;
                            var str = JSON.stringify(obj);
                            try {
                                state.session.send({
                                    data: str,
                                    success: function() {},
                                    fail: function() {
                                        state.failCount++;
                                        if (state.failCount > 5) {
                                            state.connected = false;
                                            notifyStatus('disconnected');
                                        }
                                    }
                                });
                                return true;
                            } catch (e) {
                                return false;
                            }
                        }
                        function buildCaps() {
                            return {
                                version: LOCAL_PROTOCOL_VERSION,
                                chunk: LOCAL_CHUNK_SUPPORTED,
                                maxChunkSize: LOCAL_MAX_CHUNK_SIZE,
                                encodings: LOCAL_ENCODINGS,
                                compressions: LOCAL_COMPRESSIONS,
                                ack: LOCAL_ACK_SUPPORTED,
                                ackWindow: LOCAL_ACK_WINDOW
                            };
                        }
                        function startHandshake(callback) {
                            if (state.handshakeDone) {
                                if (callback) callback(true);
                                return;
                            }
                            if (callback) state.handshakeCallbacks.push(callback);
                            var hsTimer = setTimeout(function() {
                                if (!state.handshakeDone) {
                                    var cbs = state.handshakeCallbacks;
                                    state.handshakeCallbacks = [];
                                    for(var i = 0; i < cbs.length; i++)cbs[i](false);
                                    notifyStatus('handshake_timeout');
                                }
                            }, HANDSHAKE_TIMEOUT);
                            state._hsTimer = hsTimer;
                            sendMessage({
                                tag: '__hs__',
                                count: 0,
                                caps: buildCaps()
                            });
                        }
                        function handleHandshake(msg) {
                            var count = msg.count;
                            var peerCaps = msg.caps || null;
                            if (peerCaps) negotiateCaps(peerCaps);
                            if (count < 2) sendMessage({
                                tag: '__hs__',
                                count: count + 1,
                                caps: buildCaps()
                            });
                            if (count >= 2 && !state.handshakeDone) {
                                state.handshakeDone = true;
                                state.failCount = 0;
                                if (state._hsTimer) {
                                    clearTimeout(state._hsTimer);
                                    state._hsTimer = null;
                                }
                                notifyStatus('handshake_done');
                                var cbs = state.handshakeCallbacks;
                                state.handshakeCallbacks = [];
                                for(var i = 0; i < cbs.length; i++)cbs[i](true);
                            }
                        }
                        function negotiateCaps(peerCaps) {
                            var peerVersion = peerCaps.version || 1;
                            var peerChunk = true === peerCaps.chunk;
                            var peerAck = true === peerCaps.ack;
                            var version = Math.min(peerVersion, LOCAL_PROTOCOL_VERSION);
                            var chunked = LOCAL_CHUNK_SUPPORTED && peerChunk && version >= 2;
                            var ackWindow = chunked && LOCAL_ACK_SUPPORTED && peerAck ? Math.min(peerCaps.ackWindow || LOCAL_ACK_WINDOW, LOCAL_ACK_WINDOW) : 0;
                            var encs = [];
                            if (peerCaps.encodings) {
                                for(var i = 0; i < peerCaps.encodings.length; i++){
                                    var enc = peerCaps.encodings[i];
                                    for(var j = 0; j < LOCAL_ENCODINGS.length; j++)if (LOCAL_ENCODINGS[j] === enc && encs.indexOf(enc) < 0) encs.push(enc);
                                }
                            }
                            if (0 === encs.length) encs = [
                                'base64'
                            ];
                            var comps = [];
                            if (peerCaps.compressions) {
                                for(var i = 0; i < peerCaps.compressions.length; i++){
                                    var cmp = peerCaps.compressions[i];
                                    for(var j = 0; j < LOCAL_COMPRESSIONS.length; j++)if (LOCAL_COMPRESSIONS[j] === cmp && comps.indexOf(cmp) < 0) comps.push(cmp);
                                }
                            }
                            if (0 === comps.length) comps = [
                                'none'
                            ];
                            state.negotiated = {
                                version: version,
                                chunked: chunked,
                                chunkSize: LOCAL_MAX_CHUNK_SIZE,
                                encodings: encs,
                                compressions: comps,
                                ackWindow: ackWindow
                            };
                        }
                        function bridgeFetch(options) {
                            if (!state.connected || !state.handshakeDone) return void directFetch(options);
                            var id = genId();
                            var timeout = options.timeout || FETCH_DEFAULT_TIMEOUT;
                            var reqMsg = {
                                tag: 'fetch',
                                id: id,
                                url: options.url,
                                options: {
                                    method: options.method || 'GET',
                                    headers: options.header || {},
                                    body: options.data || '',
                                    raw: false
                                }
                            };
                            state.pending[id] = {
                                success: options.success,
                                fail: options.fail,
                                responseType: options.responseType,
                                timer: setTimeout(function() {
                                    var pending = state.pending[id];
                                    if (pending) {
                                        delete state.pending[id];
                                        if (state.chunkBuffers[id]) delete state.chunkBuffers[id];
                                        if (pending.fail) pending.fail({
                                            code: -1,
                                            message: 'fetch timeout'
                                        });
                                    }
                                }, timeout)
                            };
                            if (!sendMessage(reqMsg)) {
                                var pending = state.pending[id];
                                if (pending) {
                                    if (pending.timer) clearTimeout(pending.timer);
                                    delete state.pending[id];
                                }
                                directFetch(options);
                            }
                        }
                        var liveCallbacks = [];
                        var DEFAULT_TIMEOUT = 10000;
                        function keepAlive(success, fail) {
                            var entry = {
                                success: success,
                                fail: fail,
                                ts: Date.now()
                            };
                            liveCallbacks.push(entry);
                            if (liveCallbacks.length > 64) liveCallbacks.shift();
                            return {
                                done: function() {
                                    var i = liveCallbacks.indexOf(entry);
                                    if (i >= 0) liveCallbacks.splice(i, 1);
                                }
                            };
                        }
                        function directFetch(options) {
                            var actualResponseType = options.responseType;
                            var needBytes = false;
                            if ('bytes' === actualResponseType) {
                                needBytes = true;
                                actualResponseType = 'arraybuffer';
                            }
                            var guard = keepAlive(options.success, options.fail);
                            var fetchOpts = {
                                url: options.url,
                                responseType: actualResponseType || 'json',
                                success: function(res) {
                                    guard.done();
                                    if (needBytes && res.data) {
                                        var bytes = null;
                                        if (res.data instanceof ArrayBuffer || void 0 !== res.data.byteLength) {
                                            var u8 = new Uint8Array(res.data);
                                            bytes = [];
                                            for(var bi2 = 0; bi2 < u8.length; bi2++)bytes.push(u8[bi2]);
                                        } else if ('string' == typeof res.data) {
                                            bytes = [];
                                            for(var i = 0; i < res.data.length; i++)bytes.push(0xff & res.data.charCodeAt(i));
                                        }
                                        res.data = bytes;
                                    }
                                    if (options.success) options.success(res);
                                },
                                fail: function(err) {
                                    guard.done();
                                    if (options.fail) options.fail(err);
                                }
                            };
                            if (options.method) fetchOpts.method = options.method;
                            if (options.data) fetchOpts.data = options.data;
                            if (options.header) fetchOpts.header = options.header;
                            fetchOpts.timeout = options.timeout || DEFAULT_TIMEOUT;
                            _system.default.fetch(fetchOpts);
                        }
                        function handleFetchResponse(msg) {
                            var id = msg.id || '';
                            var resp = msg.resp;
                            if (!resp) return;
                            var pending = state.pending[id];
                            if (!pending) return;
                            if (true === resp.chunked) {
                                state.chunkBuffers[id] = {
                                    chunkCount: resp.chunkCount || 0,
                                    total: resp.chunkCount || 0,
                                    received: 0,
                                    chunks: {},
                                    bodyEncoding: resp.bodyEncoding || 'base64',
                                    compression: resp.compression || 'none',
                                    raw: resp.raw,
                                    ack: true === resp.ack,
                                    ackBase: 0,
                                    info: resp,
                                    timer: setTimeout(function() {
                                        if (state.chunkBuffers[id]) {
                                            delete state.chunkBuffers[id];
                                            var p = state.pending[id];
                                            if (p) {
                                                delete state.pending[id];
                                                if (p.timer) clearTimeout(p.timer);
                                                if (p.fail) p.fail({
                                                    code: -1,
                                                    message: 'chunk assembly timeout'
                                                });
                                            }
                                        }
                                    }, CHUNK_ASSEMBLY_TIMEOUT)
                                };
                                notifyStatus('chunked_response_started');
                                return;
                            }
                            processSingleResponse(id, resp, pending);
                        }
                        function processSingleResponse(id, resp, pending) {
                            if (pending.timer) clearTimeout(pending.timer);
                            delete state.pending[id];
                            var body = resp.body || '';
                            var encoding = resp.bodyEncoding;
                            if (!encoding) encoding = resp.raw ? 'base64' : 'text';
                            if ('bytes' === pending.responseType) {
                                var rawBytes = null;
                                if ('base64' === encoding) rawBytes = base64Decode(body);
                                else if ('hex' === encoding) rawBytes = hexDecode(body);
                                else {
                                    rawBytes = [];
                                    for(var bi = 0; bi < body.length; bi++)rawBytes.push(0xff & body.charCodeAt(bi));
                                }
                                if (pending.timer) clearTimeout(pending.timer);
                                delete state.pending[id];
                                if (pending.success) pending.success({
                                    data: rawBytes,
                                    statusCode: resp.status || 200,
                                    headers: resp.headers || {}
                                });
                                return;
                            }
                            var decodedBody = body;
                            if ('text' !== encoding && body) decodedBody = decodeBody(body, encoding);
                            if (resp.compression && 'none' !== resp.compression) decodedBody = body;
                            var finalData = decodedBody;
                            if ('json' === pending.responseType && 'string' == typeof finalData) {
                                finalData = safeJsonParse(finalData);
                                if (!finalData) {
                                    if (pending.fail) pending.fail({
                                        code: -1,
                                        message: 'JSON parse failed'
                                    });
                                    return;
                                }
                            }
                            if (pending.success) pending.success({
                                data: finalData,
                                statusCode: resp.status || 200,
                                headers: resp.headers || {}
                            });
                        }
                        function handleFetchChunk(msg) {
                            var id = msg.id || '';
                            var seq = msg.seq;
                            var data = msg.data;
                            var buf = state.chunkBuffers[id];
                            if (!buf) return;
                            buf.chunks[seq] = data;
                            buf.received++;
                            if (buf.ack) sendAck(id, buf);
                            if (buf.received >= buf.chunkCount) tryAssembleChunks(id, buf);
                        }
                        function sendAck(id, buf) {
                            var ack = 0;
                            for(var i = 0; i < buf.chunkCount; i++)if (void 0 !== buf.chunks[i]) ack = i + 1;
                            else break;
                            buf.ackBase = ack;
                            sendMessage({
                                tag: 'fetch-ack',
                                id: id,
                                ack: ack
                            });
                        }
                        function tryAssembleChunks(id, buf) {
                            var allReceived = true;
                            for(var i = 0; i < buf.chunkCount; i++)if (void 0 === buf.chunks[i]) {
                                allReceived = false;
                                break;
                            }
                            if (!allReceived) return;
                            if (buf.timer) clearTimeout(buf.timer);
                            var encodedStr = '';
                            for(var i = 0; i < buf.chunkCount; i++)encodedStr += buf.chunks[i];
                            delete state.chunkBuffers[id];
                            var pending = state.pending[id];
                            if (!pending) return;
                            if (pending.timer) clearTimeout(pending.timer);
                            delete state.pending[id];
                            var encoding = buf.bodyEncoding || 'base64';
                            var decodedBody = encodedStr;
                            if ('text' !== encoding) decodedBody = decodeBody(encodedStr, encoding);
                            if (buf.compression && 'none' !== buf.compression) decodedBody = encodedStr;
                            if ('bytes' === pending.responseType) {
                                var chunkBytes = null;
                                if ('base64' === encoding) chunkBytes = base64Decode(encodedStr);
                                else if ('hex' === encoding) chunkBytes = hexDecode(encodedStr);
                                else {
                                    chunkBytes = [];
                                    for(var ci = 0; ci < encodedStr.length; ci++)chunkBytes.push(0xff & encodedStr.charCodeAt(ci));
                                }
                                if (pending.success) pending.success({
                                    data: chunkBytes,
                                    statusCode: buf.info.status || 200,
                                    headers: buf.info.headers || {}
                                });
                                notifyStatus('chunked_response_complete');
                                return;
                            }
                            var finalData = decodedBody;
                            if ('json' === pending.responseType && 'string' == typeof finalData) {
                                finalData = safeJsonParse(finalData);
                                if (!finalData) {
                                    if (pending.fail) pending.fail({
                                        code: -1,
                                        message: 'JSON parse failed (chunked)'
                                    });
                                    return;
                                }
                            }
                            if (pending.success) pending.success({
                                data: finalData,
                                statusCode: buf.info.status || 200,
                                headers: buf.info.headers || {}
                            });
                            notifyStatus('chunked_response_complete');
                        }
                        function onMessage(data) {
                            if (!data) return;
                            var msg = null;
                            if ('string' == typeof data) msg = safeJsonParse(data);
                            else if ('object' == typeof data) msg = data;
                            if (!msg || !msg.tag) return;
                            switch(msg.tag){
                                case '__hs__':
                                    handleHandshake(msg);
                                    break;
                                case 'fetch':
                                    handleFetchResponse(msg);
                                    break;
                                case 'fetch-chunk':
                                    handleFetchChunk(msg);
                                    break;
                                case 'fetch-ack':
                                    break;
                                default:
                                    break;
                            }
                        }
                        function createSession() {
                            if (state.session) return;
                            try {
                                var session = _system3.default.createSession({
                                    id: 'FetchBridge',
                                    onSuccess: function() {
                                        state.connected = true;
                                        state.failCount = 0;
                                        notifyStatus('connected');
                                        startHandshake();
                                    },
                                    onFailure: function() {
                                        state.connected = false;
                                        state.session = null;
                                        notifyStatus('connect_failed');
                                        scheduleReconnect();
                                    }
                                });
                                if (session) {
                                    session.onMessage(function(data) {
                                        onMessage(data);
                                    });
                                    state.session = session;
                                }
                            } catch (e) {
                                state.connected = false;
                                notifyStatus('interconnect_unavailable');
                            }
                        }
                        function scheduleReconnect() {
                            if (state.reconnectTimer) clearTimeout(state.reconnectTimer);
                            if (!state.enabled) return;
                            state.reconnectTimer = setTimeout(function() {
                                if (state.enabled && !state.connected) createSession();
                            }, 5000);
                        }
                        function closeSession() {
                            if (state.reconnectTimer) {
                                clearTimeout(state.reconnectTimer);
                                state.reconnectTimer = null;
                            }
                            if (state.session) {
                                try {
                                    state.session.close();
                                } catch (e) {}
                                state.session = null;
                            }
                            state.connected = false;
                            state.handshakeDone = false;
                            state.negotiated = null;
                            var ids = Object.keys(state.pending);
                            for(var i = 0; i < ids.length; i++){
                                var p = state.pending[ids[i]];
                                if (p && p.timer) clearTimeout(p.timer);
                            }
                            state.pending = {};
                            state.chunkBuffers = {};
                        }
                        var _default = exports["default"] = {
                            init: function() {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_bridge_enabled',
                                    success: function(data) {
                                        if ('on' === data) self.enable();
                                    },
                                    fail: function() {}
                                });
                            },
                            enable: function() {
                                state.enabled = true;
                                _system2.default.set({
                                    key: 'bili_bridge_enabled',
                                    value: 'on'
                                });
                                if (!state.session) createSession();
                                notifyStatus('enabling');
                            },
                            disable: function() {
                                state.enabled = false;
                                _system2.default.set({
                                    key: 'bili_bridge_enabled',
                                    value: 'off'
                                });
                                closeSession();
                                notifyStatus('disabled');
                            },
                            toggle: function() {
                                if (state.enabled) this.disable();
                                else this.enable();
                            },
                            getStatus: function() {
                                if (!state.enabled) return 'disabled';
                                if (!state.connected) return 'connecting';
                                if (!state.handshakeDone) return 'handshaking';
                                return 'ready';
                            },
                            getStatusText: function() {
                                var s = this.getStatus();
                                if ('disabled' === s) return '已关闭';
                                if ('connecting' === s) return '连接中...';
                                if ('handshaking' === s) return '握手协商中...';
                                if ('ready' === s) return '已就绪';
                                return '未知';
                            },
                            getNegotiated: function() {
                                return state.negotiated;
                            },
                            getNegotiatedText: function() {
                                if (!state.negotiated) return '尚未协商';
                                var n = state.negotiated;
                                var text = '协议版本: v' + n.version + '\n';
                                text += '分片支持: ' + (n.chunked ? '是' : '否') + '\n';
                                text += '分片大小: ' + n.chunkSize + ' 字节\n';
                                text += '编码: ' + n.encodings.join(', ') + '\n';
                                text += '压缩: ' + n.compressions.join(', ') + '\n';
                                text += 'ACK流控: ' + (n.ackWindow > 0 ? '启用 (窗口=' + n.ackWindow + ')' : '未启用');
                                return text;
                            },
                            onStatusChange: function(callback) {
                                state.statusCallback = callback;
                            },
                            fetch: function(options) {
                                if ('direct' === options.transport) return void directFetch(options);
                                bridgeFetch(options);
                            },
                            isReady: function() {
                                return state.enabled && state.connected && state.handshakeDone;
                            },
                            destroy: function() {
                                closeSession();
                                state.enabled = false;
                            }
                        };
                    }
                };
                var __webpack_module_cache__ = {};
                function __webpack_require__(moduleId) {
                    var cachedModule = __webpack_module_cache__[moduleId];
                    if (void 0 !== cachedModule) return cachedModule.exports;
                    var module = __webpack_module_cache__[moduleId] = {
                        exports: {}
                    };
                    __webpack_modules__[moduleId](module, module.exports, __webpack_require__);
                    return module.exports;
                }
                (()=>{
                    __webpack_require__.rv = ()=>"1.7.12";
                })();
                (()=>{
                    __webpack_require__.ruid = "bundler=rspack@1.7.12";
                })();
                var __webpack_exports__ = {};
                (()=>{
                    var $app_style$ = [
                        [
                            [
                                [
                                    0,
                                    "page"
                                ]
                            ],
                            {
                                width: "336px",
                                flexDirection: "column",
                                alignItems: "center",
                                backgroundColor: "#000000",
                                backgroundImage: "/common/images/bg_blue.png",
                                backgroundSize: "120%",
                                backgroundPosition: "center -1px",
                                backgroundRepeat: "no-repeat",
                                paddingTop: "10px",
                                paddingRight: "10px",
                                paddingBottom: "10px",
                                paddingLeft: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "header"
                                ]
                            ],
                            {
                                width: "316px",
                                height: "42px",
                                flexDirection: "row",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "back-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "20px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "12px",
                                borderRadius: "24px",
                                backgroundColor: "#1a1a2e",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                paddingTop: "16px",
                                paddingRight: "16px",
                                paddingBottom: "16px",
                                paddingLeft: "16px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-icon-row"
                                ]
                            ],
                            {
                                flexDirection: "row",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-dot"
                                ]
                            ],
                            {
                                width: "12px",
                                height: "12px",
                                borderRadius: "6px",
                                marginRight: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dot-on"
                                ]
                            ],
                            {
                                backgroundColor: "#4caf50"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dot-off"
                                ]
                            ],
                            {
                                backgroundColor: "#666666"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dot-connecting"
                                ]
                            ],
                            {
                                backgroundColor: "#ff9800"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-title"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "18px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-desc"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "12px",
                                marginTop: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "setting-card"
                                ]
                            ],
                            {
                                width: "316px",
                                height: "52px",
                                marginTop: "8px",
                                borderRadius: "24px",
                                backgroundColor: "#1a1a2e",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingTop: "0",
                                paddingRight: "16px",
                                paddingBottom: "0",
                                paddingLeft: "16px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "setting-title"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "15px",
                                fontWeight: "bold",
                                flex: 1
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "setting-value"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "18px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "setting-arrow"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "caps-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "8px",
                                borderRadius: "24px",
                                backgroundColor: "#1a1a2e",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                paddingTop: "16px",
                                paddingRight: "16px",
                                paddingBottom: "16px",
                                paddingLeft: "16px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "caps-title"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "14px",
                                fontWeight: "bold",
                                marginBottom: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "caps-text"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.8)",
                                fontSize: "12px",
                                lines: 10
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "info-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "8px",
                                borderRadius: "24px",
                                backgroundColor: "#1a1a2e",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                paddingTop: "16px",
                                paddingRight: "16px",
                                paddingBottom: "16px",
                                paddingLeft: "16px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "info-title"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "14px",
                                fontWeight: "bold",
                                marginBottom: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "info-text"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "11px",
                                marginTop: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status"
                                ]
                            ],
                            {
                                width: "292px",
                                color: "rgba(255, 255, 255, 0.4)",
                                fontSize: "11px",
                                marginTop: "10px",
                                textAlign: "center"
                            }
                        ]
                    ];
                    var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.default = void 0;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.router"));
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            private: {
                                statusText: '已关闭',
                                statusDesc: '网桥模式未开启',
                                statusDotClass: 'dot-off',
                                bridgeToggleText: '关',
                                bridgeEnabled: false,
                                showCaps: false,
                                capsText: '',
                                status: ''
                            },
                            onShow () {},
                            onInit () {
                                var self = this;
                                this.refreshStatus();
                                _fetchbridge.default.onStatusChange(function() {
                                    self.refreshStatus();
                                });
                            },
                            refreshStatus () {
                                var s = _fetchbridge.default.getStatus();
                                this.bridgeEnabled = 'disabled' !== _fetchbridge.default.getStatus();
                                if ('disabled' === s) {
                                    this.statusText = '已关闭';
                                    this.statusDesc = '网桥模式未开启，所有请求走直连';
                                    this.statusDotClass = 'dot-off';
                                    this.bridgeToggleText = '关';
                                    this.showCaps = false;
                                } else if ('connecting' === s) {
                                    this.statusText = '连接中...';
                                    this.statusDesc = '正在建立 interconnect 会话';
                                    this.statusDotClass = 'dot-connecting';
                                    this.bridgeToggleText = '开';
                                    this.showCaps = false;
                                } else if ('handshaking' === s) {
                                    this.statusText = '握手协商中...';
                                    this.statusDesc = '会话已建立，正在进行能力协商';
                                    this.statusDotClass = 'dot-connecting';
                                    this.bridgeToggleText = '开';
                                    this.showCaps = false;
                                } else if ('ready' === s) {
                                    this.statusText = '已就绪';
                                    this.statusDesc = '网桥连接正常，请求将通过网桥代理';
                                    this.statusDotClass = 'dot-on';
                                    this.bridgeToggleText = '开';
                                    this.showCaps = true;
                                    this.capsText = _fetchbridge.default.getNegotiatedText();
                                }
                            },
                            toggleBridge () {
                                _fetchbridge.default.toggle();
                                var self = this;
                                setTimeout(function() {
                                    self.refreshStatus();
                                }, 100);
                                if ('disabled' === _fetchbridge.default.getStatus()) this.status = '网桥已关闭';
                                else this.status = '网桥已开启，正在连接...';
                            },
                            testBridge () {
                                var self = this;
                                this.status = '正在测试...';
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/online',
                                    responseType: 'json',
                                    timeout: 15000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && 0 === data.code) self.status = '测试成功：网桥通信正常';
                                        else self.status = '测试完成：返回码 ' + (data ? data.code : '未知');
                                        self.refreshStatus();
                                    },
                                    fail: function() {
                                        self.status = '测试失败：请检查网桥连接';
                                        self.refreshStatus();
                                    }
                                });
                            },
                            back () {
                                _system.default.back();
                            }
                        };
                        const moduleOwn = exports.default || module.exports;
                        const accessors = [
                            'public',
                            'protected',
                            'private'
                        ];
                        if (moduleOwn.data && accessors.some(function(acc) {
                            return moduleOwn[acc];
                        })) throw new Error('页面VM对象中的属性data不可与"' + accessors.join(',') + '"同时存在，请使用private替换data名称');
                        if (!moduleOwn.data) {
                            moduleOwn.data = {};
                            moduleOwn._descriptor = {};
                            accessors.forEach(function(acc) {
                                const accType = typeof moduleOwn[acc];
                                if ('object' === accType) {
                                    moduleOwn.data = Object.assign(moduleOwn.data, moduleOwn[acc]);
                                    for(const name in moduleOwn[acc])moduleOwn._descriptor[name] = {
                                        access: acc
                                    };
                                } else if ('function' === accType) console.warn('页面VM对象中的属性' + acc + '的值不能是函数，请使用对象');
                            });
                        }
                    };
                    var $app_template$ = function(vm) {
                        const _vm_ = vm || this;
                        return aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "page"
                                ]
                            }
                        }, [
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "header"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "back-text"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.back(evt);
                                            }
                                        },
                                        value: "⇦ 网桥"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "status-card"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "status-icon-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: function() {
                                                const $classValue$ = "status-dot " + _vm_.statusDotClass;
                                                if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                return $classValue$;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "status-title"
                                            ],
                                            value: function() {
                                                return _vm_.statusText;
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "status-desc"
                                        ],
                                        value: function() {
                                            return _vm_.statusDesc;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.toggleBridge(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "网桥模式"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-value"
                                        ],
                                        value: function() {
                                            return _vm_.bridgeToggleText;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.showCaps;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "caps-card"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "caps-title"
                                                ],
                                                value: "协商能力"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "caps-text"
                                                ],
                                                value: function() {
                                                    return _vm_.capsText;
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "info-card"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-title"
                                        ],
                                        value: "协议说明"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-text"
                                        ],
                                        value: "FetchBridge v3 协议"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-text"
                                        ],
                                        value: "通过 QAIC interconnect 通道代理 HTTP 请求至手机端网桥插件，支持分片传输与 ACK 流控。"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-text"
                                        ],
                                        value: "网桥未就绪时自动降级为直连 fetch。"
                                    }
                                }, [])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.bridgeEnabled;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "setting-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.testBridge(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "setting-title"
                                                ],
                                                value: "测试连接"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "setting-arrow"
                                                ],
                                                value: "›"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "status"
                                    ],
                                    value: function() {
                                        return _vm_.status;
                                    }
                                }
                            }, [])
                        ]);
                    };
                    $app_exports$['entry'] = function($app_exports$) {
                        $app_script$({}, $app_exports$, $app_require$1);
                        $app_exports$.default.template = $app_template$;
                        $app_exports$.default.style = $app_style$;
                    };
                })();
            })();
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
