export default function(global, globalThis, window, $app_exports$, $app_evaluate$) {
    var org_app_require = $app_require$;
    (function(global, globalThis, window, $app_exports$, $app_evaluate$) {
        var setTimeout = global.setTimeout;
        var setInterval = global.setInterval;
        var clearTimeout = global.clearTimeout;
        var clearInterval = global.clearInterval;
        var $app_require$1 = global.$app_require$ || org_app_require;
        var createAppHandler = function() {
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
                    },
                    "./src/components/InputMethod/InputMethod.ux" (module, __unused_rspack_exports, __webpack_require__) {
                        var $app_style$ = [
                            [
                                [
                                    [
                                        0,
                                        "page"
                                    ]
                                ],
                                {
                                    width: "100%",
                                    position: "absolute",
                                    left: 0,
                                    bottom: 0
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "item"
                                    ]
                                ],
                                {
                                    height: "52px",
                                    flex: 1
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn0"
                                    ]
                                ],
                                {
                                    color: "#ffffff",
                                    fontSize: "28px",
                                    backgroundColor: "rgba(38, 38, 38, 0)",
                                    borderRadius: 0,
                                    height: "52px",
                                    width: "52px",
                                    textAlign: "center"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn02"
                                    ]
                                ],
                                {
                                    color: "rgb(255, 255, 255)",
                                    backgroundColor: "rgba(38, 38, 38, 0)",
                                    borderRadius: "0px",
                                    fontSize: "32px",
                                    textAlign: "center",
                                    height: "42px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtnfull"
                                    ]
                                ],
                                {
                                    color: "#ffffff",
                                    fontSize: "24px",
                                    fontWeight: "bold",
                                    backgroundColor: "#262626",
                                    borderRadius: "12px",
                                    marginRight: "4px",
                                    height: "52px",
                                    width: "40px",
                                    textAlign: "center",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtnt9"
                                    ]
                                ],
                                {
                                    color: "#ffffff",
                                    fontSize: "25px",
                                    fontWeight: "bold",
                                    backgroundColor: "#262626",
                                    borderRadius: "999px",
                                    marginRight: "4px",
                                    width: "94px",
                                    height: "60px",
                                    textAlign: "center",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "caltext"
                                    ]
                                ],
                                {
                                    textAlign: "left",
                                    lineHeight: "38px",
                                    lines: 1,
                                    textOverflow: "ellipsis",
                                    color: "#0d84ff",
                                    height: "45px",
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                    paddingLeft: "8px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "list3"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    top: "38px",
                                    left: "78px",
                                    width: "324px",
                                    height: "160px",
                                    flexDirection: "column",
                                    backgroundColor: "#262626",
                                    borderRadius: "12px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "item3"
                                    ]
                                ],
                                {
                                    width: "324px",
                                    height: "52px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn67"
                                    ]
                                ],
                                {
                                    color: "rgb(255, 255, 255)",
                                    fontSize: "32px",
                                    fontWeight: "bold",
                                    backgroundColor: "rgb(38, 38, 38)",
                                    marginRight: "4px",
                                    width: "60px",
                                    height: "60px",
                                    borderRadius: "30px",
                                    textAlign: "center",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        1,
                                        "keyboard67"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    left: "0px",
                                    top: "82px",
                                    width: "336px",
                                    height: "170px"
                                }
                            ],
                            [
                                [
                                    [
                                        1,
                                        "keyboard66"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    left: "0px",
                                    top: "82px",
                                    width: "192px",
                                    height: "170px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "list67"
                                    ]
                                ],
                                {
                                    top: "0px",
                                    width: "96.4%",
                                    height: "170px",
                                    borderRadius: "30px",
                                    backgroundColor: "#262626",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px",
                                    paddingTop: "0px",
                                    paddingRight: "10px",
                                    paddingBottom: "0px",
                                    paddingLeft: "10px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "item67"
                                    ]
                                ],
                                {
                                    height: "50px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "calbtn66"
                                    ]
                                ],
                                {
                                    color: "rgb(255, 255, 255)",
                                    fontSize: "32px",
                                    fontWeight: "bold",
                                    backgroundColor: "rgb(38, 38, 38)",
                                    marginRight: "3px",
                                    width: "60px",
                                    height: "60px",
                                    borderRadius: "30px",
                                    textAlign: "center",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "list66"
                                    ]
                                ],
                                {
                                    position: "absolute",
                                    left: "3px",
                                    top: "0px",
                                    width: "186px",
                                    height: "186px",
                                    borderRadius: "30px",
                                    backgroundColor: "#262626",
                                    borderTopColor: "rgba(255, 255, 255, 0.06)",
                                    borderRightColor: "rgba(255, 255, 255, 0.06)",
                                    borderBottomColor: "rgba(255, 255, 255, 0.06)",
                                    borderLeftColor: "rgba(255, 255, 255, 0.06)",
                                    borderStyle: "solid",
                                    borderTopWidth: "3px",
                                    borderRightWidth: "3px",
                                    borderBottomWidth: "3px",
                                    borderLeftWidth: "3px",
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
                                        "item66"
                                    ]
                                ],
                                {
                                    height: "42px"
                                }
                            ],
                            [
                                [
                                    [
                                        0,
                                        "waiting-keys"
                                    ]
                                ],
                                {
                                    width: "36px",
                                    height: "40px",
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
                            var _system = _interopRequireDefault($app_require$1("@app-module/system.vibrator"));
                            var _system2 = _interopRequireDefault($app_require$1("@app-module/system.device"));
                            var _dicUtil = __webpack_require__("./src/components/InputMethod/assets/dicUtil.js");
                            function _interopRequireDefault(e) {
                                return e && e.__esModule ? e : {
                                    default: e
                                };
                            }
                            function doSearchDic(word, cb) {
                                let hanzi = _dicUtil.SimpleInputMethod.getHanzi(word);
                                cb(hanzi && hanzi[0] ? hanzi[0] : []);
                            }
                            function deleteLast(t) {
                                if (t) return t.substr(0, t.length - 1);
                                return "";
                            }
                            var _default = exports.default = {
                                props: {
                                    hide: {
                                        default: true
                                    },
                                    keyboardtype: {
                                        default: "QWERTY"
                                    },
                                    maxlength: {
                                        default: 5
                                    },
                                    vibratemode: {
                                        default: ""
                                    },
                                    screentype: {
                                        default: "circle"
                                    }
                                },
                                data: {
                                    cval: "",
                                    resultList: [],
                                    resultList2: [],
                                    waitingList: [],
                                    waitingIndex: -1,
                                    lastWaitingStr: "",
                                    downFlag: "",
                                    lang: "cn",
                                    numFlag: false,
                                    upperFlag: false,
                                    cvalList: [
                                        0,
                                        1,
                                        2,
                                        3,
                                        4
                                    ],
                                    percent67: 52,
                                    percent66: 0,
                                    screenWidthRect: 336,
                                    keys: {
                                        full: [
                                            [
                                                "Q",
                                                "W",
                                                "E",
                                                "R",
                                                "T",
                                                "Y",
                                                "U",
                                                "I",
                                                "O",
                                                "P"
                                            ],
                                            [
                                                "A",
                                                "S",
                                                "D",
                                                "F",
                                                "G",
                                                "H",
                                                "J",
                                                "K",
                                                "L"
                                            ],
                                            [
                                                "Z",
                                                "X",
                                                "C",
                                                "V",
                                                "B",
                                                "N",
                                                "M"
                                            ]
                                        ],
                                        sign: [
                                            [
                                                "1",
                                                "2",
                                                "3",
                                                "4",
                                                "5",
                                                "6",
                                                "7",
                                                "8",
                                                "9",
                                                "0"
                                            ],
                                            [
                                                "~",
                                                "!",
                                                "@",
                                                "#",
                                                "%",
                                                "“",
                                                "”",
                                                "*",
                                                "?",
                                                "/"
                                            ],
                                            [
                                                "(",
                                                ")",
                                                "-",
                                                "_",
                                                ":",
                                                ";",
                                                "，",
                                                "。",
                                                "."
                                            ]
                                        ],
                                        sign62: [
                                            [
                                                "2",
                                                "3",
                                                "4",
                                                "5",
                                                "6",
                                                "7",
                                                "8",
                                                "9"
                                            ],
                                            [
                                                "!",
                                                "@",
                                                "#",
                                                "%",
                                                "“",
                                                "”",
                                                "*"
                                            ],
                                            [
                                                ")",
                                                "-",
                                                "_",
                                                ":",
                                                ";"
                                            ]
                                        ],
                                        full62: [
                                            [
                                                "W",
                                                "E",
                                                "R",
                                                "T",
                                                "Y",
                                                "U",
                                                "I",
                                                "O"
                                            ],
                                            [
                                                "S",
                                                "D",
                                                "F",
                                                "G",
                                                "H",
                                                "J",
                                                "K"
                                            ],
                                            [
                                                "X",
                                                "C",
                                                "V",
                                                "B",
                                                "N"
                                            ]
                                        ],
                                        t9: [
                                            [
                                                "abc",
                                                "def"
                                            ],
                                            [
                                                "ghi",
                                                "jkl",
                                                "mno"
                                            ],
                                            [
                                                "pqrs",
                                                "tuv",
                                                "wxyz"
                                            ]
                                        ]
                                    }
                                },
                                onInit () {
                                    if (this.maxlength) {
                                        const tempCvalList = [];
                                        for(let i = 0; i < this.maxlength; i++)tempCvalList.push(i);
                                        this.cvalList = tempCvalList;
                                    }
                                    if ("rect" === this.screentype) this.adjustScreenWidth();
                                    this.$watch("hide", "watchHidePropsChange");
                                    this.$watch("maxlength", "watchMaxLengthPropsChange");
                                },
                                addAllTxt (txt) {
                                    this.$emit("complete", {
                                        content: txt
                                    });
                                },
                                onRsSelect (txt) {
                                    this.onVibrate();
                                    this.cval = "";
                                    this.addAllTxt(txt);
                                    this.clearWaiting();
                                    this.resetReslutList();
                                    this.downFlag = "";
                                },
                                onBtnClick (sign) {
                                    this.onVibrate();
                                    switch(sign){
                                        case "AC":
                                            this.cval = "";
                                            this.clearWaiting();
                                            this.resetReslutList();
                                            break;
                                        case "lang":
                                            if ("cn" === this.lang) this.lang = "en";
                                            else this.lang = "cn";
                                            this.cval = "";
                                            this.clearWaiting();
                                            this.resetReslutList();
                                            break;
                                        case "D":
                                            if (this.waitingIndex >= 0) {
                                                this.clearWaiting();
                                                this.resetReslutList();
                                            } else if (this.cval.length > 0) {
                                                this.cval = deleteLast(this.cval);
                                                this.resetReslutList();
                                            } else this.$emit("delete", {});
                                            break;
                                        case "space":
                                            this.addAllTxt(" ");
                                            break;
                                        case "down":
                                            this.downFlag = "down" === this.downFlag ? "" : "down";
                                            break;
                                        case "select":
                                            if (this.lastWaitingStr != sign && this.lastWaitingStr) {
                                                if ("cn" === this.lang) this.cval += this.waitingList[this.waitingIndex];
                                                else if (this.upperFlag) this.addAllTxt(this.waitingList[this.waitingIndex].toUpperCase());
                                                else this.addAllTxt(this.waitingList[this.waitingIndex].toLowerCase());
                                                this.clearWaiting();
                                                this.resetReslutList();
                                            }
                                            break;
                                        case "switchNum":
                                            this.numFlag = true;
                                            this.cval = "";
                                            this.clearWaiting();
                                            this.resetReslutList();
                                            break;
                                        case "switchCn":
                                            this.numFlag = false;
                                            break;
                                        case "switchUpper":
                                            this.upperFlag = true;
                                            break;
                                        case "switchLow":
                                            this.upperFlag = false;
                                            break;
                                        default:
                                            if (1 === sign.length) this.addAllTxt(sign);
                                            else {
                                                if (this.waitingIndex >= 0) if (this.lastWaitingStr === sign) {
                                                    this.waitingIndex++;
                                                    if (this.waitingIndex >= this.lastWaitingStr.length) this.waitingIndex = 0;
                                                } else {
                                                    if ("cn" === this.lang) this.cval += this.waitingList[this.waitingIndex];
                                                    else if (this.upperFlag) this.addAllTxt(this.waitingList[this.waitingIndex].toUpperCase());
                                                    else this.addAllTxt(this.waitingList[this.waitingIndex].toLowerCase());
                                                    this.lastWaitingStr = sign;
                                                    this.waitingIndex = 0;
                                                    this.waitingList = sign.split("");
                                                }
                                                else {
                                                    this.lastWaitingStr = sign;
                                                    this.waitingIndex = 0;
                                                    this.waitingList = sign.split("");
                                                }
                                                this.resetReslutList();
                                            }
                                            break;
                                    }
                                },
                                clearWaiting () {
                                    this.waitingList = [];
                                    this.waitingIndex = -1;
                                    this.lastWaitingStr = "";
                                },
                                resetReslutList () {
                                    if ("circle" != this.screentype) this.$element("cvalWaiting").scrollTo({
                                        top: 0,
                                        left: 0,
                                        behavior: "smooth"
                                    });
                                    let watingStr = "";
                                    if (this.lastWaitingStr && this.lastWaitingStr[this.waitingIndex]) watingStr = this.lastWaitingStr[this.waitingIndex];
                                    if (!(this.cval + watingStr) || "cn" != this.lang) {
                                        this.resultList = [];
                                        this.setResultListAll();
                                        return;
                                    }
                                    this.getResultByWord(this.cval + watingStr);
                                },
                                setResultListAll () {
                                    this.resultList2 = [];
                                    let array = [];
                                    for(let i = 0; i < this.resultList.length; i++){
                                        array.push(this.resultList[i]);
                                        if (array.length === parseInt(this.maxlength)) {
                                            this.resultList2.push(array);
                                            array = [];
                                        }
                                    }
                                    if (array.length > 0 && array.length < parseInt(this.maxlength)) this.resultList2.push(array);
                                },
                                getResultByWord (val) {
                                    const that = this;
                                    doSearchDic(val, function(data) {
                                        that.resultList = data;
                                        that.setResultListAll();
                                    });
                                },
                                onSelect (num) {
                                    this.$emit("keyDown", {
                                        content: num
                                    });
                                    if ("T9" === this.keyboardtype && "circle" === this.screentype) return void this.onBtnClick(num);
                                    this.onVibrate();
                                    if ("cn" !== this.lang || this.numFlag) if ("en" !== this.lang || this.numFlag) this.addAllTxt(num);
                                    else if (this.upperFlag) this.addAllTxt(num.toUpperCase());
                                    else this.addAllTxt(num.toLowerCase());
                                    else this.cval += num.toLowerCase();
                                    this.resetReslutList();
                                },
                                onSelectWaiting (num) {
                                    this.onVibrate();
                                    if ("cn" === this.lang) this.cval += this.waitingList[num].toString();
                                    else if (this.upperFlag) this.addAllTxt(this.waitingList[num].toUpperCase());
                                    else this.addAllTxt(this.waitingList[num].toLowerCase());
                                    this.clearWaiting();
                                    this.resetReslutList();
                                },
                                watchHidePropsChange (newV) {
                                    this.$emit("visibilityChange", {
                                        visible: newV
                                    });
                                },
                                watchMaxLengthPropsChange (newV) {
                                    if (newV) {
                                        const tempCvalList = [];
                                        for(let i = 0; i < newV; i++)tempCvalList.push(i);
                                        this.cvalList = tempCvalList;
                                    }
                                },
                                onVibrate () {
                                    if ("" != this.vibratemode) _system.default.vibrate({
                                        mode: this.vibratemode
                                    });
                                },
                                handelScroll (event) {
                                    let percentTemp67 = event.scrollX / 636 * 100 + 52.8;
                                    this.percent67 = parseInt(percentTemp67 <= 100 ? percentTemp67 : 100);
                                    let percentTemp66 = event.scrollX / 633 * 100;
                                    this.percent66 = parseInt(percentTemp66 <= 100 ? percentTemp66 : 100);
                                },
                                pushCval () {
                                    this.onVibrate();
                                    let temp = this.cval;
                                    this.cval = "";
                                    this.clearWaiting();
                                    this.resetReslutList();
                                    this.addAllTxt(temp);
                                },
                                adjustScreenWidth () {
                                    _system2.default.getInfo({
                                        success: (data)=>{
                                            this.screenWidthRect = data.screenWidth;
                                        }
                                    });
                                }
                            };
                        };
                        var $app_template$ = function(vm) {
                            const _vm_ = vm || this;
                            return aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "page"
                                    ],
                                    style: {
                                        flexDirection: "column"
                                    }
                                }
                            }, [
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return !_vm_.hide;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                style: {
                                                    backgroundColor: "black"
                                                }
                                            }
                                        }, [
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return "circle" === _vm_.screentype;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            style: {
                                                                width: "480px",
                                                                height: "321px"
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                shown: function() {
                                                                    return "T9" != _vm_.keyboardtype;
                                                                }
                                                            }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("div", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        style: {
                                                                            width: "480px",
                                                                            height: "321px"
                                                                        }
                                                                    }
                                                                }, [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/back2.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "38px",
                                                                                left: "7px",
                                                                                width: "466px",
                                                                                height: "52px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchCn", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag && "cn" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/123.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "266px",
                                                                                left: "119px",
                                                                                width: "120px",
                                                                                height: "48px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchNum", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/bigA.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "266px",
                                                                                left: "119px",
                                                                                width: "120px",
                                                                                height: "48px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchLow", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && _vm_.upperFlag && "en" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/A.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "266px",
                                                                                left: "119px",
                                                                                width: "120px",
                                                                                height: "48px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchUpper", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.upperFlag && "en" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "38px",
                                                                                left: "78px",
                                                                                width: "324px",
                                                                                height: "52px",
                                                                                backgroundColor: "rgb(38, 38, 38)",
                                                                                borderRadius: "12px",
                                                                                borderTopColor: "#333333",
                                                                                borderRightColor: "#333333",
                                                                                borderBottomColor: "#333333",
                                                                                borderLeftColor: "#333333",
                                                                                borderStyle: "solid",
                                                                                borderTopWidth: "3px",
                                                                                borderRightWidth: "3px",
                                                                                borderBottomWidth: "3px",
                                                                                borderLeftWidth: "3px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            show: function() {
                                                                                return _vm_.resultList.length > 0;
                                                                            },
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "43px",
                                                                                left: "355px"
                                                                            },
                                                                            src: "/components/InputMethod/assets/full/down.png",
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("down", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/cn.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "38px",
                                                                                left: "7px",
                                                                                width: "67px",
                                                                                height: "52px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("lang", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/en.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "38px",
                                                                                left: "7px",
                                                                                width: "67px",
                                                                                height: "52px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("lang", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "-4px",
                                                                                left: "78px",
                                                                                width: "324px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag && _vm_.cval;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "caltext"
                                                                                ],
                                                                                style: {
                                                                                    width: "296px"
                                                                                },
                                                                                value: function() {
                                                                                    return _vm_.cval + "_";
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "38px",
                                                                                left: "80px",
                                                                                width: "277px"
                                                                            },
                                                                            show: function() {
                                                                                return "cn" === _vm_.lang && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.cvalList;
                                                                                },
                                                                                key: "$idx",
                                                                                value: "$item"
                                                                            }
                                                                        }, function($idx, $item) {
                                                                            return [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "item",
                                                                                            "column",
                                                                                            "center"
                                                                                        ]
                                                                                    }
                                                                                }, [
                                                                                    aiot.__ce__("input", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            show: function() {
                                                                                                return _vm_.resultList.length > $idx;
                                                                                            },
                                                                                            classList: [
                                                                                                "calbtn0"
                                                                                            ],
                                                                                            type: "button",
                                                                                            value: function() {
                                                                                                return _vm_.resultList[$idx];
                                                                                            },
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onRsSelect(_vm_.resultList[$idx], evt);
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ])
                                                                            ];
                                                                        })
                                                                    ]),
                                                                    aiot.__ci__({
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            shown: function() {
                                                                                return "down" === _vm_.downFlag;
                                                                            }
                                                                        }
                                                                    }, function() {
                                                                        return [
                                                                            aiot.__ce__("list", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "list3"
                                                                                    ]
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.resultList2;
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "itemArray"
                                                                                    }
                                                                                }, function($idx, itemArray) {
                                                                                    return [
                                                                                        aiot.__ce__("list-item", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                type: "waitingRows62t9",
                                                                                                classList: [
                                                                                                    "item3"
                                                                                                ]
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return itemArray;
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("div", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "item",
                                                                                                                "column",
                                                                                                                "center"
                                                                                                            ],
                                                                                                            style: {
                                                                                                                height: "52px"
                                                                                                            }
                                                                                                        }
                                                                                                    }, [
                                                                                                        aiot.__ce__("input", {
                                                                                                            __vm__: _vm_,
                                                                                                            __opts__: {
                                                                                                                classList: [
                                                                                                                    "calbtn0"
                                                                                                                ],
                                                                                                                type: "button",
                                                                                                                value: function() {
                                                                                                                    return item;
                                                                                                                },
                                                                                                                events: {
                                                                                                                    click: function(evt) {
                                                                                                                        return _vm_.onRsSelect(item, evt);
                                                                                                                    }
                                                                                                                }
                                                                                                            }
                                                                                                        }, [])
                                                                                                    ])
                                                                                                ];
                                                                                            })
                                                                                        ])
                                                                                    ];
                                                                                })
                                                                            ])
                                                                        ];
                                                                    }),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "95px",
                                                                                left: "8px",
                                                                                width: "464px",
                                                                                height: "52px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/Q.png",
                                                                                style: {
                                                                                    width: "54px",
                                                                                    height: "52px",
                                                                                    marginRight: "4px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("Q", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["full62"][0];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnfull"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item;
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/P.png",
                                                                                style: {
                                                                                    width: "54px",
                                                                                    height: "52px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("P", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "152px",
                                                                                left: "23px",
                                                                                width: "438px",
                                                                                height: "52px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/btA.png",
                                                                                style: {
                                                                                    width: "60px",
                                                                                    height: "52px",
                                                                                    marginRight: "4px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("A", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["full62"][1];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnfull"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item;
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/L.png",
                                                                                style: {
                                                                                    width: "60px",
                                                                                    height: "52px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("L", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "209px",
                                                                                left: "56px",
                                                                                width: "368px",
                                                                                height: "52px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/Z.png",
                                                                                style: {
                                                                                    width: "72px",
                                                                                    height: "52px",
                                                                                    marginRight: "4px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("Z", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["full62"][2];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnfull"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item;
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/M.png",
                                                                                style: {
                                                                                    width: "72px",
                                                                                    height: "52px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("M", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "95px",
                                                                                left: "8px",
                                                                                width: "464px",
                                                                                height: "52px"
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/1.png",
                                                                                style: {
                                                                                    width: "54px",
                                                                                    height: "52px",
                                                                                    marginRight: "4px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("1", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["sign62"][0];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnfull"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item;
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/0.png",
                                                                                style: {
                                                                                    width: "54px",
                                                                                    height: "52px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("0", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "152px",
                                                                                left: "23px",
                                                                                width: "438px",
                                                                                height: "52px"
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/2-1.png",
                                                                                style: {
                                                                                    width: "60px",
                                                                                    height: "52px",
                                                                                    marginRight: "4px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("~", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["sign62"][1];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnfull"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item;
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/2-2.png",
                                                                                style: {
                                                                                    width: "60px",
                                                                                    height: "52px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("?", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "209px",
                                                                                left: "56px",
                                                                                width: "368px",
                                                                                height: "52px"
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/3-1.png",
                                                                                style: {
                                                                                    width: "72px",
                                                                                    height: "52px",
                                                                                    marginRight: "4px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("(", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, []),
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["sign62"][2];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnfull"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item;
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        }),
                                                                        aiot.__ce__("image", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                src: "/components/InputMethod/assets/full/3-2.png",
                                                                                style: {
                                                                                    width: "72px",
                                                                                    height: "52px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("\u3001", evt);
                                                                                    }
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/del.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "38px",
                                                                                left: "406px",
                                                                                width: "67px",
                                                                                height: "52px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("D", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/space.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "266px",
                                                                                left: "242px",
                                                                                width: "120px",
                                                                                height: "48px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("space", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/4-2.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "266px",
                                                                                left: "242px",
                                                                                width: "120px",
                                                                                height: "48px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onSelect("\u3002", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/full/4-1.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "266px",
                                                                                left: "119px",
                                                                                width: "120px",
                                                                                height: "48px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onSelect("\uFF0C", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "204px",
                                                                                left: "78px"
                                                                            },
                                                                            src: "/components/InputMethod/assets/full/up.png",
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("down", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "down" === _vm_.downFlag;
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ])
                                                            ];
                                                        }),
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                shown: function() {
                                                                    return !("T9" != _vm_.keyboardtype);
                                                                }
                                                            }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("div", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        style: {
                                                                            width: "480px",
                                                                            height: "321px"
                                                                        }
                                                                    }
                                                                }, [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/t9/back2.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "35px",
                                                                                left: "31px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchCn", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag && "cn" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/t9/123.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "99px",
                                                                                left: "31px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchNum", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/t9/bigA.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "99px",
                                                                                left: "31px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchLow", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && _vm_.upperFlag && "en" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/t9/a.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "99px",
                                                                                left: "31px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchUpper", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.upperFlag && "en" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "35px",
                                                                                left: "95px",
                                                                                width: "290px",
                                                                                height: "60px",
                                                                                backgroundColor: "rgb(38, 38, 38)",
                                                                                borderRadius: "999px",
                                                                                borderTopColor: "#333333",
                                                                                borderRightColor: "#333333",
                                                                                borderBottomColor: "#333333",
                                                                                borderLeftColor: "#333333",
                                                                                borderStyle: "solid",
                                                                                borderTopWidth: "3px",
                                                                                borderRightWidth: "3px",
                                                                                borderBottomWidth: "3px",
                                                                                borderLeftWidth: "3px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            show: function() {
                                                                                return _vm_.resultList.length > 0;
                                                                            },
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "44px",
                                                                                left: "338px"
                                                                            },
                                                                            src: "/components/InputMethod/assets/full/down.png",
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("down", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/t9/cn.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "35px",
                                                                                left: "31px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("lang", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/t9/en.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "35px",
                                                                                left: "31px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("lang", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "-4px",
                                                                                left: "95px",
                                                                                width: "145px",
                                                                                height: "40px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag && _vm_.cval;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "caltext"
                                                                                ],
                                                                                style: {
                                                                                    width: "145px"
                                                                                },
                                                                                value: function() {
                                                                                    return _vm_.cval + "_";
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            },
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "-4px",
                                                                                left: "240px",
                                                                                width: "145px",
                                                                                height: "40px",
                                                                                justifyContent: "flex-end"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.waitingList;
                                                                                },
                                                                                key: "$idx",
                                                                                value: "$item"
                                                                            }
                                                                        }, function($idx, $item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "waiting-keys"
                                                                                        ],
                                                                                        style: function() {
                                                                                            return __webpack_require__.g.$translateStyle$("color:" + ($idx === _vm_.waitingIndex ? "rgb(13,132,255)" : "white") + ";");
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelectWaiting($idx, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return _vm_.waitingList[$idx];
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        })
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "39px",
                                                                                left: "105px",
                                                                                width: "233px"
                                                                            },
                                                                            show: function() {
                                                                                return "cn" === _vm_.lang && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.cvalList;
                                                                                },
                                                                                key: "$idx",
                                                                                value: "$item"
                                                                            }
                                                                        }, function($idx, $item) {
                                                                            return [
                                                                                aiot.__ce__("div", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "item",
                                                                                            "column",
                                                                                            "center"
                                                                                        ]
                                                                                    }
                                                                                }, [
                                                                                    aiot.__ce__("input", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            show: function() {
                                                                                                return _vm_.resultList.length > $idx;
                                                                                            },
                                                                                            classList: [
                                                                                                "calbtn0"
                                                                                            ],
                                                                                            type: "button",
                                                                                            value: function() {
                                                                                                return _vm_.resultList[$idx];
                                                                                            },
                                                                                            events: {
                                                                                                click: function(evt) {
                                                                                                    return _vm_.onRsSelect(_vm_.resultList[$idx], evt);
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }, [])
                                                                                ])
                                                                            ];
                                                                        })
                                                                    ]),
                                                                    aiot.__ci__({
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            shown: function() {
                                                                                return "down" === _vm_.downFlag;
                                                                            }
                                                                        }
                                                                    }, function() {
                                                                        return [
                                                                            aiot.__ce__("list", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    classList: [
                                                                                        "list3"
                                                                                    ]
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.resultList2;
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "itemArray"
                                                                                    }
                                                                                }, function($idx, itemArray) {
                                                                                    return [
                                                                                        aiot.__ce__("list-item", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                type: "waitingRows62full",
                                                                                                classList: [
                                                                                                    "item3"
                                                                                                ]
                                                                                            }
                                                                                        }, [
                                                                                            aiot.__cf__({
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    exp: function() {
                                                                                                        return itemArray;
                                                                                                    },
                                                                                                    key: "$idx",
                                                                                                    value: "item"
                                                                                                }
                                                                                            }, function($idx, item) {
                                                                                                return [
                                                                                                    aiot.__ce__("div", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "item",
                                                                                                                "column",
                                                                                                                "center"
                                                                                                            ],
                                                                                                            style: {
                                                                                                                height: "52px"
                                                                                                            }
                                                                                                        }
                                                                                                    }, [
                                                                                                        aiot.__ce__("input", {
                                                                                                            __vm__: _vm_,
                                                                                                            __opts__: {
                                                                                                                classList: [
                                                                                                                    "calbtn0"
                                                                                                                ],
                                                                                                                type: "button",
                                                                                                                value: function() {
                                                                                                                    return item;
                                                                                                                },
                                                                                                                events: {
                                                                                                                    click: function(evt) {
                                                                                                                        return _vm_.onRsSelect(item, evt);
                                                                                                                    }
                                                                                                                }
                                                                                                            }
                                                                                                        }, [])
                                                                                                    ])
                                                                                                ];
                                                                                            })
                                                                                        ])
                                                                                    ];
                                                                                })
                                                                            ])
                                                                        ];
                                                                    }),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "99px",
                                                                                left: "95px",
                                                                                width: "294px",
                                                                                height: "60px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("select", evt);
                                                                                    }
                                                                                },
                                                                                value: "选择"
                                                                            }
                                                                        }, []),
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["t9"][0];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnt9"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item.toUpperCase();
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        })
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "163px",
                                                                                left: "95px",
                                                                                width: "294px",
                                                                                height: "60px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["t9"][1];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnt9"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item.toUpperCase();
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        })
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "227px",
                                                                                left: "95px",
                                                                                width: "294px",
                                                                                height: "60px"
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.keys["t9"][2];
                                                                                },
                                                                                key: "$idx",
                                                                                value: "item"
                                                                            }
                                                                        }, function($idx, item) {
                                                                            return [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtnt9"
                                                                                        ],
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onSelect(item, evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return item.toUpperCase();
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        })
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "35px",
                                                                                left: "95px",
                                                                                width: "294px",
                                                                                height: "60px"
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("7", evt);
                                                                                    }
                                                                                },
                                                                                value: "7"
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("8", evt);
                                                                                    }
                                                                                },
                                                                                value: "8"
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("9", evt);
                                                                                    }
                                                                                },
                                                                                value: "9"
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "99px",
                                                                                left: "95px",
                                                                                width: "294px",
                                                                                height: "60px"
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("4", evt);
                                                                                    }
                                                                                },
                                                                                value: "4"
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("5", evt);
                                                                                    }
                                                                                },
                                                                                value: "5"
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("6", evt);
                                                                                    }
                                                                                },
                                                                                value: "6"
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "163px",
                                                                                left: "95px",
                                                                                width: "294px",
                                                                                height: "60px"
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("1", evt);
                                                                                    }
                                                                                },
                                                                                value: "1"
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("2", evt);
                                                                                    }
                                                                                },
                                                                                value: "2"
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("3", evt);
                                                                                    }
                                                                                },
                                                                                value: "3"
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "227px",
                                                                                left: "95px",
                                                                                width: "294px",
                                                                                height: "60px"
                                                                            },
                                                                            show: function() {
                                                                                return _vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("\uFF0C", evt);
                                                                                    }
                                                                                },
                                                                                value: "，"
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("0", evt);
                                                                                    }
                                                                                },
                                                                                value: "0"
                                                                            }
                                                                        }, []),
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                classList: [
                                                                                    "calbtnt9"
                                                                                ],
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onSelect("\u3002", evt);
                                                                                    }
                                                                                },
                                                                                value: "。"
                                                                            }
                                                                        }, [])
                                                                    ]),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/t9/del.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "35px",
                                                                                left: "389px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("D", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/t9/space.png",
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "99px",
                                                                                left: "389px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("space", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "" === _vm_.downFlag && !_vm_.numFlag;
                                                                            }
                                                                        }
                                                                    }, []),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "204px",
                                                                                left: "78px"
                                                                            },
                                                                            src: "/components/InputMethod/assets/full/up.png",
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("down", evt);
                                                                                }
                                                                            },
                                                                            show: function() {
                                                                                return "down" === _vm_.downFlag;
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ])
                                                            ];
                                                        })
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return "rect" === _vm_.screentype;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            style: function() {
                                                                return __webpack_require__.g.$translateStyle$("width: " + _vm_.screenWidthRect + "px;height: 255px;flex-direction: column");
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                style: function() {
                                                                    return __webpack_require__.g.$translateStyle$("position:absolute;top:-11px;width:" + _vm_.screenWidthRect + "px;height:276px;justify-content: center");
                                                                },
                                                                static: true
                                                            }
                                                        }, [
                                                            aiot.__ce__("progress", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    percent: function() {
                                                                        return _vm_.percent67;
                                                                    },
                                                                    style: {
                                                                        position: "absolute",
                                                                        bottom: "15px",
                                                                        width: "80px",
                                                                        color: "#ffffff",
                                                                        strokeWidth: "6px",
                                                                        layerColor: "#262626"
                                                                    }
                                                                }
                                                            }, []),
                                                            aiot.__ce__("scroll", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    id: "keyboard67",
                                                                    scrollX: function() {
                                                                        return true;
                                                                    },
                                                                    events: {
                                                                        scroll: function(evt) {
                                                                            return _vm_.handelScroll(evt);
                                                                        }
                                                                    },
                                                                    style: function() {
                                                                        return __webpack_require__.g.$translateStyle$("width: " + _vm_.screenWidthRect + "px");
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return !_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    left: "6px",
                                                                                    flexDirection: "column"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "0px",
                                                                                        marginTop: "0px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["full"][0];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn67"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "32px",
                                                                                        marginTop: "-5px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["full"][1];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn67"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "64px",
                                                                                        marginTop: "-5px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["full"][2];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn67"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                }),
                                                                                aiot.__ce__("image", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        src: "/components/InputMethod/assets/horizontal/space.png",
                                                                                        style: {
                                                                                            width: "60px",
                                                                                            height: "60px"
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onBtnClick("space", evt);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ])
                                                                        ])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return !!_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    left: "6px",
                                                                                    flexDirection: "column"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "0px",
                                                                                        marginTop: "0px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["sign"][0];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn67"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "32px",
                                                                                        marginTop: "-5px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["sign"][1];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn67"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "64px",
                                                                                        marginTop: "-5px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["sign"][2];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn67"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ])
                                                                        ])
                                                                    ];
                                                                })
                                                            ])
                                                        ]),
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                style: function() {
                                                                    return __webpack_require__.g.$translateStyle$("width: " + _vm_.screenWidthRect + "px; flex-direction: row; justify-content: center");
                                                                }
                                                            }
                                                        }, [
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/horizontal/cn.png",
                                                                            style: {
                                                                                paddingTop: "6px",
                                                                                paddingRight: "6px",
                                                                                paddingBottom: "6px",
                                                                                paddingLeft: "6px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("lang", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "cn" === _vm_.lang && !_vm_.numFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                marginLeft: "6px",
                                                                                width: "60%",
                                                                                height: "60px",
                                                                                backgroundColor: "#262626",
                                                                                borderTopColor: "#333333",
                                                                                borderRightColor: "#333333",
                                                                                borderBottomColor: "#333333",
                                                                                borderLeftColor: "#333333",
                                                                                borderTopWidth: "3px",
                                                                                borderRightWidth: "3px",
                                                                                borderBottomWidth: "3px",
                                                                                borderLeftWidth: "3px",
                                                                                borderRadius: "100px",
                                                                                flexDirection: "row",
                                                                                alignItems: "center"
                                                                            }
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("scroll", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                id: "cvalWaiting",
                                                                                scrollX: function() {
                                                                                    return true;
                                                                                },
                                                                                style: {
                                                                                    position: "absolute",
                                                                                    width: "85%",
                                                                                    height: "42px"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        position: "absolute",
                                                                                        left: "0px",
                                                                                        height: "42px",
                                                                                        paddingLeft: "20px",
                                                                                        paddingRight: "20px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__ce__("text", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        classList: [
                                                                                            "calbtn02"
                                                                                        ],
                                                                                        style: {
                                                                                            paddingRight: "10px"
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.pushCval(evt);
                                                                                            }
                                                                                        },
                                                                                        value: function() {
                                                                                            return _vm_.cval;
                                                                                        }
                                                                                    }
                                                                                }, []),
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.cvalList;
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "$item"
                                                                                    }
                                                                                }, function($idx, $item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                show: function() {
                                                                                                    return _vm_.resultList.length > $idx;
                                                                                                },
                                                                                                classList: [
                                                                                                    "calbtn02"
                                                                                                ],
                                                                                                style: {
                                                                                                    paddingRight: "10px"
                                                                                                },
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onRsSelect(_vm_.resultList[$idx], evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return _vm_.resultList[$idx];
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ])
                                                                        ]),
                                                                        aiot.__ci__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                shown: function() {
                                                                                    return _vm_.resultList.length > 0;
                                                                                }
                                                                            }
                                                                        }, function() {
                                                                            return [
                                                                                aiot.__ce__("image", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        style: {
                                                                                            position: "absolute",
                                                                                            right: "10px",
                                                                                            width: "60px",
                                                                                            height: "40px"
                                                                                        },
                                                                                        src: "/components/InputMethod/assets/horizontal/down2.png",
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onBtnClick("down", evt);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ];
                                                                        })
                                                                    ])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/horizontal/en.png",
                                                                            style: {
                                                                                paddingTop: "6px",
                                                                                paddingRight: "6px",
                                                                                paddingBottom: "6px",
                                                                                paddingLeft: "6px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("lang", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "" === _vm_.downFlag && _vm_.upperFlag && "en" === _vm_.lang && !_vm_.numFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/horizontal/bigA.png",
                                                                            style: {
                                                                                paddingTop: "6px",
                                                                                paddingRight: "6px",
                                                                                paddingBottom: "6px",
                                                                                paddingLeft: "6px",
                                                                                marginLeft: "6px",
                                                                                width: "94px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchLow", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "" === _vm_.downFlag && !_vm_.upperFlag && "en" === _vm_.lang && !_vm_.numFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/horizontal/a.png",
                                                                            style: {
                                                                                paddingTop: "6px",
                                                                                paddingRight: "6px",
                                                                                paddingBottom: "6px",
                                                                                paddingLeft: "6px",
                                                                                marginLeft: "6px",
                                                                                width: "94px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchUpper", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/horizontal/123.png",
                                                                            style: {
                                                                                marginLeft: "6px",
                                                                                paddingTop: "6px",
                                                                                paddingRight: "6px",
                                                                                paddingBottom: "6px",
                                                                                paddingLeft: "6px",
                                                                                width: "94px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchNum", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return _vm_.numFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/horizontal/back2.png",
                                                                            style: {
                                                                                marginLeft: "6px",
                                                                                paddingTop: "6px",
                                                                                paddingRight: "6px",
                                                                                paddingBottom: "6px",
                                                                                paddingLeft: "6px",
                                                                                width: "159px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("switchCn", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return !_vm_.numFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/horizontal/del.png",
                                                                            style: {
                                                                                marginLeft: "6px",
                                                                                paddingTop: "6px",
                                                                                paddingRight: "6px",
                                                                                paddingBottom: "6px",
                                                                                paddingLeft: "6px",
                                                                                width: "60px",
                                                                                height: "60px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("D", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ];
                                                            }),
                                                            aiot.__ci__({
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    shown: function() {
                                                                        return !!_vm_.numFlag;
                                                                    }
                                                                }
                                                            }, function() {
                                                                return [
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            src: "/components/InputMethod/assets/horizontal/del2.png",
                                                                            style: {
                                                                                marginLeft: "6px",
                                                                                paddingTop: "6px",
                                                                                paddingRight: "6px",
                                                                                paddingBottom: "6px",
                                                                                paddingLeft: "6px"
                                                                            },
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("D", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ];
                                                            })
                                                        ]),
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                shown: function() {
                                                                    return "down" === _vm_.downFlag;
                                                                }
                                                            }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("div", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        style: function() {
                                                                            return __webpack_require__.g.$translateStyle$("position: absolute;left: 0px;top: 0px;width: " + _vm_.screenWidthRect + "px;height: 252px;background-color: black; justify-content:center; flex-direction:column; align-items:center");
                                                                        }
                                                                    }
                                                                }, [
                                                                    aiot.__ce__("div", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            classList: [
                                                                                "list67"
                                                                            ]
                                                                        }
                                                                    }, [
                                                                        aiot.__ce__("list", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    width: "100%",
                                                                                    height: "100%"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__cf__({
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    exp: function() {
                                                                                        return _vm_.resultList2;
                                                                                    },
                                                                                    key: "$idx",
                                                                                    value: "itemArray"
                                                                                }
                                                                            }, function($idx, itemArray) {
                                                                                return [
                                                                                    aiot.__ce__("list-item", {
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            type: "waitingRows67",
                                                                                            classList: [
                                                                                                "item67"
                                                                                            ]
                                                                                        }
                                                                                    }, [
                                                                                        aiot.__cf__({
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                exp: function() {
                                                                                                    return itemArray;
                                                                                                },
                                                                                                key: "$idx",
                                                                                                value: "item"
                                                                                            }
                                                                                        }, function($idx, item) {
                                                                                            return [
                                                                                                aiot.__ce__("div", {
                                                                                                    __vm__: _vm_,
                                                                                                    __opts__: {
                                                                                                        classList: [
                                                                                                            "item",
                                                                                                            "column",
                                                                                                            "center"
                                                                                                        ]
                                                                                                    }
                                                                                                }, [
                                                                                                    aiot.__ce__("input", {
                                                                                                        __vm__: _vm_,
                                                                                                        __opts__: {
                                                                                                            classList: [
                                                                                                                "calbtn02"
                                                                                                            ],
                                                                                                            type: "button",
                                                                                                            value: function() {
                                                                                                                return item;
                                                                                                            },
                                                                                                            events: {
                                                                                                                click: function(evt) {
                                                                                                                    return _vm_.onRsSelect(item, evt);
                                                                                                                }
                                                                                                            }
                                                                                                        }
                                                                                                    }, [])
                                                                                                ])
                                                                                            ];
                                                                                        })
                                                                                    ])
                                                                                ];
                                                                            })
                                                                        ])
                                                                    ]),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                marginTop: "5px"
                                                                            },
                                                                            src: "/components/InputMethod/assets/horizontal/up2.png",
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("down", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ])
                                                            ];
                                                        })
                                                    ])
                                                ];
                                            }),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return "pill-shaped" === _vm_.screentype;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            style: {
                                                                width: "192px",
                                                                height: "305px"
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                style: {
                                                                    position: "absolute",
                                                                    left: "0px",
                                                                    top: "34px",
                                                                    width: "192px",
                                                                    height: "276px"
                                                                }
                                                            }
                                                        }, [
                                                            aiot.__ce__("progress", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    percent: function() {
                                                                        return 30 + _vm_.percent66;
                                                                    },
                                                                    type: "arc",
                                                                    style: {
                                                                        startAngle: "204deg",
                                                                        totalAngle: "-48deg",
                                                                        width: "188px",
                                                                        height: "188px",
                                                                        top: "86px",
                                                                        left: "2px",
                                                                        position: "absolute",
                                                                        color: "#ffffff",
                                                                        strokeWidth: "6px",
                                                                        layerColor: "#262626"
                                                                    }
                                                                }
                                                            }, []),
                                                            aiot.__ce__("scroll", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    id: "keyboard66",
                                                                    scrollX: function() {
                                                                        return true;
                                                                    },
                                                                    events: {
                                                                        scroll: function(evt) {
                                                                            return _vm_.handelScroll(evt);
                                                                        }
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return !_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    left: "3px",
                                                                                    flexDirection: "column"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "0px",
                                                                                        marginTop: "0px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["full"][0];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn66"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "32px",
                                                                                        marginTop: "-5px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["full"][1];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn66"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "64px",
                                                                                        marginTop: "-5px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["full"][2];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn66"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                }),
                                                                                aiot.__ce__("image", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        src: "/components/InputMethod/assets/arc/space.png",
                                                                                        style: {
                                                                                            width: "60px",
                                                                                            height: "60px"
                                                                                        },
                                                                                        events: {
                                                                                            click: function(evt) {
                                                                                                return _vm_.onBtnClick("space", evt);
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }, [])
                                                                            ])
                                                                        ])
                                                                    ];
                                                                }),
                                                                aiot.__ci__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        shown: function() {
                                                                            return !!_vm_.numFlag;
                                                                        }
                                                                    }
                                                                }, function() {
                                                                    return [
                                                                        aiot.__ce__("div", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                style: {
                                                                                    left: "3px",
                                                                                    flexDirection: "column"
                                                                                }
                                                                            }
                                                                        }, [
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "0px",
                                                                                        marginTop: "0px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["sign"][0];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn66"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "32px",
                                                                                        marginTop: "-5px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["sign"][1];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn66"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ]),
                                                                            aiot.__ce__("div", {
                                                                                __vm__: _vm_,
                                                                                __opts__: {
                                                                                    style: {
                                                                                        marginLeft: "64px",
                                                                                        marginTop: "-5px",
                                                                                        height: "60px"
                                                                                    }
                                                                                }
                                                                            }, [
                                                                                aiot.__cf__({
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        exp: function() {
                                                                                            return _vm_.keys["sign"][2];
                                                                                        },
                                                                                        key: "$idx",
                                                                                        value: "item"
                                                                                    }
                                                                                }, function($idx, item) {
                                                                                    return [
                                                                                        aiot.__ce__("text", {
                                                                                            __vm__: _vm_,
                                                                                            __opts__: {
                                                                                                classList: [
                                                                                                    "calbtn66"
                                                                                                ],
                                                                                                events: {
                                                                                                    click: function(evt) {
                                                                                                        return _vm_.onSelect(item, evt);
                                                                                                    }
                                                                                                },
                                                                                                value: function() {
                                                                                                    return item;
                                                                                                }
                                                                                            }
                                                                                        }, [])
                                                                                    ];
                                                                                })
                                                                            ])
                                                                        ])
                                                                    ];
                                                                })
                                                            ])
                                                        ]),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                style: {
                                                                    position: "absolute",
                                                                    left: "3px",
                                                                    top: "47px",
                                                                    width: "186px",
                                                                    height: "60px"
                                                                },
                                                                src: "/components/InputMethod/assets/arc/search.png"
                                                            }
                                                        }, []),
                                                        aiot.__ce__("scroll", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                id: "cvalWaiting",
                                                                scrollX: function() {
                                                                    return true;
                                                                },
                                                                style: {
                                                                    position: "absolute",
                                                                    left: "15px",
                                                                    top: "56px",
                                                                    width: "144px",
                                                                    height: "42px"
                                                                }
                                                            }
                                                        }, [
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    style: {
                                                                        position: "absolute",
                                                                        left: "0px",
                                                                        top: "0px",
                                                                        height: "42px",
                                                                        paddingRight: "20px"
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ce__("text", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        classList: [
                                                                            "calbtn02"
                                                                        ],
                                                                        style: {
                                                                            paddingRight: "10px"
                                                                        },
                                                                        events: {
                                                                            click: function(evt) {
                                                                                return _vm_.pushCval(evt);
                                                                            }
                                                                        },
                                                                        value: function() {
                                                                            return _vm_.cval;
                                                                        }
                                                                    }
                                                                }, []),
                                                                aiot.__cf__({
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        exp: function() {
                                                                            return _vm_.cvalList;
                                                                        },
                                                                        key: "$idx",
                                                                        value: "$item"
                                                                    }
                                                                }, function($idx, $item) {
                                                                    return [
                                                                        aiot.__ce__("text", {
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                show: function() {
                                                                                    return _vm_.resultList.length > $idx;
                                                                                },
                                                                                classList: [
                                                                                    "calbtn02"
                                                                                ],
                                                                                style: {
                                                                                    paddingRight: "10px"
                                                                                },
                                                                                events: {
                                                                                    click: function(evt) {
                                                                                        return _vm_.onRsSelect(_vm_.resultList[$idx], evt);
                                                                                    }
                                                                                },
                                                                                value: function() {
                                                                                    return _vm_.resultList[$idx];
                                                                                }
                                                                            }
                                                                        }, [])
                                                                    ];
                                                                })
                                                            ])
                                                        ]),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                show: function() {
                                                                    return _vm_.resultList.length > 0;
                                                                },
                                                                style: {
                                                                    position: "absolute",
                                                                    left: "120px",
                                                                    top: "57px",
                                                                    width: "60px",
                                                                    height: "40px"
                                                                },
                                                                src: "/components/InputMethod/assets/arc/down2.png",
                                                                events: {
                                                                    click: function(evt) {
                                                                        return _vm_.onBtnClick("down", evt);
                                                                    }
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                src: "/components/InputMethod/assets/arc/cn.png",
                                                                style: {
                                                                    position: "absolute",
                                                                    top: "0px",
                                                                    left: "9px",
                                                                    width: "48px",
                                                                    height: "42px"
                                                                },
                                                                events: {
                                                                    click: function(evt) {
                                                                        return _vm_.onBtnClick("lang", evt);
                                                                    }
                                                                },
                                                                show: function() {
                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                src: "/components/InputMethod/assets/arc/en.png",
                                                                style: {
                                                                    position: "absolute",
                                                                    top: "0px",
                                                                    left: "9px",
                                                                    width: "48px",
                                                                    height: "42px"
                                                                },
                                                                events: {
                                                                    click: function(evt) {
                                                                        return _vm_.onBtnClick("lang", evt);
                                                                    }
                                                                },
                                                                show: function() {
                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "en" === _vm_.lang;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                src: "/components/InputMethod/assets/arc/back2.png",
                                                                style: {
                                                                    position: "absolute",
                                                                    top: "0px",
                                                                    left: "9px",
                                                                    width: "48px",
                                                                    height: "42px"
                                                                },
                                                                events: {
                                                                    click: function(evt) {
                                                                        return _vm_.onBtnClick("switchCn", evt);
                                                                    }
                                                                },
                                                                show: function() {
                                                                    return _vm_.numFlag && "cn" === _vm_.lang;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                src: "/components/InputMethod/assets/arc/123.png",
                                                                style: {
                                                                    position: "absolute",
                                                                    left: "70px",
                                                                    top: "0px",
                                                                    width: "52px",
                                                                    height: "42px"
                                                                },
                                                                events: {
                                                                    click: function(evt) {
                                                                        return _vm_.onBtnClick("switchNum", evt);
                                                                    }
                                                                },
                                                                show: function() {
                                                                    return "" === _vm_.downFlag && !_vm_.numFlag && "cn" === _vm_.lang;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                src: "/components/InputMethod/assets/arc/bigA.png",
                                                                style: {
                                                                    position: "absolute",
                                                                    top: "0px",
                                                                    left: "72px",
                                                                    width: "48px",
                                                                    height: "42px"
                                                                },
                                                                events: {
                                                                    click: function(evt) {
                                                                        return _vm_.onBtnClick("switchLow", evt);
                                                                    }
                                                                },
                                                                show: function() {
                                                                    return "" === _vm_.downFlag && _vm_.upperFlag && "en" === _vm_.lang;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                src: "/components/InputMethod/assets/arc/a.png",
                                                                style: {
                                                                    position: "absolute",
                                                                    top: "0px",
                                                                    left: "72px",
                                                                    width: "48px",
                                                                    height: "42px"
                                                                },
                                                                events: {
                                                                    click: function(evt) {
                                                                        return _vm_.onBtnClick("switchUpper", evt);
                                                                    }
                                                                },
                                                                show: function() {
                                                                    return "" === _vm_.downFlag && !_vm_.upperFlag && "en" === _vm_.lang;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                src: "/components/InputMethod/assets/arc/del.png",
                                                                style: {
                                                                    position: "absolute",
                                                                    left: "135px",
                                                                    top: "0px",
                                                                    width: "48px",
                                                                    height: "42px"
                                                                },
                                                                events: {
                                                                    click: function(evt) {
                                                                        return _vm_.onBtnClick("D", evt);
                                                                    }
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                shown: function() {
                                                                    return "down" === _vm_.downFlag;
                                                                }
                                                            }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("div", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        style: {
                                                                            position: "absolute",
                                                                            left: "0px",
                                                                            top: "47px",
                                                                            width: "192px",
                                                                            height: "263px",
                                                                            backgroundColor: "black"
                                                                        }
                                                                    }
                                                                }, [
                                                                    aiot.__ce__("list", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            classList: [
                                                                                "list66"
                                                                            ]
                                                                        }
                                                                    }, [
                                                                        aiot.__cf__({
                                                                            __vm__: _vm_,
                                                                            __opts__: {
                                                                                exp: function() {
                                                                                    return _vm_.resultList2;
                                                                                },
                                                                                key: "$idx",
                                                                                value: "itemArray"
                                                                            }
                                                                        }, function($idx, itemArray) {
                                                                            return [
                                                                                aiot.__ce__("list-item", {
                                                                                    __vm__: _vm_,
                                                                                    __opts__: {
                                                                                        type: "waitingRows66",
                                                                                        classList: [
                                                                                            "item66"
                                                                                        ]
                                                                                    }
                                                                                }, [
                                                                                    aiot.__cf__({
                                                                                        __vm__: _vm_,
                                                                                        __opts__: {
                                                                                            exp: function() {
                                                                                                return itemArray;
                                                                                            },
                                                                                            key: "$idx",
                                                                                            value: "item"
                                                                                        }
                                                                                    }, function($idx, item) {
                                                                                        return [
                                                                                            aiot.__ce__("div", {
                                                                                                __vm__: _vm_,
                                                                                                __opts__: {
                                                                                                    classList: [
                                                                                                        "item",
                                                                                                        "column",
                                                                                                        "center"
                                                                                                    ]
                                                                                                }
                                                                                            }, [
                                                                                                aiot.__ce__("input", {
                                                                                                    __vm__: _vm_,
                                                                                                    __opts__: {
                                                                                                        classList: [
                                                                                                            "calbtn0"
                                                                                                        ],
                                                                                                        type: "button",
                                                                                                        value: function() {
                                                                                                            return item;
                                                                                                        },
                                                                                                        events: {
                                                                                                            click: function(evt) {
                                                                                                                return _vm_.onRsSelect(item, evt);
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                }, [])
                                                                                            ])
                                                                                        ];
                                                                                    })
                                                                                ])
                                                                            ];
                                                                        })
                                                                    ]),
                                                                    aiot.__ce__("image", {
                                                                        __vm__: _vm_,
                                                                        __opts__: {
                                                                            style: {
                                                                                position: "absolute",
                                                                                top: "196px",
                                                                                left: "56px",
                                                                                width: "80px",
                                                                                height: "60px"
                                                                            },
                                                                            src: "/components/InputMethod/assets/arc/up2.png",
                                                                            events: {
                                                                                click: function(evt) {
                                                                                    return _vm_.onBtnClick("down", evt);
                                                                                }
                                                                            }
                                                                        }
                                                                    }, [])
                                                                ])
                                                            ];
                                                        })
                                                    ])
                                                ];
                                            })
                                        ])
                                    ];
                                })
                            ]);
                        };
                        module.exports = function($app_exports$) {
                            $app_script$({}, $app_exports$, $app_require$1);
                            $app_exports$.default.template = $app_template$;
                            $app_exports$.default.style = $app_style$;
                        };
                    },
                    "./src/components/InputMethod/assets/dic.js" (__unused_rspack_module, exports) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.dict = void 0;
                        const dict = exports.dict = {
                            a: "阿啊呵腌嗄吖锕",
                            e: "额阿俄恶鹅遏鄂厄饿峨扼娥鳄哦蛾噩愕讹锷垩婀鹗萼谔莪腭锇颚呃阏屙苊轭",
                            ai: "爱埃艾碍癌哀挨矮隘蔼唉皑哎霭捱暧嫒嗳瑷嗌锿砹",
                            ei: "诶",
                            xi: "系西席息希习吸喜细析戏洗悉锡溪惜稀袭夕洒晰昔牺腊烯熙媳栖膝隙犀蹊硒兮熄曦禧嬉玺奚汐徙羲铣淅嘻歙熹矽蟋郗唏皙隰樨浠忾蜥檄郄翕阋鳃舾屣葸螅咭粞觋欷僖醯鼷裼穸饩舄禊诶菥蓰",
                            yi: "一以已意议义益亿易医艺食依移衣异伊仪宜射遗疑毅谊亦疫役忆抑尾乙译翼蛇溢椅沂泄逸蚁夷邑怡绎彝裔姨熠贻矣屹颐倚诣胰奕翌疙弈轶蛾驿壹猗臆弋铱旖漪迤佚翊诒怿痍懿饴峄揖眙镒仡黟肄咿翳挹缢呓刈咦嶷羿钇殪荑薏蜴镱噫癔苡悒嗌瘗衤佾埸圯舣酏劓",
                            an: "安案按岸暗鞍氨俺胺铵谙庵黯鹌桉埯犴揞厂广",
                            han: "厂汉韩含旱寒汗涵函喊憾罕焊翰邯撼瀚憨捍酣悍鼾邗颔蚶晗菡旰顸犴焓撖",
                            ang: "昂仰盎肮",
                            ao: "奥澳傲熬凹鳌敖遨鏖袄坳翱嗷拗懊岙螯骜獒鏊艹媪廒聱",
                            wa: "瓦挖娃洼袜蛙凹哇佤娲呙腽",
                            yu: "于与育余预域予遇奥语誉玉鱼雨渔裕愈娱欲吁舆宇羽逾豫郁寓吾狱喻御浴愉禹俞邪榆愚渝尉淤虞屿峪粥驭瑜禺毓钰隅芋熨瘀迂煜昱汩於臾盂聿竽萸妪腴圄谕觎揄龉谀俣馀庾妤瘐鬻欤鹬阈嵛雩鹆圉蜮伛纡窬窳饫蓣狳肀舁蝓燠",
                            niu: "牛纽扭钮拗妞忸狃",
                            o: "哦噢喔",
                            ba: "把八巴拔伯吧坝爸霸罢芭跋扒叭靶疤笆耙鲅粑岜灞钯捌菝魃茇",
                            pa: "怕帕爬扒趴琶啪葩耙杷钯筢",
                            pi: "被批副否皮坏辟啤匹披疲罢僻毗坯脾譬劈媲屁琵邳裨痞癖陂丕枇噼霹吡纰砒铍淠郫埤濞睥芘蚍圮鼙罴蜱疋貔仳庀擗甓陴",
                            bi: "比必币笔毕秘避闭佛辟壁弊彼逼碧鼻臂蔽拂泌璧庇痹毙弼匕鄙陛裨贲敝蓖吡篦纰俾铋毖筚荸薜婢哔跸濞秕荜愎睥妣芘箅髀畀滗狴萆嬖襞舭",
                            bai: "百白败摆伯拜柏佰掰呗擘捭稗",
                            bo: "波博播勃拨薄佛伯玻搏柏泊舶剥渤卜驳簿脖膊簸菠礴箔铂亳钵帛擘饽跛钹趵檗啵鹁擗踣",
                            bei: "北被备倍背杯勃贝辈悲碑臂卑悖惫蓓陂钡狈呗焙碚褙庳鞴孛鹎邶鐾",
                            ban: "办版半班般板颁伴搬斑扮拌扳瓣坂阪绊钣瘢舨癍",
                            pan: "判盘番潘攀盼拚畔胖叛拌蹒磐爿蟠泮袢襻丬",
                            bin: "份宾频滨斌彬濒殡缤鬓槟摈膑玢镔豳髌傧",
                            bang: "帮邦彭旁榜棒膀镑绑傍磅蚌谤梆浜蒡",
                            pang: "旁庞乓磅螃彷滂逄耪",
                            beng: "泵崩蚌蹦迸绷甭嘣甏堋",
                            bao: "报保包宝暴胞薄爆炮饱抱堡剥鲍曝葆瀑豹刨褒雹孢苞煲褓趵鸨龅勹",
                            bu: "不部步布补捕堡埔卜埠簿哺怖钚卟瓿逋晡醭钸",
                            pu: "普暴铺浦朴堡葡谱埔扑仆蒲曝瀑溥莆圃璞濮菩蹼匍噗氆攵镨攴镤",
                            mian: "面棉免绵缅勉眠冕娩腼渑湎沔黾宀眄",
                            po: "破繁坡迫颇朴泊婆泼魄粕鄱珀陂叵笸泺皤钋钷",
                            fan: "反范犯繁饭泛翻凡返番贩烦拚帆樊藩矾梵蕃钒幡畈蘩蹯燔",
                            fu: "府服副负富复福夫妇幅付扶父符附腐赴佛浮覆辅傅伏抚赋辐腹弗肤阜袱缚甫氟斧孚敷俯拂俘咐腑孵芙涪釜脯茯馥宓绂讣呋罘麸蝠匐芾蜉跗凫滏蝮驸绋蚨砩桴赙菔呒趺苻拊阝鲋怫稃郛莩幞祓艴黻黼鳆",
                            ben: "本体奔苯笨夯贲锛畚坌",
                            feng: "风丰封峰奉凤锋冯逢缝蜂枫疯讽烽俸沣酆砜葑唪",
                            bian: "变便边编遍辩鞭辨贬匾扁卞汴辫砭苄蝙鳊弁窆笾煸褊碥忭缏",
                            pian: "便片篇偏骗翩扁骈胼蹁谝犏缏",
                            zhen: "镇真针圳振震珍阵诊填侦臻贞枕桢赈祯帧甄斟缜箴疹砧榛鸩轸稹溱蓁胗椹朕畛浈",
                            biao: "表标彪镖裱飚膘飙镳婊骠飑杓髟鳔灬瘭",
                            piao: "票朴漂飘嫖瓢剽缥殍瞟骠嘌莩螵",
                            huo: "和活或货获火伙惑霍祸豁嚯藿锪蠖钬耠镬夥灬劐攉",
                            bie: "别鳖憋瘪蹩",
                            min: "民敏闽闵皿泯岷悯珉抿黾缗玟愍苠鳘",
                            fen: "分份纷奋粉氛芬愤粪坟汾焚酚吩忿棼玢鼢瀵偾鲼",
                            bing: "并病兵冰屏饼炳秉丙摒柄槟禀枋邴冫",
                            geng: "更耕颈庚耿梗埂羹哽赓绠鲠",
                            fang: "方放房防访纺芳仿坊妨肪邡舫彷枋鲂匚钫",
                            xian: "现先县见线限显险献鲜洗宪纤陷闲贤仙衔掀咸嫌掺羡弦腺痫娴舷馅酰铣冼涎暹籼锨苋蚬跹岘藓燹鹇氙莶霰跣猃彡祆筅",
                            fou: "不否缶",
                            ca: "拆擦嚓礤",
                            cha: "查察差茶插叉刹茬楂岔诧碴嚓喳姹杈汊衩搽槎镲苴檫馇锸猹",
                            cai: "才采财材菜彩裁蔡猜踩睬",
                            can: "参残餐灿惨蚕掺璨惭粲孱骖黪",
                            shen: "信深参身神什审申甚沈伸慎渗肾绅莘呻婶娠砷蜃哂椹葚吲糁渖诜谂矧胂",
                            cen: "参岑涔",
                            san: "三参散伞叁糁馓毵",
                            cang: "藏仓苍沧舱臧伧",
                            zang: "藏脏葬赃臧奘驵",
                            chen: "称陈沈沉晨琛臣尘辰衬趁忱郴宸谌碜嗔抻榇伧谶龀肜",
                            cao: "草操曹槽糙嘈漕螬艚屮",
                            ce: "策测册侧厕栅恻",
                            ze: "责则泽择侧咋啧仄箦赜笮舴昃迮帻",
                            zhai: "债择齐宅寨侧摘窄斋祭翟砦瘵哜",
                            dao: "到道导岛倒刀盗稻蹈悼捣叨祷焘氘纛刂帱忉",
                            ceng: "层曾蹭噌",
                            zha: "查扎炸诈闸渣咋乍榨楂札栅眨咤柞喳喋铡蚱吒怍砟揸痄哳齄",
                            chai: "差拆柴钗豺侪虿瘥",
                            ci: "次此差词辞刺瓷磁兹慈茨赐祠伺雌疵鹚糍呲粢",
                            zi: "资自子字齐咨滋仔姿紫兹孜淄籽梓鲻渍姊吱秭恣甾孳訾滓锱辎趑龇赀眦缁呲笫谘嵫髭茈粢觜耔",
                            cuo: "措错磋挫搓撮蹉锉厝嵯痤矬瘥脞鹾",
                            chan: "产单阐崭缠掺禅颤铲蝉搀潺蟾馋忏婵孱觇廛谄谗澶骣羼躔蒇冁",
                            shan: "山单善陕闪衫擅汕扇掺珊禅删膳缮赡鄯栅煽姗跚鳝嬗潸讪舢苫疝掸膻钐剡蟮芟埏彡骟",
                            zhan: "展战占站崭粘湛沾瞻颤詹斩盏辗绽毡栈蘸旃谵搌",
                            xin: "新心信辛欣薪馨鑫芯锌忻莘昕衅歆囟忄镡",
                            lian: "联连练廉炼脸莲恋链帘怜涟敛琏镰濂楝鲢殓潋裢裣臁奁莶蠊蔹",
                            chang: "场长厂常偿昌唱畅倡尝肠敞倘猖娼淌裳徜昶怅嫦菖鲳阊伥苌氅惝鬯",
                            zhang: "长张章障涨掌帐胀彰丈仗漳樟账杖璋嶂仉瘴蟑獐幛鄣嫜",
                            chao: "超朝潮炒钞抄巢吵剿绰嘲晁焯耖怊",
                            zhao: "着照招找召朝赵兆昭肇罩钊沼嘲爪诏濯啁棹笊",
                            zhou: "调州周洲舟骤轴昼宙粥皱肘咒帚胄绉纣妯啁诌繇碡籀酎荮",
                            che: "车彻撤尺扯澈掣坼砗屮",
                            ju: "车局据具举且居剧巨聚渠距句拒俱柜菊拘炬桔惧矩鞠驹锯踞咀瞿枸掬沮莒橘飓疽钜趄踽遽琚龃椐苣裾榘狙倨榉苴讵雎锔窭鞫犋屦醵",
                            cheng: "成程城承称盛抢乘诚呈净惩撑澄秤橙骋逞瞠丞晟铛埕塍蛏柽铖酲裎枨",
                            rong: "容荣融绒溶蓉熔戎榕茸冗嵘肜狨蝾",
                            sheng: "生声升胜盛乘圣剩牲甸省绳笙甥嵊晟渑眚",
                            deng: "等登邓灯澄凳瞪蹬噔磴嶝镫簦戥",
                            zhi: "制之治质职只志至指织支值知识直致执置止植纸拓智殖秩旨址滞氏枝芝脂帜汁肢挚稚酯掷峙炙栉侄芷窒咫吱趾痔蜘郅桎雉祉郦陟痣蛭帙枳踯徵胝栀贽祗豸鸷摭轵卮轾彘觯絷跖埴夂黹忮骘膣踬",
                            zheng: "政正证争整征郑丁症挣蒸睁铮筝拯峥怔诤狰徵钲",
                            tang: "堂唐糖汤塘躺趟倘棠烫淌膛搪镗傥螳溏帑羰樘醣螗耥铴瑭",
                            chi: "持吃池迟赤驰尺斥齿翅匙痴耻炽侈弛叱啻坻眙嗤墀哧茌豉敕笞饬踟蚩柢媸魑篪褫彳鸱螭瘛眵傺",
                            shi: "是时实事市十使世施式势视识师史示石食始士失适试什泽室似诗饰殖释驶氏硕逝湿蚀狮誓拾尸匙仕柿矢峙侍噬嗜栅拭嘘屎恃轼虱耆舐莳铈谥炻豕鲥饣螫酾筮埘弑礻蓍鲺贳",
                            qi: "企其起期气七器汽奇齐启旗棋妻弃揭枝歧欺骑契迄亟漆戚岂稽岐琦栖缉琪泣乞砌祁崎绮祺祈凄淇杞脐麒圻憩芪伎俟畦耆葺沏萋骐鳍綦讫蕲屺颀亓碛柒啐汔綮萁嘁蛴槭欹芑桤丌蜞",
                            chuai: "揣踹啜搋膪",
                            tuo: "托脱拓拖妥驼陀沱鸵驮唾椭坨佗砣跎庹柁橐乇铊沲酡鼍箨柝",
                            duo: "多度夺朵躲铎隋咄堕舵垛惰哆踱跺掇剁柁缍沲裰哚隳",
                            xue: "学血雪削薛穴靴谑噱鳕踅泶彐",
                            chong: "重种充冲涌崇虫宠忡憧舂茺铳艟",
                            chou: "筹抽绸酬愁丑臭仇畴稠瞅踌惆俦瘳雠帱",
                            qiu: "求球秋丘邱仇酋裘龟囚遒鳅虬蚯泅楸湫犰逑巯艽俅蝤赇鼽糗",
                            xiu: "修秀休宿袖绣臭朽锈羞嗅岫溴庥馐咻髹鸺貅",
                            chu: "出处础初助除储畜触楚厨雏矗橱锄滁躇怵绌搐刍蜍黜杵蹰亍樗憷楮",
                            tuan: "团揣湍疃抟彖",
                            zhui: "追坠缀揣椎锥赘惴隹骓缒",
                            chuan: "传川船穿串喘椽舛钏遄氚巛舡",
                            zhuan: "专转传赚砖撰篆馔啭颛",
                            yuan: "元员院原源远愿园援圆缘袁怨渊苑宛冤媛猿垣沅塬垸鸳辕鸢瑗圜爰芫鼋橼螈眢箢掾",
                            cuan: "窜攒篡蹿撺爨汆镩",
                            chuang: "创床窗闯幢疮怆",
                            zhuang: "装状庄壮撞妆幢桩奘僮戆",
                            chui: "吹垂锤炊椎陲槌捶棰",
                            chun: "春纯醇淳唇椿蠢鹑朐莼肫蝽",
                            zhun: "准屯淳谆肫窀",
                            cu: "促趋趣粗簇醋卒蹴猝蹙蔟殂徂",
                            dun: "吨顿盾敦蹲墩囤沌钝炖盹遁趸砘礅",
                            qu: "区去取曲趋渠趣驱屈躯衢娶祛瞿岖龋觑朐蛐癯蛆苣阒诎劬蕖蘧氍黢蠼璩麴鸲磲",
                            xu: "需许续须序徐休蓄畜虚吁绪叙旭邪恤墟栩絮圩婿戌胥嘘浒煦酗诩朐盱蓿溆洫顼勖糈砉醑",
                            chuo: "辍绰戳淖啜龊踔辶",
                            zu: "组族足祖租阻卒俎诅镞菹",
                            ji: "济机其技基记计系期际及集级几给积极己纪即继击既激绩急奇吉季齐疾迹鸡剂辑籍寄挤圾冀亟寂暨脊跻肌稽忌饥祭缉棘矶汲畸姬藉瘠骥羁妓讥稷蓟悸嫉岌叽伎鲫诘楫荠戟箕霁嵇觊麂畿玑笈犄芨唧屐髻戢佶偈笄跽蒺乩咭赍嵴虮掎齑殛鲚剞洎丌墼蕺彐芰哜",
                            cong: "从丛匆聪葱囱琮淙枞骢苁璁",
                            zong: "总从综宗纵踪棕粽鬃偬枞腙",
                            cou: "凑辏腠楱",
                            cui: "衰催崔脆翠萃粹摧璀瘁悴淬啐隹毳榱",
                            wei: "为位委未维卫围违威伟危味微唯谓伪慰尾魏韦胃畏帷喂巍萎蔚纬潍尉渭惟薇苇炜圩娓诿玮崴桅偎逶倭猥囗葳隗痿猬涠嵬韪煨艉隹帏闱洧沩隈鲔軎",
                            cun: "村存寸忖皴",
                            zuo: "作做座左坐昨佐琢撮祚柞唑嘬酢怍笮阼胙",
                            zuan: "钻纂攥缵躜",
                            da: "大达打答搭沓瘩惮嗒哒耷鞑靼褡笪怛妲",
                            dai: "大代带待贷毒戴袋歹呆隶逮岱傣棣怠殆黛甙埭诒绐玳呔迨",
                            tai: "大台太态泰抬胎汰钛苔薹肽跆邰鲐酞骀炱",
                            ta: "他它她拓塔踏塌榻沓漯獭嗒挞蹋趿遢铊鳎溻闼",
                            dan: "但单石担丹胆旦弹蛋淡诞氮郸耽殚惮儋眈疸澹掸膻啖箪聃萏瘅赕",
                            lu: "路六陆录绿露鲁卢炉鹿禄赂芦庐碌麓颅泸卤潞鹭辘虏璐漉噜戮鲈掳橹轳逯渌蓼撸鸬栌氇胪镥簏舻辂垆",
                            tan: "谈探坦摊弹炭坛滩贪叹谭潭碳毯瘫檀痰袒坍覃忐昙郯澹钽锬",
                            ren: "人任认仁忍韧刃纫饪妊荏稔壬仞轫亻衽",
                            jie: "家结解价界接节她届介阶街借杰洁截姐揭捷劫戒皆竭桔诫楷秸睫藉拮芥诘碣嗟颉蚧孑婕疖桀讦疥偈羯袷哜喈卩鲒骱",
                            yan: "研严验演言眼烟沿延盐炎燕岩宴艳颜殷彦掩淹阎衍铅雁咽厌焰堰砚唁焉晏檐蜒奄俨腌妍谚兖筵焱偃闫嫣鄢湮赝胭琰滟阉魇酽郾恹崦芫剡鼹菸餍埏谳讠厣罨",
                            dang: "当党档荡挡宕砀铛裆凼菪谠",
                            tao: "套讨跳陶涛逃桃萄淘掏滔韬叨洮啕绦饕鼗",
                            tiao: "条调挑跳迢眺苕窕笤佻啁粜髫铫祧龆蜩鲦",
                            te: "特忑忒铽慝",
                            de: "的地得德底锝",
                            dei: "得",
                            di: "的地第提低底抵弟迪递帝敌堤蒂缔滴涤翟娣笛棣荻谛狄邸嘀砥坻诋嫡镝碲骶氐柢籴羝睇觌",
                            ti: "体提题弟替梯踢惕剔蹄棣啼屉剃涕锑倜悌逖嚏荑醍绨鹈缇裼",
                            tui: "推退弟腿褪颓蜕忒煺",
                            you: "有由又优游油友右邮尤忧幼犹诱悠幽佑釉柚铀鱿囿酉攸黝莠猷蝣疣呦蚴莸莜铕宥繇卣牖鼬尢蚰侑",
                            dian: "电点店典奠甸碘淀殿垫颠滇癫巅惦掂癜玷佃踮靛钿簟坫阽",
                            tian: "天田添填甜甸恬腆佃舔钿阗忝殄畋栝掭",
                            zhu: "主术住注助属逐宁著筑驻朱珠祝猪诸柱竹铸株瞩嘱贮煮烛苎褚蛛拄铢洙竺蛀渚伫杼侏澍诛茱箸炷躅翥潴邾槠舳橥丶瘃麈疰",
                            nian: "年念酿辗碾廿捻撵拈蔫鲶埝鲇辇黏",
                            diao: "调掉雕吊钓刁貂凋碉鲷叼铫铞",
                            yao: "要么约药邀摇耀腰遥姚窑瑶咬尧钥谣肴夭侥吆疟妖幺杳舀窕窈曜鹞爻繇徭轺铫鳐崾珧",
                            die: "跌叠蝶迭碟爹谍牒耋佚喋堞瓞鲽垤揲蹀",
                            she: "设社摄涉射折舍蛇拾舌奢慑赦赊佘麝歙畲厍猞揲滠",
                            ye: "业也夜叶射野液冶喝页爷耶邪咽椰烨掖拽曳晔谒腋噎揶靥邺铘揲",
                            xie: "些解协写血叶谢械鞋胁斜携懈契卸谐泄蟹邪歇泻屑挟燮榭蝎撷偕亵楔颉缬邂鲑瀣勰榍薤绁渫廨獬躞",
                            zhe: "这者着著浙折哲蔗遮辙辄柘锗褶蜇蛰鹧谪赭摺乇磔螫",
                            ding: "定订顶丁鼎盯钉锭叮仃铤町酊啶碇腚疔玎耵",
                            diu: "丢铥",
                            ting: "听庭停厅廷挺亭艇婷汀铤烃霆町蜓葶梃莛",
                            dong: "动东董冬洞懂冻栋侗咚峒氡恫胴硐垌鸫岽胨",
                            tong: "同通统童痛铜桶桐筒彤侗佟潼捅酮砼瞳恸峒仝嗵僮垌茼",
                            zhong: "中重种众终钟忠仲衷肿踵冢盅蚣忪锺舯螽夂",
                            dou: "都斗读豆抖兜陡逗窦渎蚪痘蔸钭篼",
                            du: "度都独督读毒渡杜堵赌睹肚镀渎笃竺嘟犊妒牍蠹椟黩芏髑",
                            duan: "断段短端锻缎煅椴簖",
                            dui: "对队追敦兑堆碓镦怼憝",
                            rui: "瑞兑锐睿芮蕊蕤蚋枘",
                            yue: "月说约越乐跃兑阅岳粤悦曰钥栎钺樾瀹龠哕刖",
                            tun: "吞屯囤褪豚臀饨暾氽",
                            hui: "会回挥汇惠辉恢徽绘毁慧灰贿卉悔秽溃荟晖彗讳诲珲堕诙蕙晦睢麾烩茴喙桧蛔洄浍虺恚蟪咴隳缋哕",
                            wu: "务物无五武午吴舞伍污乌误亡恶屋晤悟吾雾芜梧勿巫侮坞毋诬呜钨邬捂鹜兀婺妩於戊鹉浯蜈唔骛仵焐芴鋈庑鼯牾怃圬忤痦迕杌寤阢",
                            ya: "亚压雅牙押鸭呀轧涯崖邪芽哑讶鸦娅衙丫蚜碣垭伢氩桠琊揠吖睚痖疋迓岈砑",
                            he: "和合河何核盖贺喝赫荷盒鹤吓呵苛禾菏壑褐涸阂阖劾诃颌嗬貉曷翮纥盍",
                            wo: "我握窝沃卧挝涡斡渥幄蜗喔倭莴龌肟硪",
                            en: "恩摁蒽",
                            n: "嗯唔",
                            er: "而二尔儿耳迩饵洱贰铒珥佴鸸鲕",
                            fa: "发法罚乏伐阀筏砝垡珐",
                            quan: "全权券泉圈拳劝犬铨痊诠荃醛蜷颧绻犭筌鬈悛辁畎",
                            fei: "费非飞肥废菲肺啡沸匪斐蜚妃诽扉翡霏吠绯腓痱芾淝悱狒榧砩鲱篚镄",
                            pei: "配培坏赔佩陪沛裴胚妃霈淠旆帔呸醅辔锫",
                            ping: "平评凭瓶冯屏萍苹乒坪枰娉俜鲆",
                            fo: "佛",
                            hu: "和护许户核湖互乎呼胡戏忽虎沪糊壶葫狐蝴弧瑚浒鹄琥扈唬滹惚祜囫斛笏芴醐猢怙唿戽槲觳煳鹕冱瓠虍岵鹱烀轷",
                            ga: "夹咖嘎尬噶旮伽尕钆尜",
                            ge: "个合各革格歌哥盖隔割阁戈葛鸽搁胳舸疙铬骼蛤咯圪镉颌仡硌嗝鬲膈纥袼搿塥哿虼",
                            ha: "哈蛤铪",
                            xia: "下夏峡厦辖霞夹虾狭吓侠暇遐瞎匣瑕唬呷黠硖罅狎瘕柙",
                            gai: "改该盖概溉钙丐芥赅垓陔戤",
                            hai: "海还害孩亥咳骸骇氦嗨胲醢",
                            gan: "干感赶敢甘肝杆赣乾柑尴竿秆橄矸淦苷擀酐绀泔坩旰疳澉",
                            gang: "港钢刚岗纲冈杠缸扛肛罡戆筻",
                            jiang: "将强江港奖讲降疆蒋姜浆匠酱僵桨绛缰犟豇礓洚茳糨耩",
                            hang: "行航杭巷夯吭桁沆绗颃",
                            gong: "工公共供功红贡攻宫巩龚恭拱躬弓汞蚣珙觥肱廾",
                            hong: "红宏洪轰虹鸿弘哄烘泓訇蕻闳讧荭黉薨",
                            guang: "广光逛潢犷胱咣桄",
                            qiong: "穷琼穹邛茕筇跫蛩銎",
                            gao: "高告搞稿膏糕镐皋羔锆杲郜睾诰藁篙缟槁槔",
                            hao: "好号毫豪耗浩郝皓昊皋蒿壕灏嚎濠蚝貉颢嗥薅嚆",
                            li: "理力利立里李历例离励礼丽黎璃厉厘粒莉梨隶栗荔沥犁漓哩狸藜罹篱鲤砺吏澧俐骊溧砾莅锂笠蠡蛎痢雳俪傈醴栎郦俚枥喱逦娌鹂戾砬唳坜疠蜊黧猁鬲粝蓠呖跞疬缡鲡鳢嫠詈悝苈篥轹",
                            jia: "家加价假佳架甲嘉贾驾嫁夹稼钾挟拮迦伽颊浃枷戛荚痂颉镓笳珈岬胛袈郏葭袷瘕铗跏蛱恝哿",
                            luo: "落罗络洛逻螺锣骆萝裸漯烙摞骡咯箩珞捋荦硌雒椤镙跞瘰泺脶猡倮蠃",
                            ke: "可科克客刻课颗渴壳柯棵呵坷恪苛咳磕珂稞瞌溘轲窠嗑疴蝌岢铪颏髁蚵缂氪骒钶锞",
                            qia: "卡恰洽掐髂袷咭葜",
                            gei: "给",
                            gen: "根跟亘艮哏茛",
                            hen: "很狠恨痕哏",
                            gou: "构购够句沟狗钩拘勾苟垢枸篝佝媾诟岣彀缑笱鞲觏遘",
                            kou: "口扣寇叩抠佝蔻芤眍筘",
                            gu: "股古顾故固鼓骨估谷贾姑孤雇辜菇沽咕呱锢钴箍汩梏痼崮轱鸪牯蛊诂毂鹘菰罟嘏臌觚瞽蛄酤牿鲴",
                            pai: "牌排派拍迫徘湃俳哌蒎",
                            gua: "括挂瓜刮寡卦呱褂剐胍诖鸹栝呙",
                            tou: "投头透偷愉骰亠",
                            guai: "怪拐乖",
                            kuai: "会快块筷脍蒯侩浍郐蒉狯哙",
                            guan: "关管观馆官贯冠惯灌罐莞纶棺斡矜倌鹳鳏盥掼涫",
                            wan: "万完晚湾玩碗顽挽弯蔓丸莞皖宛婉腕蜿惋烷琬畹豌剜纨绾脘菀芄箢",
                            ne: "呢哪呐讷疒",
                            gui: "规贵归轨桂柜圭鬼硅瑰跪龟匮闺诡癸鳜桧皈鲑刽晷傀眭妫炅庋簋刿宄匦",
                            jun: "军均俊君峻菌竣钧骏龟浚隽郡筠皲麇捃",
                            jiong: "窘炯迥炅冂扃",
                            jue: "决绝角觉掘崛诀獗抉爵嚼倔厥蕨攫珏矍蹶谲镢鳜噱桷噘撅橛孓觖劂爝",
                            gun: "滚棍辊衮磙鲧绲丨",
                            hun: "婚混魂浑昏棍珲荤馄诨溷阍",
                            guo: "国过果郭锅裹帼涡椁囗蝈虢聒埚掴猓崞蜾呙馘",
                            hei: "黑嘿嗨",
                            kan: "看刊勘堪坎砍侃嵌槛瞰阚龛戡凵莰",
                            heng: "衡横恒亨哼珩桁蘅",
                            mo: "万没么模末冒莫摩墨默磨摸漠脉膜魔沫陌抹寞蘑摹蓦馍茉嘿谟秣蟆貉嫫镆殁耱嬷麽瘼貊貘",
                            peng: "鹏朋彭膨蓬碰苹棚捧亨烹篷澎抨硼怦砰嘭蟛堋",
                            hou: "后候厚侯猴喉吼逅篌糇骺後鲎瘊堠",
                            hua: "化华划话花画滑哗豁骅桦猾铧砉",
                            huai: "怀坏淮徊槐踝",
                            huan: "还环换欢患缓唤焕幻痪桓寰涣宦垸洹浣豢奂郇圜獾鲩鬟萑逭漶锾缳擐",
                            xun: "讯训迅孙寻询循旬巡汛勋逊熏徇浚殉驯鲟薰荀浔洵峋埙巽郇醺恂荨窨蕈曛獯",
                            huang: "黄荒煌皇凰慌晃潢谎惶簧璜恍幌湟蝗磺隍徨遑肓篁鳇蟥癀",
                            nai: "能乃奶耐奈鼐萘氖柰佴艿",
                            luan: "乱卵滦峦鸾栾銮挛孪脔娈",
                            qie: "切且契窃茄砌锲怯伽惬妾趄挈郄箧慊",
                            jian: "建间件见坚检健监减简艰践兼鉴键渐柬剑尖肩舰荐箭浅剪俭碱茧奸歼拣捡煎贱溅槛涧堑笺谏饯锏缄睑謇蹇腱菅翦戬毽笕犍硷鞯牮枧湔鲣囝裥踺搛缣鹣蒹谫僭戋趼楗",
                            nan: "南难男楠喃囡赧腩囝蝻",
                            qian: "前千钱签潜迁欠纤牵浅遣谦乾铅歉黔谴嵌倩钳茜虔堑钎骞阡掮钤扦芊犍荨仟芡悭缱佥愆褰凵肷岍搴箝慊椠",
                            qiang: "强抢疆墙枪腔锵呛羌蔷襁羟跄樯戕嫱戗炝镪锖蜣",
                            xiang: "向项相想乡象响香降像享箱羊祥湘详橡巷翔襄厢镶飨饷缃骧芗庠鲞葙蟓",
                            jiao: "教交较校角觉叫脚缴胶轿郊焦骄浇椒礁佼蕉娇矫搅绞酵剿嚼饺窖跤蛟侥狡姣皎茭峤铰醮鲛湫徼鹪僬噍艽挢敫",
                            zhuo: "着著缴桌卓捉琢灼浊酌拙茁涿镯淖啄濯焯倬擢斫棹诼浞禚",
                            qiao: "桥乔侨巧悄敲俏壳雀瞧翘窍峭锹撬荞跷樵憔鞘橇峤诮谯愀鞒硗劁缲",
                            xiao: "小效销消校晓笑肖削孝萧俏潇硝宵啸嚣霄淆哮筱逍姣箫骁枭哓绡蛸崤枵魈",
                            si: "司四思斯食私死似丝饲寺肆撕泗伺嗣祀厮驷嘶锶俟巳蛳咝耜笥纟糸鸶缌澌姒汜厶兕",
                            kai: "开凯慨岂楷恺揩锴铠忾垲剀锎蒈",
                            jin: "进金今近仅紧尽津斤禁锦劲晋谨筋巾浸襟靳瑾烬缙钅矜觐堇馑荩噤廑妗槿赆衿卺",
                            qin: "亲勤侵秦钦琴禽芹沁寝擒覃噙矜嗪揿溱芩衾廑锓吣檎螓",
                            jing: "经京精境竞景警竟井惊径静劲敬净镜睛晶颈荆兢靖泾憬鲸茎腈菁胫阱旌粳靓痉箐儆迳婧肼刭弪獍",
                            ying: "应营影英景迎映硬盈赢颖婴鹰荧莹樱瑛蝇萦莺颍膺缨瀛楹罂荥萤鹦滢蓥郢茔嘤璎嬴瘿媵撄潆",
                            jiu: "就究九酒久救旧纠舅灸疚揪咎韭玖臼柩赳鸠鹫厩啾阄桕僦鬏",
                            zui: "最罪嘴醉咀蕞觜",
                            juan: "卷捐圈眷娟倦绢隽镌涓鹃鄄蠲狷锩桊",
                            suan: "算酸蒜狻",
                            yun: "员运云允孕蕴韵酝耘晕匀芸陨纭郧筠恽韫郓氲殒愠昀菀狁",
                            qun: "群裙逡麇",
                            ka: "卡喀咖咔咯佧胩",
                            kang: "康抗扛慷炕亢糠伉钪闶",
                            keng: "坑铿吭",
                            kao: "考靠烤拷铐栲尻犒",
                            ken: "肯垦恳啃龈裉",
                            yin: "因引银印音饮阴隐姻殷淫尹荫吟瘾寅茵圻垠鄞湮蚓氤胤龈窨喑铟洇狺夤廴吲霪茚堙",
                            kong: "空控孔恐倥崆箜",
                            ku: "苦库哭酷裤枯窟挎骷堀绔刳喾",
                            kua: "跨夸垮挎胯侉",
                            kui: "亏奎愧魁馈溃匮葵窥盔逵睽馗聩喟夔篑岿喹揆隗傀暌跬蒉愦悝蝰",
                            kuan: "款宽髋",
                            kuang: "况矿框狂旷眶匡筐邝圹哐贶夼诳诓纩",
                            que: "确却缺雀鹊阙瘸榷炔阕悫",
                            kun: "困昆坤捆琨锟鲲醌髡悃阃",
                            kuo: "扩括阔廓蛞",
                            la: "拉落垃腊啦辣蜡喇剌旯砬邋瘌",
                            lai: "来莱赖睐徕籁涞赉濑癞崃疠铼",
                            lan: "兰览蓝篮栏岚烂滥缆揽澜拦懒榄斓婪阑褴罱啉谰镧漤",
                            lin: "林临邻赁琳磷淋麟霖鳞凛拎遴蔺吝粼嶙躏廪檩啉辚膦瞵懔",
                            lang: "浪朗郎廊狼琅榔螂阆锒莨啷蒗稂",
                            liang: "量两粮良辆亮梁凉谅粱晾靓踉莨椋魉墚",
                            lao: "老劳落络牢捞涝烙姥佬崂唠酪潦痨醪铑铹栳耢",
                            mu: "目模木亩幕母牧莫穆姆墓慕牟牡募睦缪沐暮拇姥钼苜仫毪坶",
                            le: "了乐勒肋叻鳓嘞仂泐",
                            lei: "类累雷勒泪蕾垒磊擂镭肋羸耒儡嫘缧酹嘞诔檑",
                            sui: "随岁虽碎尿隧遂髓穗绥隋邃睢祟濉燧谇眭荽",
                            lie: "列烈劣裂猎冽咧趔洌鬣埒捩躐",
                            leng: "冷愣棱楞塄",
                            ling: "领令另零灵龄陵岭凌玲铃菱棱伶羚苓聆翎泠瓴囹绫呤棂蛉酃鲮柃",
                            lia: "俩",
                            liao: "了料疗辽廖聊寥缪僚燎缭撂撩嘹潦镣寮蓼獠钌尥鹩",
                            liu: "流刘六留柳瘤硫溜碌浏榴琉馏遛鎏骝绺镏旒熘鹨锍",
                            lun: "论轮伦仑纶沦抡囵",
                            lv: "率律旅绿虑履吕铝屡氯缕滤侣驴榈闾偻褛捋膂稆",
                            lou: "楼露漏陋娄搂篓喽镂偻瘘髅耧蝼嵝蒌",
                            mao: "贸毛矛冒貌茂茅帽猫髦锚懋袤牦卯铆耄峁瑁蟊茆蝥旄泖昴瞀",
                            long: "龙隆弄垄笼拢聋陇胧珑窿茏咙砻垅泷栊癃",
                            nong: "农浓弄脓侬哝",
                            shuang: "双爽霜孀泷",
                            shu: "术书数属树输束述署朱熟殊蔬舒疏鼠淑叔暑枢墅俞曙抒竖蜀薯梳戍恕孰沭赎庶漱塾倏澍纾姝菽黍腧秫毹殳疋摅",
                            shuai: "率衰帅摔甩蟀",
                            lve: "略掠锊",
                            ma: "么马吗摩麻码妈玛嘛骂抹蚂唛蟆犸杩",
                            me: "么麽",
                            mai: "买卖麦迈脉埋霾荬劢",
                            man: "满慢曼漫埋蔓瞒蛮鳗馒幔谩螨熳缦镘颟墁鞔",
                            mi: "米密秘迷弥蜜谜觅靡泌眯麋猕谧咪糜宓汨醚嘧弭脒冖幂祢縻蘼芈糸敉",
                            men: "们门闷瞒汶扪焖懑鞔钔",
                            mang: "忙盲茫芒氓莽蟒邙硭漭",
                            meng: "蒙盟梦猛孟萌氓朦锰檬勐懵蟒蜢虻黾蠓艨甍艋瞢礞",
                            miao: "苗秒妙描庙瞄缪渺淼藐缈邈鹋杪眇喵",
                            mou: "某谋牟缪眸哞鍪蛑侔厶",
                            miu: "缪谬",
                            mei: "美没每煤梅媒枚妹眉魅霉昧媚玫酶镁湄寐莓袂楣糜嵋镅浼猸鹛",
                            wen: "文问闻稳温纹吻蚊雯紊瘟汶韫刎璺玟阌",
                            mie: "灭蔑篾乜咩蠛",
                            ming: "明名命鸣铭冥茗溟酩瞑螟暝",
                            na: "内南那纳拿哪娜钠呐捺衲镎肭",
                            nei: "内那哪馁",
                            nuo: "难诺挪娜糯懦傩喏搦锘",
                            ruo: "若弱偌箬",
                            nang: "囊馕囔曩攮",
                            nao: "脑闹恼挠瑙淖孬垴铙桡呶硇猱蛲",
                            ni: "你尼呢泥疑拟逆倪妮腻匿霓溺旎昵坭铌鲵伲怩睨猊",
                            nen: "嫩恁",
                            neng: "能",
                            nin: "您恁",
                            niao: "鸟尿溺袅脲茑嬲",
                            nie: "摄聂捏涅镍孽捻蘖啮蹑嗫臬镊颞乜陧",
                            niang: "娘酿",
                            ning: "宁凝拧泞柠咛狞佞聍甯",
                            nu: "努怒奴弩驽帑孥胬",
                            nv: "女钕衄恧",
                            ru: "入如女乳儒辱汝茹褥孺濡蠕嚅缛溽铷洳薷襦颥蓐",
                            nuan: "暖",
                            nve: "虐疟",
                            re: "热若惹喏",
                            ou: "区欧偶殴呕禺藕讴鸥瓯沤耦怄",
                            pao: "跑炮泡抛刨袍咆疱庖狍匏脬",
                            pou: "剖掊裒",
                            pen: "喷盆湓",
                            pie: "瞥撇苤氕丿",
                            pin: "品贫聘频拼拚颦姘嫔榀牝",
                            se: "色塞瑟涩啬穑铯槭",
                            qing: "情青清请亲轻庆倾顷卿晴氢擎氰罄磬蜻箐鲭綮苘黥圊檠謦",
                            zan: "赞暂攒堑昝簪糌瓒錾趱拶",
                            shao: "少绍召烧稍邵哨韶捎勺梢鞘芍苕劭艄筲杓潲",
                            sao: "扫骚嫂梢缫搔瘙臊埽缲鳋",
                            sha: "沙厦杀纱砂啥莎刹杉傻煞鲨霎嗄痧裟挲铩唼歃",
                            xuan: "县选宣券旋悬轩喧玄绚渲璇炫萱癣漩眩暄煊铉楦泫谖痃碹揎镟儇",
                            ran: "然染燃冉苒髯蚺",
                            rang: "让壤攘嚷瓤穰禳",
                            rao: "绕扰饶娆桡荛",
                            reng: "仍扔",
                            ri: "日",
                            rou: "肉柔揉糅鞣蹂",
                            ruan: "软阮朊",
                            run: "润闰",
                            sa: "萨洒撒飒卅仨脎",
                            suo: "所些索缩锁莎梭琐嗦唆唢娑蓑羧挲桫嗍睃",
                            sai: "思赛塞腮噻鳃",
                            shui: "说水税谁睡氵",
                            sang: "桑丧嗓搡颡磉",
                            sen: "森",
                            seng: "僧",
                            shai: "筛晒",
                            shang: "上商尚伤赏汤裳墒晌垧觞殇熵绱",
                            xing: "行省星腥猩惺兴刑型形邢饧醒幸杏性姓陉荇荥擤悻硎",
                            shou: "收手受首售授守寿瘦兽狩绶艏扌",
                            shuo: "说数硕烁朔铄妁槊蒴搠",
                            su: "速素苏诉缩塑肃俗宿粟溯酥夙愫簌稣僳谡涑蔌嗉觫",
                            shua: "刷耍唰",
                            shuan: "栓拴涮闩",
                            shun: "顺瞬舜吮",
                            song: "送松宋讼颂耸诵嵩淞怂悚崧凇忪竦菘",
                            sou: "艘搜擞嗽嗖叟馊薮飕嗾溲锼螋瞍",
                            sun: "损孙笋荪榫隼狲飧",
                            teng: "腾疼藤滕誊",
                            tie: "铁贴帖餮萜",
                            tu: "土突图途徒涂吐屠兔秃凸荼钍菟堍酴",
                            wai: "外歪崴",
                            wang: "王望往网忘亡旺汪枉妄惘罔辋魍",
                            weng: "翁嗡瓮蓊蕹",
                            zhua: "抓挝爪",
                            yang: "样养央阳洋扬杨羊详氧仰秧痒漾疡泱殃恙鸯徉佯怏炀烊鞅蛘",
                            xiong: "雄兄熊胸凶匈汹芎",
                            yo: "哟唷",
                            yong: "用永拥勇涌泳庸俑踊佣咏雍甬镛臃邕蛹恿慵壅痈鳙墉饔喁",
                            za: "杂扎咱砸咋匝咂拶",
                            zai: "在再灾载栽仔宰哉崽甾",
                            zao: "造早遭枣噪灶燥糟凿躁藻皂澡蚤唣",
                            zei: "贼",
                            zen: "怎谮",
                            zeng: "增曾综赠憎锃甑罾缯",
                            zhei: "这",
                            zou: "走邹奏揍诹驺陬楱鄹鲰",
                            zhuai: "转拽",
                            zun: "尊遵鳟樽撙",
                            dia: "嗲",
                            nou: "耨"
                        };
                    },
                    "./src/components/InputMethod/assets/dicUtil.js" (__unused_rspack_module, exports, __webpack_require__) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.SimpleInputMethod = void 0;
                        var _dic = __webpack_require__("./src/components/InputMethod/assets/dic.js");
                        let SimpleInputMethod = exports.SimpleInputMethod = {
                            dict: {}
                        };
                        SimpleInputMethod.initDict = function() {
                            if (this.dict.py2hz) return;
                            this.dict.py2hz = _dic.dict;
                            this.dict.py2hz2 = {};
                            this.dict.py2hz2['i'] = 'i';
                            for(let key in this.dict.py2hz){
                                let ch = key[0];
                                if (!this.dict.py2hz2[ch]) this.dict.py2hz2[ch] = this.dict.py2hz[key];
                            }
                        };
                        SimpleInputMethod.getSingleHanzi = function(pinyin) {
                            if (!this.dict.py2hz) this.initDict();
                            return this.dict.py2hz2[pinyin] || this.dict.py2hz[pinyin] || '';
                        };
                        SimpleInputMethod.getHanzi = function(pinyin) {
                            let result = this.getSingleHanzi(pinyin);
                            if (result) return [
                                result.split(''),
                                pinyin
                            ];
                            let temp = '';
                            let start = Math.min(pinyin.length, 6);
                            for(let i = start; i >= 1; i--){
                                let str = pinyin.substr(0, i);
                                let rs = this.getSingleHanzi(str);
                                if (rs) return [
                                    rs.split(''),
                                    str
                                ];
                            }
                            return [
                                [],
                                ''
                            ];
                        };
                    },
                    "./src/common/scripts/framecache.js" (__unused_rspack_module, exports, __webpack_require__) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports["default"] = void 0;
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.file"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
                        function base64ToBytes(str) {
                            var s = str.replace(/[^A-Za-z0-9+/]/g, '');
                            var out = [];
                            var c1, c2, c3, c4;
                            var i = 0;
                            while(i < s.length){
                                c1 = B64.indexOf(s.charAt(i++));
                                c2 = B64.indexOf(s.charAt(i++));
                                c3 = B64.indexOf(s.charAt(i++));
                                c4 = B64.indexOf(s.charAt(i++));
                                if (c1 < 0 || c2 < 0) break;
                                out.push(c1 << 2 | c2 >> 4);
                                if (c3 >= 0 && c3 < 64) {
                                    out.push((15 & c2) << 4 | c3 >> 2);
                                    if (c4 >= 0 && c4 < 64) out.push((3 & c3) << 6 | c4);
                                }
                            }
                            return new Uint8Array(out);
                        }
                        function pad5(n) {
                            var s = String(n);
                            while(s.length < 5)s = '0' + s;
                            return s;
                        }
                        var _default = exports["default"] = {
                            prefetch: function(options) {
                                var sessionId = options.sessionId;
                                var total = options.total;
                                var dir = 'internal://files/wristbili/' + sessionId + '/';
                                var batchSize = 40;
                                var start = 0;
                                var list = [];
                                var finished = false;
                                function finish(ok, reason) {
                                    if (finished) return;
                                    finished = true;
                                    if (ok) {
                                        if (options.success) options.success(list);
                                    } else if (options.fail) options.fail(reason || '缓存失败');
                                }
                                function writeFrames(frames, baseIndex, callback) {
                                    var i = 0;
                                    function step() {
                                        if (i >= frames.length) return void callback(true);
                                        var dataUri = frames[i];
                                        var comma = dataUri.indexOf(',');
                                        var bytes = base64ToBytes(comma >= 0 ? dataUri.substring(comma + 1) : dataUri);
                                        var uri = dir + 'f_' + pad5(baseIndex + i) + '.jpg';
                                        var idx = baseIndex + i;
                                        _system.default.writeArrayBuffer({
                                            uri: uri,
                                            buffer: bytes,
                                            success: function() {
                                                list[idx] = uri;
                                                i += 1;
                                                step();
                                            },
                                            fail: function() {
                                                callback(false);
                                            }
                                        });
                                    }
                                    step();
                                }
                                function toBytes(data) {
                                    if (data instanceof Uint8Array) return data;
                                    if (data && void 0 !== data.length) return new Uint8Array(data);
                                    return new Uint8Array(0);
                                }
                                function saveFrame(index, bytes, callback) {
                                    var uri = dir + 'f_' + pad5(index) + '.jpg';
                                    _system.default.writeArrayBuffer({
                                        uri: uri,
                                        buffer: bytes,
                                        success: function() {
                                            list[index] = uri;
                                            callback(true);
                                        },
                                        fail: function() {
                                            callback(false);
                                        }
                                    });
                                }
                                function singleNext() {
                                    var base = start;
                                    var concurrency = 6;
                                    var nextIndex = base;
                                    var inFlight = 0;
                                    var completed = 0;
                                    var stopped = false;
                                    function pump() {
                                        if (finished || stopped) return;
                                        while(inFlight < concurrency && nextIndex < total){
                                            var idx = nextIndex;
                                            nextIndex += 1;
                                            inFlight += 1;
                                            requestOne(idx);
                                        }
                                        if (base + completed >= total) finish(true);
                                    }
                                    function requestOne(index) {
                                        var url = options.serverUrl(options.addr, '/api/frame/' + sessionId + '/' + (index + 1), '');
                                        _fetchbridge.default.fetch({
                                            url: url,
                                            responseType: 'bytes',
                                            timeout: 20000,
                                            success: function(res) {
                                                saveFrame(index, toBytes(res.data), function(ok) {
                                                    inFlight -= 1;
                                                    if (!ok) {
                                                        stopped = true;
                                                        finish(false, '写入本地文件失败');
                                                        return;
                                                    }
                                                    completed += 1;
                                                    if (options.progress) options.progress(base + completed, total);
                                                    pump();
                                                });
                                            },
                                            fail: function() {
                                                stopped = true;
                                                finish(false, '下载帧失败');
                                            }
                                        });
                                    }
                                    pump();
                                }
                                function next() {
                                    if (finished) return;
                                    if (start >= total) return void finish(true);
                                    var url = options.serverUrl(options.addr, '/api/frames/' + sessionId + '/batch', 'start=' + start + '&count=' + batchSize);
                                    _fetchbridge.default.fetch({
                                        url: url,
                                        responseType: 'json',
                                        timeout: 30000,
                                        success: function(res) {
                                            var data = res.data;
                                            if ('string' == typeof data) {
                                                try {
                                                    data = JSON.parse(data);
                                                } catch (e) {
                                                    data = null;
                                                }
                                            }
                                            if (!data || !data.frames || 0 === data.frames.length) return void singleNext();
                                            writeFrames(data.frames, start, function(ok) {
                                                if (!ok) return void finish(false, '写入本地文件失败');
                                                start += data.frames.length;
                                                if (options.progress) options.progress(start, total);
                                                next();
                                            });
                                        },
                                        fail: function() {
                                            singleNext();
                                        }
                                    });
                                }
                                _system.default.rmdir({
                                    uri: dir,
                                    recursive: true,
                                    complete: function() {
                                        _system.default.mkdir({
                                            uri: dir,
                                            recursive: true,
                                            complete: function() {
                                                next();
                                            }
                                        });
                                    }
                                });
                            }
                        };
                    },
                    "./src/common/scripts/segmentserver.js" (__unused_rspack_module, exports, __webpack_require__) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports["default"] = void 0;
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var LINES = [
                            'https://a109fb79c16339b34.app.workbuddy.host'
                        ];
                        var SHARE_CODE = 'AFHGAC4UCA';
                        function isSegmentServer(addr) {
                            return LINES.indexOf(addr) >= 0;
                        }
                        function parseJSON(value) {
                            if ('object' == typeof value) return value;
                            try {
                                return JSON.parse(value);
                            } catch (e) {
                                return null;
                            }
                        }
                        function errorText(err) {
                            var text = '';
                            if ('string' == typeof err) text = err;
                            else if (err) text = err.message || err.error || err.code || '';
                            return String(text || '网络错误').substring(0, 120);
                        }
                        function serverFetch(options, isStopped) {
                            var originalFail = options.fail;
                            options.transport = 'direct';
                            options.fail = function(err) {
                                if ((!isStopped || !isStopped()) && _fetchbridge.default.isReady()) {
                                    options.transport = 'bridge';
                                    options.fail = originalFail;
                                    _fetchbridge.default.fetch(options);
                                    return;
                                }
                                if (originalFail) originalFail(err);
                            };
                            _fetchbridge.default.fetch(options);
                        }
                        function start(options) {
                            var addr = options.addr;
                            var bvid = options.bvid;
                            var stopped = false;
                            var timer = null;
                            var prepareRetries = 0;
                            var pollRetries = 0;
                            var pollCount = 0;
                            var finished = false;
                            function later(fn, delay) {
                                if (!stopped) timer = setTimeout(fn, delay);
                            }
                            function fail(err) {
                                if (stopped || finished) return;
                                finished = true;
                                if (options.fail) options.fail(errorText(err));
                            }
                            function request(path, success, failure) {
                                if (stopped) return;
                                serverFetch({
                                    url: addr + path + '&sharecode=' + SHARE_CODE,
                                    method: 'GET',
                                    responseType: 'text',
                                    timeout: 20000,
                                    header: {
                                        Accept: 'application/json'
                                    },
                                    success: function(res) {
                                        if (!stopped) success(parseJSON(res.data));
                                    },
                                    fail: function(err) {
                                        if (!stopped) failure(err);
                                    }
                                }, function() {
                                    return stopped;
                                });
                            }
                            function prepare() {
                                if (stopped) return;
                                if (options.status) options.status(prepareRetries ? '连接失败，正在重试...' : '正在连接自己的服务器...');
                                var query = '/prepare?vid=' + encodeURIComponent(bvid) + '&cid=' + encodeURIComponent(options.cid || '') + '&url=' + encodeURIComponent(options.videoUrl || '');
                                request(query, function(data) {
                                    if (data && 0 === data.code) {
                                        pollCount = 0;
                                        pollRetries = 0;
                                        poll();
                                    } else if (prepareRetries < 2) {
                                        prepareRetries++;
                                        later(prepare, 1200);
                                    } else fail(data || '准备视频失败');
                                }, function(err) {
                                    if (prepareRetries < 2) {
                                        prepareRetries++;
                                        later(prepare, 1500);
                                    } else fail(err);
                                });
                            }
                            function poll() {
                                if (stopped || finished) return;
                                pollCount++;
                                if (pollCount > 300) return void fail('服务器准备超时');
                                request('/status?vid=' + encodeURIComponent(bvid), function(data) {
                                    if (!data || 0 !== data.code) {
                                        if (pollRetries < 5) {
                                            pollRetries++;
                                            later(poll, 1500);
                                        } else fail('状态读取失败');
                                        return;
                                    }
                                    pollRetries = 0;
                                    if (data.ready && data.total > 0 && data.done >= data.total && !data.failed && !data.error) {
                                        var total = data.total;
                                        var fps = data.fps || 4;
                                        var list = [];
                                        for(var i = 0; i < total; i++)list.push(addr + '/frame?vid=' + encodeURIComponent(bvid) + '&i=' + i + '&sharecode=' + SHARE_CODE);
                                        finished = true;
                                        if (options.success) options.success({
                                            addr: addr,
                                            frameList: list,
                                            total: total,
                                            fps: fps
                                        });
                                        return;
                                    }
                                    if (data.ready && (data.error || data.failed || 0 === data.total)) return void fail(data.error || '视频转码失败');
                                    var _dn = data.done || 0, _dt = data.total || 0;
                                    if (_dt > 0 && _dn > _dt) _dn = _dt;
                                    if (options.status) if ((data.done || 0) > 0) options.status('服务器解码 ' + _dn + '/' + _dt);
                                    else options.status('服务器正在下载视频，请稍候...');
                                    later(poll, 1000);
                                }, function(err) {
                                    if (pollRetries < 5) {
                                        pollRetries++;
                                        later(poll, 1500);
                                    } else fail(err);
                                });
                            }
                            prepare();
                            return function() {
                                stopped = true;
                                if (timer) clearTimeout(timer);
                                timer = null;
                            };
                        }
                        var _default = exports["default"] = {
                            defaultAddr: LINES[0],
                            isSegmentServer: isSegmentServer,
                            nextAddr: function(addr) {
                                var idx = LINES.indexOf(addr);
                                return idx >= 0 && idx < LINES.length - 1 ? LINES[idx + 1] : '';
                            },
                            start: start
                        };
                    },
                    "./src/common/scripts/cachestore.js" (__unused_rspack_module, exports) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports["default"] = void 0;
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        /**
                         * 轻量 TTL 缓存（内存 + @system.storage 分片持久化）
                         *
                         * 设计要点：
                         * - 内存命中时同步回调，页面内重复读取不会反复 JSON.parse。
                         * - @system.storage 单值长度有限（Vela 设备上通常不超过 1KB），较大的缓存值
                         *   按 240 字符分片写入 bc1_<hash>_0..n，元信息放 bc1_<hash>；读取时合并。
                         * - 任何 storage 调用失败/异常/超时都只当作缓存未命中，绝不向页面抛异常，
                         *   也不让缓存写入阻塞页面主流程。
                         * - 调用方通过 key + ttlMs 控制缓存范围与过期时间。
                         */
                        
                        var PREFIX = 'bc1_'
                        var INDEX_KEY = PREFIX + 'index'
                        var CHUNK_SIZE = 240
                        var READ_TIMEOUT = 1500
                        var mem = {}
                        var indexBusy = false
                        var indexQueue = []
                        
                        function nowMs() {
                          return new Date().getTime()
                        }
                        
                        function hashKey(str) {
                          var h = 5381
                          var i = 0
                          for (i = 0; i < str.length; i++) {
                            h = ((h << 5) + h + str.charCodeAt(i)) & 0xffffffff
                          }
                          return (h >>> 0).toString(16)
                        }
                        
                        function storageKey(key) {
                          return PREFIX + hashKey(key)
                        }
                        
                        function chunkKey(baseKey, index) {
                          return baseKey + '_' + index
                        }
                        
                        function safeSet(key, value, callback) {
                          var called = false
                          function finish(ok) {
                            if (called) return
                            called = true
                            if (callback) callback(ok)
                          }
                          try {
                            _system.default.set({
                              key: key,
                              value: value,
                              success: function() { finish(true) },
                              fail: function() { finish(false) }
                            })
                          } catch (e) {
                            finish(false)
                          }
                        }
                        
                        function safeGet(key, callback) {
                          var called = false
                          function finish(value) {
                            if (called) return
                            called = true
                            callback(value)
                          }
                          try {
                            _system.default.get({
                              key: key,
                              success: function(raw) {
                                finish(raw === undefined ? null : raw)
                              },
                              fail: function() { finish(null) }
                            })
                          } catch (e) {
                            finish(null)
                          }
                        }
                        
                        function safeDelete(key, callback) {
                          var called = false
                          function finish() {
                            if (called) return
                            called = true
                            if (callback) callback()
                          }
                          try {
                            _system.default.delete({
                              key: key,
                              success: finish,
                              fail: finish
                            })
                          } catch (e) {
                            finish()
                          }
                        }
                        
                        function splitChunks(payload) {
                          var chunks = []
                          var start = 0
                          while (start < payload.length) {
                            var end = start + CHUNK_SIZE
                            if (end > payload.length) end = payload.length
                            // 避免把 UTF-16 代理对切成两半
                            if (end < payload.length) {
                              var code = payload.charCodeAt(end - 1)
                              if (code >= 0xD800 && code <= 0xDBFF) {
                                end = end - 1
                              }
                            }
                            if (end <= start) end = start + 1
                            chunks.push(payload.substring(start, end))
                            start = end
                          }
                          if (chunks.length === 0) chunks.push('')
                          return chunks
                        }
                        
                        function writeRaw(baseKey, payload, expires, callback) {
                          if (typeof payload !== 'string') {
                            if (callback) callback(false)
                            return
                          }
                          var chunks = splitChunks(payload)
                          var remaining = chunks.length
                          var failed = false
                          var i = 0
                          function onChunkDone(ok) {
                            if (!ok) failed = true
                            remaining--
                            if (remaining > 0) return
                            if (failed) {
                              safeDelete(baseKey)
                              if (callback) callback(false)
                              return
                            }
                            safeSet(baseKey, JSON.stringify({ n: chunks.length, e: expires || 0 }), callback)
                          }
                          for (i = 0; i < chunks.length; i++) {
                            safeSet(chunkKey(baseKey, i), chunks[i], onChunkDone)
                          }
                        }
                        
                        function deleteStored(baseKey) {
                          safeGet(baseKey, function(metaRaw) {
                            var n = 0
                            var parsed = null
                            if (metaRaw) {
                              try {
                                parsed = JSON.parse(metaRaw)
                              } catch (e) {
                                parsed = null
                              }
                            }
                            if (parsed && parsed.n > 0) {
                              n = parsed.n
                            }
                            safeDelete(baseKey)
                            var i = 0
                            for (i = 0; i < n; i++) {
                              safeDelete(chunkKey(baseKey, i))
                            }
                          })
                        }
                        
                        function readRaw(baseKey, callback) {
                          safeGet(baseKey, function(metaRaw) {
                            if (!metaRaw) {
                              callback(null, 0)
                              return
                            }
                            var meta = null
                            try {
                              meta = JSON.parse(metaRaw)
                            } catch (e) {
                              meta = null
                            }
                            if (!meta || typeof meta.n !== 'number' || meta.n < 0) {
                              callback(null, 0)
                              return
                            }
                            if (meta.e && meta.e <= nowMs()) {
                              deleteStored(baseKey)
                              callback(null, 0)
                              return
                            }
                            var count = meta.n
                            if (count === 0) {
                              callback('', meta.e)
                              return
                            }
                            var parts = new Array(count)
                            var remaining = count
                            var failed = false
                            var i = 0
                            function onChunkRead(idx, value) {
                              if (value === null || value === undefined) {
                                failed = true
                              } else {
                                parts[idx] = value
                              }
                              remaining--
                              if (remaining > 0) return
                              if (failed) {
                                callback(null, 0)
                                return
                              }
                              callback(parts.join(''), meta.e)
                            }
                            for (i = 0; i < count; i++) {
                              ;(function(idx) {
                                safeGet(chunkKey(baseKey, idx), function(value) {
                                  onChunkRead(idx, value)
                                })
                              })(i)
                            }
                          })
                        }
                        
                        function updateIndexNow(sk, add, callback) {
                          readRaw(INDEX_KEY, function(raw) {
                            var arr = []
                            if (raw) {
                              try {
                                arr = JSON.parse(raw)
                              } catch (e) {
                                arr = []
                              }
                            }
                            if (!Array.isArray(arr)) arr = []
                            var idx = arr.indexOf(sk)
                            if (add) {
                              if (idx < 0) arr.push(sk)
                            } else if (idx >= 0) {
                              arr.splice(idx, 1)
                            }
                            writeRaw(INDEX_KEY, JSON.stringify(arr), 0, callback)
                          })
                        }
                        
                        function updateIndex(sk, add) {
                          indexQueue.push({ sk: sk, add: add })
                          if (indexBusy) return
                          indexBusy = true
                          function next() {
                            var task = indexQueue.shift()
                            if (!task) {
                              indexBusy = false
                              return
                            }
                            updateIndexNow(task.sk, task.add, function() {
                              next()
                            })
                          }
                          next()
                        }
                        
                        var _default = exports["default"] = {
                          /**
                           * 读取缓存。命中内存同步回调；否则读取 storage。
                           * callback(value) 未命中/已过期时 value 为 null。永远不会同步抛异常。
                           */
                          get: function(key, callback) {
                            var cb = callback || function() {}
                            var sk = storageKey(key)
                            var entry = mem[key]
                            if (entry) {
                              if (entry.expires > nowMs()) {
                                cb(entry.value)
                                return
                              }
                              delete mem[key]
                            }
                            var done = false
                            var timer = setTimeout(function() {
                              if (done) return
                              done = true
                              cb(null)
                            }, READ_TIMEOUT)
                            function finish(value) {
                              if (done) return
                              done = true
                              clearTimeout(timer)
                              cb(value)
                            }
                            try {
                              readRaw(sk, function(raw, expires) {
                                if (raw === null || raw === undefined) {
                                  finish(null)
                                  return
                                }
                                var parsed = null
                                var okParse = true
                                try {
                                  parsed = JSON.parse(raw)
                                } catch (e) {
                                  okParse = false
                                }
                                if (!okParse) {
                                  finish(null)
                                  return
                                }
                                var memExpires = expires || (nowMs() + 60 * 1000)
                                mem[key] = { value: parsed, expires: memExpires }
                                finish(parsed)
                              })
                            } catch (e) {
                              finish(null)
                            }
                          },
                        
                          /**
                           * 只查内存（不触发 storage 读取），用于同步旁路场景。
                           */
                          peek: function(key) {
                            var entry = mem[key]
                            if (entry && entry.expires > nowMs()) {
                              return entry.value
                            }
                            return null
                          },
                        
                          /**
                           * 写入缓存，ttlMs 为过期毫秒数。缓存失败不会影响调用方。
                           */
                          set: function(key, value, ttlMs) {
                            var ttl = ttlMs || 0
                            var expires = nowMs() + ttl
                            var payload = ''
                            try {
                              payload = JSON.stringify(value)
                            } catch (e) {
                              return
                            }
                            if (payload === undefined) {
                              return
                            }
                            mem[key] = { value: value, expires: expires }
                            var sk = storageKey(key)
                            try {
                              updateIndex(sk, true)
                            } catch (e) {}
                            try {
                              writeRaw(sk, payload, expires)
                            } catch (e) {}
                          },
                        
                          /**
                           * 删除单个缓存。
                           */
                          remove: function(key) {
                            var sk = storageKey(key)
                            delete mem[key]
                            try {
                              updateIndex(sk, false)
                            } catch (e) {}
                            try {
                              deleteStored(sk)
                            } catch (e) {}
                          },
                        
                          /**
                           * 仅清空内存缓存（用于调试/页面切换场景）。
                           */
                          clearMemory: function() {
                            mem = {}
                          },
                        
                          /**
                           * 清空所有持久化缓存（供设置页“清除缓存”调用）。
                           */
                          clearAll: function(callback) {
                            mem = {}
                            var done = callback || function() {}
                            readRaw(INDEX_KEY, function(raw) {
                              var arr = []
                              if (raw) {
                                try {
                                  arr = JSON.parse(raw)
                                } catch (e) {
                                  arr = []
                                }
                              }
                              if (!Array.isArray(arr) || arr.length === 0) {
                                safeDelete(INDEX_KEY)
                                done()
                                return
                              }
                              var i = 0
                              for (i = 0; i < arr.length; i++) {
                                deleteStored(arr[i])
                              }
                              deleteStored(INDEX_KEY)
                              done()
                            })
                          }
                        };
                    },
                    "./src/common/scripts/playerbase.js" (__unused_rspack_module, exports, __webpack_require__) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports["default"] = void 0;
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        var _system3 = _interopRequireDefault($app_require$1("@app-module/system.brightness"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var SLOT_COUNT = 8;
                        var _default = exports["default"] = {
                            onReady () {
                                this.pageReady = true;
                                this.tryStartPlayback();
                            },
                            applyKeepScreenOn () {
                                _system2.default.get({
                                    key: 'bili_keep_screen_on',
                                    success: function(data) {
                                        _system3.default.setKeepScreenOn({
                                            keepScreenOn: 'true' === data,
                                            success: function() {},
                                            fail: function() {}
                                        });
                                    },
                                    fail: function() {}
                                });
                            },
                            cleanImageUrl (url) {
                                if (!url) return '';
                                if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) url = 'https:' + url;
                                if (url.indexOf('@') > 0) url = url.split('@')[0];
                                return url;
                            },
                            normalizeServerBase (addr) {
                                var a = (addr || '').trim();
                                if (0 !== a.indexOf('http://') && 0 !== a.indexOf('https://')) a = 'https://' + a;
                                var qi = a.indexOf('?');
                                if (qi >= 0) a = a.substring(0, qi);
                                if ('/' === a.charAt(a.length - 1)) a = a.substring(0, a.length - 1);
                                return a;
                            },
                            serverKey (addr) {
                                var a = (addr || '').trim();
                                var qi = a.indexOf('?');
                                return qi >= 0 ? a.substring(qi + 1) : '';
                            },
                            serverUrl (addr, path, query) {
                                var base = this.normalizeServerBase(addr);
                                var key = this.serverKey(addr);
                                var qs = (key ? key : '') + (query ? (key ? '&' : '') + query : '');
                                return base + path + (qs ? '?' + qs : '');
                            },
                            applyServerFps (fps, fallback) {
                                var f = parseInt(fps, 10);
                                if (!f || f < 1) f = fallback || 15;
                                if (f > 30) f = 30;
                                this.serverFps = f;
                                var delay = Math.max(16, Math.round(1000 / f));
                                this.baseFrameDelay = delay;
                                this.frameDelay = delay;
                                this.pendingSince = 0;
                                this.stableStreak = 0;
                            },
                            noteSlowFrame () {
                                this.stableStreak = 0;
                                var base = this.baseFrameDelay || this.frameDelay || 33;
                                var cur = this.frameDelay || base;
                                var max = Math.max(base * 4, 1000);
                                if (cur < max) {
                                    var next = Math.round(cur * 1.15);
                                    if (next <= cur) next = cur + 1;
                                    if (next > max) next = max;
                                    this.frameDelay = next;
                                }
                            },
                            noteSmoothFrame () {
                                this.stableStreak = (this.stableStreak || 0) + 1;
                                if (this.stableStreak < 25) return;
                                this.stableStreak = 0;
                                var base = this.baseFrameDelay || this.frameDelay || 33;
                                if (this.frameDelay > base) {
                                    var next = Math.round(this.frameDelay * 0.92);
                                    if (next < base) next = base;
                                    this.frameDelay = next;
                                }
                            },
                            serverFetch (options, useBridge) {
                                var originalFail = options.fail;
                                options.transport = useBridge ? 'bridge' : 'direct';
                                options.fail = function(err) {
                                    if (!useBridge && 'ready' === _fetchbridge.default.getStatus()) {
                                        options.transport = 'bridge';
                                        options.fail = originalFail;
                                        _fetchbridge.default.fetch(options);
                                        return;
                                    }
                                    if (originalFail) originalFail(err);
                                };
                                _fetchbridge.default.fetch(options);
                            },
                            initSlots () {
                                if (!this._slots) {
                                    this._slots = [];
                                    var i;
                                    for(i = 0; i < SLOT_COUNT; i++)this._slots.push({
                                        url: '',
                                        frameIdx: -1,
                                        loaded: false,
                                        failed: false
                                    });
                                }
                            },
                            resetBuffers (url) {
                                this.initSlots();
                                var pic = url || '/common/images/icon.png';
                                var i;
                                this._slots[0] = {
                                    url: pic,
                                    frameIdx: 0,
                                    loaded: true,
                                    failed: false
                                };
                                for(i = 1; i < SLOT_COUNT; i++)this._slots[i] = {
                                    url: '/common/images/icon.png',
                                    frameIdx: -1,
                                    loaded: true,
                                    failed: false
                                };
                                this.frame0 = pic;
                                for(i = 1; i < SLOT_COUNT; i++)this.setSlotUrl(i, '/common/images/icon.png');
                                this.showSlot(0);
                                this._skip = [];
                                this.swapWaiting = false;
                            },
                            showSlot (slot) {
                                this.frontSlot = slot;
                                this.opacity0 = 0 === slot ? 1 : 0;
                                this.opacity1 = 1 === slot ? 1 : 0;
                                this.opacity2 = 2 === slot ? 1 : 0;
                                this.opacity3 = 3 === slot ? 1 : 0;
                                this.opacity4 = 4 === slot ? 1 : 0;
                                this.opacity5 = 5 === slot ? 1 : 0;
                                this.opacity6 = 6 === slot ? 1 : 0;
                                this.opacity7 = 7 === slot ? 1 : 0;
                            },
                            setSlotUrl (slot, url) {
                                if (0 === slot) this.frame0 = url;
                                else if (1 === slot) this.frame1 = url;
                                else if (2 === slot) this.frame2 = url;
                                else if (3 === slot) this.frame3 = url;
                                else if (4 === slot) this.frame4 = url;
                                else if (5 === slot) this.frame5 = url;
                                else if (6 === slot) this.frame6 = url;
                                else this.frame7 = url;
                            },
                            clearFrameTimer () {
                                if (this.frameTimer) {
                                    clearTimeout(this.frameTimer);
                                    this.frameTimer = null;
                                }
                            },
                            clearStallTimer () {
                                if (this.stallTimer) {
                                    clearTimeout(this.stallTimer);
                                    this.stallTimer = null;
                                }
                            },
                            normalizeIdx (index) {
                                var len = this.frameList.length;
                                if (0 === len) return 0;
                                var idx = index % len;
                                if (idx < 0) idx += len;
                                return idx;
                            },
                            nextFrameIndex () {
                                return this.normalizeIdx(this.frameIndex + 1);
                            },
                            slotUrl (slot) {
                                if (0 === slot) return this.frame0;
                                if (1 === slot) return this.frame1;
                                if (2 === slot) return this.frame2;
                                if (3 === slot) return this.frame3;
                                if (4 === slot) return this.frame4;
                                if (5 === slot) return this.frame5;
                                if (6 === slot) return this.frame6;
                                return this.frame7;
                            },
                            isFrameSkipped (idx) {
                                return !!(this._skip && this._skip.indexOf(idx) >= 0);
                            },
                            skipFrame (idx) {
                                if (!this._skip) this._skip = [];
                                if (this._skip.indexOf(idx) < 0) this._skip.push(idx);
                            },
                            assignSlot (slot, frameIdx) {
                                var len = this.frameList.length;
                                if (0 === len || slot === this.frontSlot) return;
                                var idx = this.normalizeIdx(frameIdx);
                                if (this.isFrameSkipped(idx)) {
                                    this._slots[slot] = {
                                        url: '',
                                        frameIdx: -1,
                                        loaded: false,
                                        failed: false
                                    };
                                    return;
                                }
                                var url = this.frameList[idx];
                                var s = this._slots[slot];
                                if (s && s.frameIdx === idx && this.slotUrl(slot) === url && !s.failed) return;
                                this._slots[slot] = {
                                    url: url,
                                    frameIdx: idx,
                                    loaded: false,
                                    failed: false
                                };
                                if (this.slotUrl(slot) === url) {
                                    if (!s || !s.failed) this._slots[slot].loaded = true;
                                    return;
                                }
                                this.setSlotUrl(slot, url);
                                if (0 !== url.indexOf('http://') && 0 !== url.indexOf('https://')) this._slots[slot].loaded = true;
                            },
                            readySlotFor (idx) {
                                var i;
                                for(i = 0; i < SLOT_COUNT; i++)if (i !== this.frontSlot) {
                                    var s = this._slots[i];
                                    if (s.frameIdx === idx && s.loaded && this.slotUrl(i) === this.frameList[idx]) return i;
                                }
                                return -1;
                            },
                            readySlotAhead () {
                                var len = this.frameList.length;
                                if (0 === len) return -1;
                                var best = -1;
                                var bestK = 9999;
                                var i;
                                for(i = 0; i < SLOT_COUNT; i++)if (i !== this.frontSlot) {
                                    var s = this._slots[i];
                                    if (s.loaded && !(s.frameIdx < 0)) {
                                        var k = ((s.frameIdx - this.frameIndex) % len + len) % len;
                                        if (k >= 1 && k <= Math.min(SLOT_COUNT - 1, len - 1) && k < bestK) {
                                            bestK = k;
                                            best = i;
                                        }
                                    }
                                }
                                return best;
                            },
                            reconcilePrefetch () {
                                this.initSlots();
                                var len = this.frameList.length;
                                if (0 === len) return;
                                var needed = [];
                                var k;
                                for(k = 1; k < SLOT_COUNT; k++){
                                    var idx = this.normalizeIdx(this.frameIndex + k);
                                    if (!this.isFrameSkipped(idx)) {
                                        if (needed.indexOf(idx) < 0) needed.push(idx);
                                    }
                                }
                                var i, n;
                                for(n = 0; n < needed.length; n++)if (!(this.slotForIdx(needed[n]) >= 0)) {
                                    var free = -1;
                                    for(i = 0; i < SLOT_COUNT; i++)if (i !== this.frontSlot) {
                                        var fi = this._slots[i].frameIdx;
                                        if (needed.indexOf(fi) < 0) {
                                            free = i;
                                            break;
                                        }
                                    }
                                    if (free < 0) break;
                                    this.assignSlot(free, needed[n]);
                                }
                            },
                            slotForIdx (idx) {
                                var i;
                                for(i = 0; i < SLOT_COUNT; i++)if (i !== this.frontSlot) {
                                    if (this._slots[i].frameIdx === idx) return i;
                                }
                                return -1;
                            },
                            onFrame0Complete () {
                                this.onSlotComplete(0);
                            },
                            onFrame1Complete () {
                                this.onSlotComplete(1);
                            },
                            onFrame2Complete () {
                                this.onSlotComplete(2);
                            },
                            onFrame3Complete () {
                                this.onSlotComplete(3);
                            },
                            onFrame4Complete () {
                                this.onSlotComplete(4);
                            },
                            onFrame0Error () {
                                this.onSlotError(0);
                            },
                            onFrame1Error () {
                                this.onSlotError(1);
                            },
                            onFrame2Error () {
                                this.onSlotError(2);
                            },
                            onFrame3Error () {
                                this.onSlotError(3);
                            },
                            onFrame4Error () {
                                this.onSlotError(4);
                            },
                            onFrame5Complete () {
                                this.onSlotComplete(5);
                            },
                            onFrame6Complete () {
                                this.onSlotComplete(6);
                            },
                            onFrame7Complete () {
                                this.onSlotComplete(7);
                            },
                            onFrame5Error () {
                                this.onSlotError(5);
                            },
                            onFrame6Error () {
                                this.onSlotError(6);
                            },
                            onFrame7Error () {
                                this.onSlotError(7);
                            },
                            onSlotComplete (slot) {
                                var s = this._slots[slot];
                                if (!s) return;
                                if (this.slotUrl(slot) !== s.url) return;
                                s.loaded = true;
                                this.frameErrorCount = 0;
                                if (slot === this.frontSlot) return;
                                if (this.swapWaiting && s.frameIdx === this.nextFrameIndex()) this.swapToSlot(slot);
                            },
                            onSlotError (slot) {
                                var s = this._slots[slot];
                                if (!s || slot === this.frontSlot) return;
                                if (this.slotUrl(slot) !== s.url) return;
                                this.frameErrorCount = this.frameErrorCount + 1;
                                var badIdx = s.frameIdx;
                                if (badIdx >= 0) this.skipFrame(badIdx);
                                s.frameIdx = -1;
                                s.loaded = false;
                                if (this.frameErrorCount > 8 || this.frameList.length < 2) return;
                                if (badIdx === this.nextFrameIndex()) {
                                    var ahead = this.readySlotAhead();
                                    if (ahead >= 0) return void this.swapToSlot(ahead);
                                    this.swapWaiting = true;
                                    this.reconcilePrefetch();
                                    this.startStallWatch();
                                } else this.reconcilePrefetch();
                            },
                            scheduleNextFrame (delay) {
                                var self = this;
                                this.clearFrameTimer();
                                if (this.isPaused || this.frameList.length < 2) return;
                                var token = this.playToken;
                                this.frameTimer = setTimeout(function() {
                                    self.frameTimer = null;
                                    if (token !== self.playToken) return;
                                    self.onFrameTick();
                                }, Math.max(16, delay));
                            },
                            onFrameTick () {
                                if (this.isPaused || this.frameList.length < 2) return;
                                if (this.isFrameSkipped(this.nextFrameIndex())) {
                                    var skipAhead = this.readySlotAhead();
                                    if (skipAhead >= 0) return void this.swapToSlot(skipAhead);
                                }
                                var slot = this.readySlotFor(this.nextFrameIndex());
                                if (slot >= 0) return void this.swapToSlot(slot);
                                if (!this.pendingSince) this.pendingSince = Date.now();
                                this.swapWaiting = true;
                                this.reconcilePrefetch();
                                this.startStallWatch();
                            },
                            framesQuery (cookie) {
                                var q = 'bvid=' + encodeURIComponent(this.bvid || '') + '&cid=' + encodeURIComponent(this.cid || '');
                                if (this.videoUrl) q += '&url=' + encodeURIComponent(this.videoUrl);
                                else if (cookie) q += '&cookie=' + encodeURIComponent(cookie);
                                return q;
                            },
                            getCookieValue (cookie, key) {
                                var parts = cookie.split(';');
                                var i = 0;
                                for(i = 0; i < parts.length; i++){
                                    var p = parts[i].trim();
                                    if (0 === p.indexOf(key + '=')) return p.substring(key.length + 1);
                                }
                                return '';
                            },
                            getAuth (callback) {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_cookie',
                                    success: function(cookie) {
                                        if (!cookie || cookie.length < 10) return void callback('', '');
                                        callback(cookie, self.getCookieValue(cookie, 'bili_jct'));
                                    },
                                    fail: function() {
                                        callback('', '');
                                    }
                                });
                            },
                            ensureAid (callback) {
                                var self = this;
                                if (this.aid) return void callback(true);
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/view?bvid=' + this.bvid,
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && data.data && data.data.aid) {
                                            self.aid = '' + data.data.aid;
                                            callback(true);
                                        } else callback(false);
                                    },
                                    fail: function() {
                                        callback(false);
                                    }
                                });
                            },
                            toggleLike () {
                                this.likeRetry = 0;
                                this.syncLike(null);
                            },
                            toggleCoin () {
                                this.coinRetry = 0;
                                this.syncCoin(null);
                            },
                            toggleFavorite () {
                                this.favRetry = 0;
                                this.syncFavorite(null);
                            },
                            syncFavorite (done) {
                                var self = this;
                                this.ensureAid(function(ok) {
                                    if (!ok) {
                                        if (done) done(false);
                                        return;
                                    }
                                    self.getAuth(function(cookie, csrf) {
                                        var mid = self.getCookieValue(cookie, 'DedeUserID');
                                        if (!cookie || !csrf || !mid) {
                                            if (done) done(false);
                                            return;
                                        }
                                        _fetchbridge.default.fetch({
                                            url: 'https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=' + mid + '&type=2',
                                            header: {
                                                Cookie: cookie,
                                                'User-Agent': 'Mozilla/5.0',
                                                Referer: 'https://www.bilibili.com/video/' + self.bvid
                                            },
                                            responseType: 'json',
                                            timeout: 30000,
                                            success: function(res) {
                                                var data = res.data;
                                                if ('string' == typeof data) {
                                                    try {
                                                        data = JSON.parse(data);
                                                    } catch (e) {
                                                        data = null;
                                                    }
                                                }
                                                var mediaId = '';
                                                if (data && data.data && data.data.list && data.data.list.length > 0) mediaId = data.data.list[0].id || data.data.list[0].media_id || '';
                                                if (!mediaId) {
                                                    self.favRetry = self.favRetry + 1;
                                                    if (self.favRetry <= 2) self.scheduleRetry(function() {
                                                        self.syncFavorite(done);
                                                    }, 2000);
                                                    else if (done) done(false);
                                                    return;
                                                }
                                                self.addFavorite(cookie, csrf, mediaId, done);
                                            },
                                            fail: function() {
                                                self.favRetry = self.favRetry + 1;
                                                if (self.favRetry <= 2) self.scheduleRetry(function() {
                                                    self.syncFavorite(done);
                                                }, 2000);
                                                else if (done) done(false);
                                            }
                                        });
                                    });
                                });
                            },
                            addFavorite (cookie, csrf, mediaId, done) {
                                var self = this;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/v3/fav/resource/deal',
                                    method: 'POST',
                                    data: 'rid=' + this.aid + '&type=2&add_media_ids=' + mediaId + '&del_media_ids=&csrf=' + csrf,
                                    header: {
                                        'Content-Type': 'application/x-www-form-urlencoded',
                                        Cookie: cookie,
                                        'User-Agent': 'Mozilla/5.0',
                                        Referer: 'https://www.bilibili.com/video/' + this.bvid
                                    },
                                    responseType: 'json',
                                    timeout: 30000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && 0 === data.code) {
                                            self.faved = true;
                                            self.favRetry = 0;
                                            self.favIcon = '/common/images/vid_stared.png';
                                            if (done) done(true);
                                        } else if (done) done(false);
                                    },
                                    fail: function() {
                                        self.favRetry = self.favRetry + 1;
                                        if (self.favRetry <= 2) self.scheduleRetry(function() {
                                            self.addFavorite(cookie, csrf, mediaId, done);
                                        }, 2000);
                                        else if (done) done(false);
                                    }
                                });
                            },
                            scheduleRetry (fn, delay) {
                                var self = this;
                                if (!this.retryTimers) this.retryTimers = [];
                                var id = setTimeout(function() {
                                    var idx = self.retryTimers.indexOf(id);
                                    if (idx >= 0) self.retryTimers.splice(idx, 1);
                                    fn();
                                }, delay);
                                this.retryTimers.push(id);
                            },
                            clearRetryTimers () {
                                var list = this.retryTimers || [];
                                var i = 0;
                                for(i = 0; i < list.length; i++)clearTimeout(list[i]);
                                this.retryTimers = [];
                            }
                        };
                    },
                    "./src/manifest.json" (module) {
                        "use strict";
                        module.exports = JSON.parse('{"package":"com.example.band.bilibili.lite","name":"WristBili","icon":"/common/images/icon.png","versionName":"3.1.6","versionCode":316,"minAPILevel":1,"deviceTypeList":["watch"],"features":[{"name":"system.app"},{"name":"system.router"},{"name":"system.fetch"},{"name":"system.request"},{"name":"system.prompt"},{"name":"system.storage"},{"name":"system.vibrator"},{"name":"system.device"},{"name":"system.interconnect"},{"name":"system.brightness"},{"name":"system.file"}],"config":{"logLevel":"log","designWidth":336},"display":{"backgroundColor":"#000000"},"router":{"entry":"Splash","pages":{"Splash":{"component":"splash","path":"/"},"Home":{"component":"home","path":"/home"},"Search":{"component":"search","path":"/search"},"HotSearch":{"component":"hotsearch","path":"/hotsearch"},"Dynamic":{"component":"dynamic","path":"/dynamic"},"Messages":{"component":"messages","path":"/messages"},"Video":{"component":"video","path":"/video"},"AiSummary":{"component":"aisummary","path":"/aisummary"},"Comments":{"component":"comments","path":"/comments"},"PhoneFrames":{"component":"phoneframes","path":"/phoneframes"},"PostComment":{"component":"postcomment","path":"/postcomment"},"Settings":{"component":"settings","path":"/settings"},"My":{"component":"my","path":"/my"},"FavHistory":{"component":"favhistory","path":"/favhistory"},"WatchLater":{"component":"watchlater","path":"/watchlater"},"UpHome":{"component":"uphome","path":"/uphome"},"SelectSplash":{"component":"selectsplash","path":"/selectsplash"},"Live":{"component":"live","path":"/live"},"WatchOnPhone":{"component":"watchonphone","path":"/watchonphone"},"Manga":{"component":"manga","path":"/manga"},"MangaDetail":{"component":"mangadetail","path":"/mangadetail"},"MangaReader":{"component":"mangareader","path":"/mangareader"},"Developer":{"component":"developer","path":"/developer"},"Cache":{"component":"cache","path":"/cache"},"Bridge":{"component":"bridge","path":"/bridge"},"Fullscreen":{"component":"fullscreen","path":"/fullscreen"},"ChatDetail":{"component":"chatdetail","path":"/chatdetail"},"DownloadProgress":{"component":"downloadprogress","path":"/downloadprogress"},"ServerConfig":{"component":"serverconfig","path":"/serverconfig"}}}}');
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
                    __webpack_require__.g = (()=>{
                        if ('object' == typeof globalThis) return globalThis;
                        try {
                            return this || new Function('return this')();
                        } catch (e) {
                            if ('object' == typeof window) return window;
                        }
                    })();
                })();
                __webpack_require__.g.__wbSharedModules = __webpack_modules__;
                if ('object' == typeof global) global.__wbSharedModules = __webpack_modules__;
                (()=>{
                    __webpack_require__.rv = ()=>"1.7.12";
                })();
                (()=>{
                    __webpack_require__.ruid = "bundler=rspack@1.7.12";
                })();
                var __webpack_exports__ = {};
                (()=>{
                    var $app_style$ = [];
                    var $app_script$ = function __scriptModule__(module, exports, $app_require$1) {
                        "use strict";
                        Object.defineProperty(exports, "__esModule", {
                            value: true
                        });
                        exports.default = void 0;
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            globalData: {
                                appName: 'WristBili',
                                apiBase: 'https://api.bilibili.com'
                            },
                            onCreate () {
                                console.log('WristBili 启动');
                                _fetchbridge.default.init();
                            },
                            onDestroy () {
                                _fetchbridge.default.destroy();
                            }
                        };
                    };
                    $app_script$({}, $app_exports$, $app_require$1);
                    $app_exports$.default.style = $app_style$;
                    $app_exports$.default.manifest = __webpack_require__("./src/manifest.json");
                    var $translateStyle$ = function(value) {
                        if ('string' == typeof value) return Object.fromEntries(value.split(';').filter((item)=>Boolean(item && item.trim())).map((item)=>{
                            const matchs = item.match(/([^:]+):(.*)/);
                            if (matchs && matchs.length > 2) return [
                                matchs[1].trim().replace(/-([a-z])/g, (_, match)=>match.toUpperCase()),
                                matchs[2].trim()
                            ];
                            return [];
                        }));
                        return value;
                    };
                    __webpack_require__.g.$translateStyle$ = $translateStyle$;
                    var __wbUtil = {
                        cleanImageUrl: function(url) {
                            if (!url) return '';
                            if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) url = 'https:' + url;
                            if (url.indexOf('@') > 0) url = url.split('@')[0];
                            return url;
                        },
                        getCookieValue: function(cookie, key) {
                            var parts = cookie.split(';');
                            var i = 0;
                            for(i = 0; i < parts.length; i++){
                                var p = parts[i].trim();
                                if (0 === p.indexOf(key + '=')) return p.substring(key.length + 1);
                            }
                            return '';
                        },
                        normalizeServerBase: function(addr) {
                            var a = (addr || '').trim();
                            if (0 !== a.indexOf('http://') && 0 !== a.indexOf('https://')) a = 'https://' + a;
                            var qi = a.indexOf('?');
                            if (qi >= 0) a = a.substring(0, qi);
                            if ('/' === a.charAt(a.length - 1)) a = a.substring(0, a.length - 1);
                            return a;
                        },
                        serverKey: function(addr) {
                            var a = (addr || '').trim();
                            var qi = a.indexOf('?');
                            return qi >= 0 ? a.substring(qi + 1) : '';
                        },
                        formatNum: function(num) {
                            if (!num) return '0';
                            if (num > 10000) return (num / 10000).toFixed(1) + '万';
                            return '' + num;
                        }
                    };
                    __webpack_require__.g.__wbUtil = __wbUtil;
                    if ('object' == typeof global) global.__wbUtil = __wbUtil;
                })();
            })();
        };
        return createAppHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
