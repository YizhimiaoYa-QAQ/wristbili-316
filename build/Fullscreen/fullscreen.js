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
                                    if (options.status) if ((data.done || 0) > 0) options.status('服务器解码 ' + (data.done || 0) + '/' + (data.total || 0));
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
                                height: "480px",
                                flexDirection: "column",
                                backgroundColor: "#000000",
                                overflow: "hidden"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fullscreen-player"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "480px",
                                justifyContent: "center",
                                alignItems: "center",
                                position: "relative"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fullscreen-frame-wrap"
                                ]
                            ],
                            {
                                width: "336px",
                                height: "189px",
                                position: "relative"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fullscreen-img"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "336px",
                                height: "189px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "danmaku-layer"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "336px",
                                height: "180px",
                                overflow: "hidden",
                                pointerEvents: "none"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dm-item"
                                ]
                            ],
                            {
                                position: "absolute",
                                whiteSpace: "nowrap",
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: "bold",
                                textShadow: "1px 1px 2px rgba(0, 0, 0, 0.8)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "overlay-top"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "336px",
                                height: "44px",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingLeft: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "back-icon"
                                ]
                            ],
                            {
                                width: "28px",
                                height: "28px",
                                borderRadius: "14px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "speed-bar"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                top: "46px",
                                width: "336px",
                                flexDirection: "row",
                                justifyContent: "center",
                                gap: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "speed-btn"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.7)",
                                fontSize: "14px",
                                fontWeight: "bold",
                                backgroundColor: "rgba(0, 0, 0, 0.6)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)",
                                borderRadius: "14px",
                                paddingTop: "6px",
                                paddingRight: "12px",
                                paddingBottom: "6px",
                                paddingLeft: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "speed-on"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                backgroundColor: "rgba(251, 114, 153, 0.25)",
                                borderTopColor: "rgba(251,114,153,0.5)",
                                borderRightColor: "rgba(251,114,153,0.5)",
                                borderBottomColor: "rgba(251,114,153,0.5)",
                                borderLeftColor: "rgba(251,114,153,0.5)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dm-btn"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.7)",
                                fontSize: "14px",
                                fontWeight: "bold",
                                backgroundColor: "rgba(0, 0, 0, 0.6)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)",
                                borderRadius: "14px",
                                paddingTop: "6px",
                                paddingRight: "12px",
                                paddingBottom: "6px",
                                paddingLeft: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dm-on"
                                ]
                            ],
                            {
                                color: "#00e5ff",
                                backgroundColor: "rgba(0, 229, 255, 0.25)",
                                borderTopColor: "rgba(0,229,255,0.5)",
                                borderRightColor: "rgba(0,229,255,0.5)",
                                borderBottomColor: "rgba(0,229,255,0.5)",
                                borderLeftColor: "rgba(0,229,255,0.5)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "overlay-bottom"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                bottom: "0px",
                                width: "336px",
                                flexDirection: "column",
                                alignItems: "center",
                                paddingBottom: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-info-bar"
                                ]
                            ],
                            {
                                width: "312px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "4px",
                                paddingTop: "0",
                                paddingRight: "4px",
                                paddingBottom: "0",
                                paddingLeft: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-up-name"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.8)",
                                fontSize: "11px",
                                fontWeight: "bold",
                                lines: 1,
                                textOverflow: "ellipsis",
                                maxWidth: "160px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-action-row"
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
                                    "fs-action-btn"
                                ]
                            ],
                            {
                                flexDirection: "row",
                                alignItems: "center",
                                marginLeft: "8px",
                                backgroundColor: "rgba(0, 0, 0, 0.5)",
                                borderRadius: "10px",
                                paddingTop: "2px",
                                paddingRight: "6px",
                                paddingBottom: "2px",
                                paddingLeft: "6px",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-action-icon"
                                ]
                            ],
                            {
                                width: "20px",
                                height: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-action-count"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.7)",
                                fontSize: "10px",
                                marginLeft: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-progress-bar"
                                ]
                            ],
                            {
                                width: "312px",
                                height: "4px",
                                marginBottom: "6px",
                                borderRadius: "2px",
                                backgroundColor: "rgba(255, 255, 255, 0.2)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-progress-fill"
                                ]
                            ],
                            {
                                height: "4px",
                                borderRadius: "2px",
                                backgroundColor: "#fb7299"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-controls"
                                ]
                            ],
                            {
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "rgba(0, 0, 0, 0.6)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)",
                                borderRadius: "24px",
                                paddingTop: "10px",
                                paddingRight: "24px",
                                paddingBottom: "10px",
                                paddingLeft: "24px",
                                width: "200px",
                                height: "44px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-pause-icon"
                                ]
                            ],
                            {
                                width: "28px",
                                height: "28px",
                                marginRight: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fs-pause-label"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "16px",
                                fontWeight: "bold"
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
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        var _system3 = _interopRequireDefault($app_require$1("@app-module/system.brightness"));
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        var _framecache = _interopRequireDefault(__webpack_require__("./src/common/scripts/framecache.js"));
                        var _segmentserver = _interopRequireDefault(__webpack_require__("./src/common/scripts/segmentserver.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        const DEFAULT_SERVER_ADDR = _segmentserver.default.defaultAddr;
                        var SLOT_COUNT = 8;
                        var _default = exports.default = {
                            private: {
                                bvid: '',
                                cid: '',
                                title: '',
                                pic: '/common/images/icon.png',
                                frame0: '/common/images/icon.png',
                                frame1: '/common/images/icon.png',
                                frame2: '/common/images/icon.png',
                                frame3: '/common/images/icon.png',
                                frame4: '/common/images/icon.png',
                                frame5: '/common/images/icon.png',
                                frame6: '/common/images/icon.png',
                                frame7: '/common/images/icon.png',
                                opacity0: 1,
                                opacity1: 0,
                                opacity2: 0,
                                opacity3: 0,
                                opacity4: 0,
                                opacity5: 0,
                                opacity6: 0,
                                opacity7: 0,
                                frontSlot: 0,
                                swapWaiting: false,
                                stallTimer: null,
                                frameErrorCount: 0,
                                frameList: [],
                                frameIndex: 0,
                                frameTimer: null,
                                playCount: 0,
                                playToken: 0,
                                isPaused: false,
                                pauseIcon: '/common/images/vid_pause_new.png',
                                pauseLabel: '暂停',
                                progressWidth: 0,
                                upName: '',
                                likeCountText: '0',
                                coinCountText: '0',
                                favCountText: '0',
                                aid: '',
                                likeIcon: '/common/images/vid_like.png',
                                coinIcon: '/common/images/vid_coin.png',
                                favIcon: '/common/images/vid_star.png',
                                liked: false,
                                coined: false,
                                faved: false,
                                likeRetry: 0,
                                coinRetry: 0,
                                favRetry: 0,
                                spriteUrls: [],
                                imgXLen: 10,
                                imgYLen: 10,
                                imgXSize: 160,
                                imgYSize: 90,
                                indexList: [],
                                speedIndex: 1,
                                videoDuration: 0,
                                pageReady: false,
                                framesReady: false,
                                danmakuOn: false,
                                showDanmaku: false,
                                danmakuList: [],
                                danmakuIndex: 0,
                                activeDanmaku: [],
                                danmakuTimer: null,
                                danmakuIdCounter: 0,
                                dmLanes: [
                                    20,
                                    40,
                                    60,
                                    80,
                                    100,
                                    120,
                                    140
                                ],
                                dmReleaseCounter: 0,
                                dmLoading: false,
                                transcodeQuality: 'standard',
                                offline: 'false',
                                serverMode: false,
                                serverAddr: '',
                                serverSessionId: '',
                                serverPollTimer: null,
                                serverSegmentCancel: null,
                                frameDelay: 33,
                                baseFrameDelay: 33,
                                serverFps: 0,
                                pendingSince: 0,
                                stableStreak: 0,
                                videoUrl: ''
                            },
                            onInit () {
                                this.bvid = this.bvid || '';
                                this.cid = this.cid || '';
                                this.videoUrl = this.videoUrl || '';
                                this.title = this.title || '';
                                this.pic = this.pic || '/common/images/icon.png';
                                this.showStaticFrame(this.buildStaticCover(this.pic) || '/common/images/icon.png');
                                this.loadDanmakuState();
                                this.loadTranscodeQuality();
                                if ((true === this.serverMode || 'true' === this.serverMode) && this.bvid) {
                                    if (!this.serverAddr) this.serverAddr = DEFAULT_SERVER_ADDR;
                                    var self = this;
                                    this.ensurePlayUrl(function() {
                                        self.loadServerFrames();
                                    });
                                } else if ('true' === this.offline && this.bvid) this.loadOfflineFrames();
                                else if (this.cid) this.loadVideoShot();
                                else if (this.bvid) this.loadCidThenShot();
                            },
                            onReady () {
                                this.pageReady = true;
                                this.tryStartPlayback();
                            },
                            onShow () {
                                this.applyKeepScreenOn();
                                if (this.frameList.length > 1 && !this.isPaused && this.frameIndex >= 0 && !this.frameTimer) this.restartPlayback();
                                if (this.danmakuOn && this.showDanmaku && this.danmakuList.length > 0 && !this.danmakuTimer) this.startDanmakuScroll();
                            },
                            onHide () {
                                this.clearFrameTimer();
                                this.clearStallTimer();
                                this.stopDanmakuScroll();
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
                            tryStartPlayback () {
                                if (this.pageReady && this.framesReady && this.frameList.length > 0) {
                                    this.framesReady = false;
                                    this.startPlayback();
                                }
                            },
                            loadDanmakuState () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_danmaku_enabled',
                                    success: function(data) {
                                        if ('on' === data) {
                                            self.danmakuOn = true;
                                            self.showDanmaku = true;
                                        }
                                    },
                                    fail: function() {}
                                });
                            },
                            loadTranscodeQuality () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_transcode_quality',
                                    success: function(data) {
                                        if ('120p' === data || '480p' === data || '1080p' === data) self.transcodeQuality = data;
                                        else self.transcodeQuality = 'standard';
                                    },
                                    fail: function() {
                                        self.transcodeQuality = 'standard';
                                    }
                                });
                            },
                            loadOfflineFrames () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_offline_' + this.bvid,
                                    success: function(data) {
                                        if (!data) {
                                            if (self.cid) self.loadVideoShot();
                                            else if (self.bvid) self.loadCidThenShot();
                                            return;
                                        }
                                        var cached = {};
                                        try {
                                            cached = JSON.parse(data);
                                        } catch (e) {
                                            if (self.cid) self.loadVideoShot();
                                            else if (self.bvid) self.loadCidThenShot();
                                            return;
                                        }
                                        if (!cached.frameList || 0 === cached.frameList.length) {
                                            if (self.cid) self.loadVideoShot();
                                            else if (self.bvid) self.loadCidThenShot();
                                            return;
                                        }
                                        self.cid = cached.cid || '';
                                        self.spriteUrls = cached.spriteUrls || [];
                                        self.imgXLen = cached.imgXLen || 10;
                                        self.imgYLen = cached.imgYLen || 10;
                                        self.imgXSize = cached.imgXSize || 160;
                                        self.imgYSize = cached.imgYSize || 90;
                                        self.indexList = cached.indexList || [];
                                        self.transcodeQuality = cached.transcodeQuality || 'standard';
                                        self.frameList = cached.frameList;
                                        self.framesReady = true;
                                        self.tryStartPlayback();
                                    },
                                    fail: function() {
                                        if (self.cid) self.loadVideoShot();
                                        else if (self.bvid) self.loadCidThenShot();
                                    }
                                });
                            },
                            cleanImageUrl (url) {
                                if (!url) return '';
                                if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) url = 'https:' + url;
                                if (url.indexOf('@') > 0) url = url.split('@')[0];
                                return url;
                            },
                            buildStaticCover (url) {
                                var cover = this.cleanImageUrl(url);
                                if (!cover) return '';
                                if (cover.indexOf('hdslb.com') > 0 || cover.indexOf('biliimg.com') > 0) return cover + '@336w_189h_1e_1c.jpg';
                                return cover;
                            },
                            loadCidThenShot () {
                                var self = this;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/view?bvid=' + this.bvid,
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && data.data) {
                                            self.cid = data.data.cid ? '' + data.data.cid : '';
                                            self.aid = data.data.aid ? '' + data.data.aid : '';
                                            self.videoDuration = data.data.duration || 0;
                                            if (data.data.pic) {
                                                self.pic = data.data.pic;
                                                self.showStaticFrame(self.buildStaticCover(self.pic));
                                            }
                                            if (!self.title && data.data.title) self.title = data.data.title;
                                            if (self.cid) self.loadVideoShot();
                                        }
                                    },
                                    fail: function() {}
                                });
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
                            fallbackToTranscode (msg) {
                                this.frameInfo = msg + '，已自动切换转码拆帧';
                                if (this.cid) this.loadVideoShot();
                                else if (this.bvid) this.loadCidThenShot();
                            },
                            ensurePlayUrl (cb) {
                                var self = this;
                                if (this.videoUrl) return void cb(this.videoUrl);
                                if (!this.cid) return void cb('');
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/player/playurl?bvid=' + this.bvid + '&cid=' + this.cid + '&qn=16&fnval=0&fourk=0',
                                    responseType: 'json',
                                    timeout: 8000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                data = null;
                                            }
                                        }
                                        if (data && data.data && data.data.durl && data.data.durl.length > 0) self.videoUrl = data.data.durl[0].url;
                                        cb(self.videoUrl || '');
                                    },
                                    fail: function() {
                                        cb('');
                                    }
                                });
                            },
                            framesQuery (cookie) {
                                var q = 'bvid=' + encodeURIComponent(this.bvid || '') + '&cid=' + encodeURIComponent(this.cid || '');
                                if (this.videoUrl) q += '&url=' + encodeURIComponent(this.videoUrl);
                                else if (cookie) q += '&cookie=' + encodeURIComponent(cookie);
                                return q;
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
                            loadServerFrames () {
                                var self = this;
                                var addr = this.serverAddr || DEFAULT_SERVER_ADDR;
                                this.serverAddr = addr;
                                if (_segmentserver.default.isSegmentServer(addr)) return void this.startServerSegments(addr);
                                _system2.default.get({
                                    key: 'bili_cookie',
                                    success: function(cookie) {
                                        self.requestServerFrames(addr, cookie || '', 0);
                                    },
                                    fail: function() {
                                        self.requestServerFrames(addr, '', 0);
                                    }
                                });
                            },
                            startServerSegments (addr) {
                                var self = this;
                                if (this.serverSegmentCancel) this.serverSegmentCancel();
                                this.serverSegmentCancel = _segmentserver.default.start({
                                    addr: addr,
                                    bvid: this.bvid,
                                    cid: this.cid,
                                    videoUrl: this.videoUrl,
                                    status: function(text) {
                                        console.log('[FRAME] ' + text);
                                    },
                                    success: function(result) {
                                        self.serverSegmentCancel = null;
                                        self.serverAddr = result.addr;
                                        if (result.gifUrl) {
                                            self.frameList = [
                                                result.gifUrl
                                            ];
                                            self.frameIndex = 0;
                                            self.showStaticFrame(result.gifUrl);
                                            self.framesReady = false;
                                            console.log('[GIF] fullscreen url=' + result.gifUrl);
                                            return;
                                        }
                                        self.frameList = result.frameList;
                                        self.applyServerFps(result.fps || 4);
                                        self.framesReady = true;
                                        self.tryStartPlayback();
                                        console.log('[FRAME] fullscreen frames=' + result.total);
                                    },
                                    fail: function(err) {
                                        self.serverSegmentCancel = null;
                                        var next = _segmentserver.default.nextAddr(addr);
                                        if (next) self.startServerSegments(next);
                                        else self.fallbackToTranscode('自有服务器连接失败 ' + err);
                                    }
                                });
                            },
                            requestServerFrames (addr, cookie, attempt) {
                                var self = this;
                                var useGet = attempt >= 2;
                                var form = this.framesQuery(cookie);
                                this.serverFetch({
                                    url: this.serverUrl(addr, '/api/frames', useGet ? form : ''),
                                    method: useGet ? 'GET' : 'POST',
                                    data: useGet ? '' : form,
                                    header: {
                                        'Content-Type': 'application/x-www-form-urlencoded',
                                        Accept: 'application/json'
                                    },
                                    responseType: 'text',
                                    timeout: 20000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                data = null;
                                            }
                                        }
                                        if (data && data.sessionId) {
                                            self.serverSessionId = data.sessionId;
                                            if (data.fps) self.serverFps = parseInt(data.fps, 10) || self.serverFps;
                                            if ('ready' === data.status && data.frames && data.frames.length > 0) self.buildServerFrameList(addr, data.frames, data.sessionId, data.fps || self.serverFps);
                                            else self.pollServerStatus(addr, data.sessionId);
                                        } else if (attempt < 2) setTimeout(function() {
                                            self.requestServerFrames(addr, cookie, attempt + 1);
                                        }, 1200);
                                        else self.fallbackToTranscode('服务器返回异常');
                                    },
                                    fail: function(err) {
                                        if (attempt < 2) setTimeout(function() {
                                            self.requestServerFrames(addr, cookie, attempt + 1);
                                        }, 1500);
                                        else {
                                            var detail = err && (err.message || err.code) ? (err.code || '') + ' ' + (err.message || '') : '';
                                            self.fallbackToTranscode('服务器连接失败 ' + detail);
                                        }
                                    }
                                }, false);
                            },
                            pollServerStatus (addr, sessionId) {
                                var self = this;
                                if (self.serverPollTimer) clearInterval(self.serverPollTimer);
                                var pollCount = 0;
                                self.serverPollTimer = setInterval(function() {
                                    pollCount += 1;
                                    if (pollCount > 60) {
                                        clearInterval(self.serverPollTimer);
                                        self.serverPollTimer = null;
                                        self.fallbackToTranscode('服务器解码超时');
                                        return;
                                    }
                                    self.serverFetch({
                                        url: self.serverUrl(addr, '/api/status/' + sessionId, ''),
                                        responseType: 'text',
                                        timeout: 10000,
                                        success: function(res) {
                                            var data = res.data;
                                            if ('string' == typeof data) {
                                                try {
                                                    data = JSON.parse(data);
                                                } catch (e) {
                                                    data = null;
                                                }
                                            }
                                            if (data && 'ready' === data.status && data.frames && data.frames.length > 0) {
                                                clearInterval(self.serverPollTimer);
                                                self.serverPollTimer = null;
                                                if (data.fps) self.serverFps = parseInt(data.fps, 10) || self.serverFps;
                                                self.buildServerFrameList(addr, data.frames, sessionId, data.fps || self.serverFps);
                                            } else if (data && 'error' === data.status) {
                                                clearInterval(self.serverPollTimer);
                                                self.serverPollTimer = null;
                                                self.fallbackToTranscode('服务器解码失败 ' + (data.error || ''));
                                            }
                                        },
                                        fail: function() {}
                                    }, false);
                                }, 3000);
                            },
                            buildServerFrameList (addr, framePaths, sessionId, fps) {
                                var self = this;
                                this.applyServerFps(fps || this.serverFps, 8);
                                var frameList = [];
                                var i = 0;
                                for(i = 0; i < framePaths.length; i++){
                                    var p = framePaths[i];
                                    if (0 === p.indexOf('http://') || 0 === p.indexOf('https://')) frameList.push(p);
                                    else frameList.push(this.serverUrl(addr, p, ''));
                                }
                                if (0 === frameList.length) return void this.fallbackToTranscode('服务器未返回帧');
                                function begin(list) {
                                    self.frameList = list;
                                    self.framesReady = true;
                                    self.tryStartPlayback();
                                }
                                if (!sessionId) return void begin(frameList);
                                _framecache.default.prefetch({
                                    addr: addr,
                                    sessionId: sessionId,
                                    total: frameList.length,
                                    serverUrl: function(a, p, q) {
                                        return self.serverUrl(a, p, q);
                                    },
                                    progress: function(done, total) {
                                        self.frameInfoText = '缓存 ' + done + '/' + total + ' 帧';
                                    },
                                    success: function(list) {
                                        begin(list);
                                    },
                                    fail: function() {
                                        begin(frameList);
                                    }
                                });
                            },
                            loadVideoShot () {
                                var self = this;
                                if (!this.cid) return;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/player/videoshot?bvid=' + this.bvid + '&cid=' + this.cid + '&index=1',
                                    responseType: 'json',
                                    timeout: 15000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && 0 === data.code && data.data) {
                                            var d = data.data;
                                            self.imgXLen = d.img_x_len || 10;
                                            self.imgYLen = d.img_y_len || 10;
                                            self.imgXSize = d.img_x_size || 160;
                                            self.imgYSize = d.img_y_size || 90;
                                            var urls = [];
                                            if (d.image && d.image.length > 0) {
                                                var i = 0;
                                                for(i = 0; i < d.image.length; i++){
                                                    var url = d.image[i];
                                                    if (0 === url.indexOf('//')) url = 'https:' + url;
                                                    if (0 === url.indexOf('http')) urls.push(url);
                                                }
                                            }
                                            var indexArr = d.index || [];
                                            if (urls.length > 0) {
                                                self.spriteUrls = urls;
                                                self.indexList = indexArr;
                                                self.buildFrames();
                                                return;
                                            }
                                        }
                                    },
                                    fail: function() {}
                                });
                            },
                            buildFrames () {
                                var frameList = [];
                                var i = 0;
                                var framesPerSprite = this.imgXLen * this.imgYLen;
                                var totalCapacity = framesPerSprite * this.spriteUrls.length;
                                var frameCount = 0;
                                if (this.indexList.length > 1) frameCount = this.indexList.length - 1;
                                else if (totalCapacity > 0) {
                                    var lastSheetMin = this.imgXLen;
                                    frameCount = (this.spriteUrls.length - 1) * framesPerSprite + lastSheetMin;
                                    if (frameCount > totalCapacity) frameCount = totalCapacity;
                                }
                                if (frameCount < 1) frameCount = 0;
                                var cropW = this.imgXSize;
                                var cropH = this.imgYSize;
                                var qualitySuffix = 'a.jpg';
                                for(i = 0; i < frameCount; i++){
                                    var posInSheet = i % framesPerSprite;
                                    var col = posInSheet % this.imgXLen;
                                    var row = Math.floor(posInSheet / this.imgXLen);
                                    var x = col * this.imgXSize;
                                    var y = row * this.imgYSize;
                                    var spriteIdx = Math.floor(i / framesPerSprite);
                                    if (spriteIdx >= this.spriteUrls.length) break;
                                    var baseUrl = this.spriteUrls[spriteIdx];
                                    if (baseUrl.indexOf('@') > 0) baseUrl = baseUrl.split('@')[0];
                                    frameList.push(baseUrl + '@' + x + '-' + y + '-' + cropW + '-' + cropH + qualitySuffix);
                                }
                                if (0 === frameList.length) return;
                                this.frameDelay = 33;
                                this.baseFrameDelay = 33;
                                this.frameList = frameList;
                                this.framesReady = true;
                                this.tryStartPlayback();
                            },
                            getSpeedInterval (base) {
                                var speeds = [
                                    0.75,
                                    1,
                                    2,
                                    4
                                ];
                                var speed = speeds[this.speedIndex] || 1;
                                return Math.max(1, Math.floor(base / speed));
                            },
                            setSpeed0 () {
                                this.setSpeed(0);
                            },
                            setSpeed1 () {
                                this.setSpeed(1);
                            },
                            setSpeed2 () {
                                this.setSpeed(2);
                            },
                            setSpeed3 () {
                                this.setSpeed(3);
                            },
                            setSpeed (idx) {
                                this.speedIndex = idx;
                                if (this.frameList.length > 0) this.restartPlayback();
                            },
                            toggleDanmaku () {
                                if (this.danmakuOn) {
                                    this.danmakuOn = false;
                                    this.showDanmaku = false;
                                    _system2.default.set({
                                        key: 'bili_danmaku_enabled',
                                        value: 'off'
                                    });
                                    this.stopDanmakuScroll();
                                    this.activeDanmaku = [];
                                } else {
                                    this.danmakuOn = true;
                                    this.showDanmaku = true;
                                    _system2.default.set({
                                        key: 'bili_danmaku_enabled',
                                        value: 'on'
                                    });
                                    if (0 === this.danmakuList.length && this.cid) {
                                        if (!this.dmLoading) this.loadDanmakuV2();
                                    } else if (this.danmakuList.length > 0) this.startDanmakuScroll();
                                }
                            },
                            loadDanmakuV2 () {
                                var self = this;
                                this.dmLoading = true;
                                var cacheKey = 'dm_316_' + this.cid;
                                _system2.default.get({
                                    key: cacheKey,
                                    success: function(raw) {
                                        if (raw && raw.length > 4) {
                                            try {
                                                var cached = JSON.parse(raw);
                                                if (cached && cached.list && cached.list.length > 0 && cached.ts && Date.now() - cached.ts < 1800000) {
                                                    self.dmLoading = false;
                                                    self.danmakuList = cached.list;
                                                    self.danmakuIndex = 0;
                                                    self.startDanmakuScroll();
                                                    return;
                                                }
                                            } catch (e) {}
                                        }
                                        self.fetchDanmakuV2();
                                    },
                                    fail: function() {
                                        self.fetchDanmakuV2();
                                    }
                                });
                            },
                            saveDanmakuCache (list) {
                                if (!this.cid || !list || 0 === list.length) return;
                                _system2.default.set({
                                    key: 'dm_316_' + this.cid,
                                    value: JSON.stringify({
                                        ts: Date.now(),
                                        list: list
                                    })
                                });
                            },
                            fetchDanmakuV2 () {
                                var self = this;
                                this.dmLoading = true;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/v2/dm/web/seg.so?type=1&oid=' + this.cid + '&segment_index=1',
                                    responseType: 'bytes',
                                    timeout: 30000,
                                    header: {
                                        Referer: 'https://www.bilibili.com',
                                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                                    },
                                    success: function(res) {
                                        self.dmLoading = false;
                                        var bytes = res.data;
                                        if (bytes && bytes.length > 0) {
                                            var list = self.parseProtobufDanmaku(bytes, 70);
                                            if (list.length > 0) {
                                                self.saveDanmakuCache(list);
                                                self.danmakuList = list;
                                                self.danmakuIndex = 0;
                                                self.startDanmakuScroll();
                                                return;
                                            }
                                        }
                                        self.loadDanmakuXML();
                                    },
                                    fail: function() {
                                        self.dmLoading = false;
                                        self.loadDanmakuXML();
                                    }
                                });
                            },
                            loadDanmakuXML () {
                                var self = this;
                                this.dmLoading = true;
                                _fetchbridge.default.fetch({
                                    url: 'https://comment.bilibili.com/' + this.cid + '.xml',
                                    responseType: 'text',
                                    timeout: 30000,
                                    success: function(res) {
                                        self.dmLoading = false;
                                        var xml = res.data;
                                        if ('string' != typeof xml) return;
                                        var list = [];
                                        var regex = /<d p="([^"]+)">([^<]*)<\/d>/g;
                                        var match;
                                        var count = 0;
                                        while(null !== (match = regex.exec(xml)) && count < 70){
                                            var parts = match[1].split(',');
                                            var time = parseFloat(parts[0]) || 0;
                                            var text = match[2];
                                            if (text && text.length > 0 && text.length < 40) {
                                                list.push({
                                                    time: time,
                                                    text: text
                                                });
                                                count++;
                                            }
                                        }
                                        list.sort(function(a, b) {
                                            return a.time - b.time;
                                        });
                                        self.saveDanmakuCache(list);
                                        self.danmakuList = list;
                                        self.danmakuIndex = 0;
                                        self.startDanmakuScroll();
                                    },
                                    fail: function() {
                                        self.dmLoading = false;
                                    }
                                });
                            },
                            parseProtobufDanmaku (bytes, maxCount) {
                                var list = [];
                                var pos = 0;
                                var len = bytes.length;
                                var max = maxCount || 200;
                                function readVarint() {
                                    var result = 0;
                                    var shift = 0;
                                    while(pos < len){
                                        var b = bytes[pos];
                                        pos++;
                                        result |= (0x7f & b) << shift;
                                        shift += 7;
                                        if (!(0x80 & b)) break;
                                    }
                                    return result;
                                }
                                function readUtf8(start, length) {
                                    var str = '';
                                    var i = start;
                                    var end = start + length;
                                    while(i < end){
                                        var b = bytes[i];
                                        if (b < 0x80) {
                                            str += String.fromCharCode(b);
                                            i++;
                                        } else if (b >= 0xC0 && b < 0xE0) {
                                            var b2 = bytes[i + 1] || 0;
                                            str += String.fromCharCode((31 & b) << 6 | 63 & b2);
                                            i += 2;
                                        } else if (b >= 0xE0 && b < 0xF0) {
                                            var b2 = bytes[i + 1] || 0;
                                            var b3 = bytes[i + 2] || 0;
                                            str += String.fromCharCode((15 & b) << 12 | (63 & b2) << 6 | 63 & b3);
                                            i += 3;
                                        } else if (b >= 0xF0) {
                                            var b2 = bytes[i + 1] || 0;
                                            var b3 = bytes[i + 2] || 0;
                                            var b4 = bytes[i + 3] || 0;
                                            var cp = (7 & b) << 18 | (63 & b2) << 12 | (63 & b3) << 6 | 63 & b4;
                                            cp -= 0x10000;
                                            str += String.fromCharCode(0xD800 + (cp >> 10));
                                            str += String.fromCharCode(0xDC00 + (1023 & cp));
                                            i += 4;
                                        } else i++;
                                    }
                                    return str;
                                }
                                while(pos < len){
                                    if (list.length >= max) break;
                                    var tag = readVarint();
                                    var fieldNum = tag >> 3;
                                    var wireType = 0x07 & tag;
                                    if (2 === wireType && 1 === fieldNum) {
                                        var elemLen = readVarint();
                                        var elemEnd = pos + elemLen;
                                        var progress = 0;
                                        var content = '';
                                        while(pos < elemEnd){
                                            var elemTag = readVarint();
                                            var elemField = elemTag >> 3;
                                            var elemWire = 0x07 & elemTag;
                                            if (0 === elemWire) {
                                                var val = readVarint();
                                                if (2 === elemField) progress = val;
                                            } else if (2 === elemWire) {
                                                var strLen = readVarint();
                                                if (7 === elemField) content = readUtf8(pos, strLen);
                                                pos += strLen;
                                            } else if (5 === elemWire) pos += 4;
                                            else if (1 === elemWire) pos += 8;
                                            else break;
                                        }
                                        if (pos > elemEnd) pos = elemEnd;
                                        if (content && content.length > 0 && content.length < 40 && progress >= 0) list.push({
                                            time: progress / 1000,
                                            text: content
                                        });
                                    } else if (0 === wireType) readVarint();
                                    else if (2 === wireType) {
                                        var skipLen = readVarint();
                                        pos += skipLen;
                                    } else if (5 === wireType) pos += 4;
                                    else if (1 === wireType) pos += 8;
                                    else break;
                                }
                                list.sort(function(a, b) {
                                    return a.time - b.time;
                                });
                                return list;
                            },
                            startDanmakuScroll () {
                                if (this.danmakuTimer) {
                                    clearInterval(this.danmakuTimer);
                                    this.danmakuTimer = null;
                                }
                                this.activeDanmaku = [];
                                this.danmakuIndex = 0;
                                this.danmakuIdCounter = 0;
                                this.dmReleaseCounter = 0;
                                var initCount = Math.min(this.dmLanes.length, this.danmakuList.length);
                                var i;
                                for(i = 0; i < initCount; i++)this.releaseOneDanmaku(336 + 60 * i, i);
                                this.activeDanmaku = this.activeDanmaku.concat([]);
                                var self = this;
                                this.danmakuTimer = setInterval(function() {
                                    self.tickDanmaku();
                                }, 65);
                            },
                            releaseOneDanmaku (initLeft, forceLane) {
                                if (0 === this.danmakuList.length) return false;
                                if (this.activeDanmaku.length >= 14) return false;
                                if (this.danmakuIndex >= this.danmakuList.length) this.danmakuIndex = 0;
                                var dm = this.danmakuList[this.danmakuIndex];
                                var estWidth = 14 * dm.text.length + 10;
                                var lane = -1;
                                if (void 0 !== forceLane && forceLane >= 0 && forceLane < this.dmLanes.length) lane = forceLane;
                                else {
                                    var bestLane = -1;
                                    var minRightEdge = 999;
                                    for(var l = 0; l < this.dmLanes.length; l++){
                                        var laneRightmost = -999;
                                        for(var j = 0; j < this.activeDanmaku.length; j++)if (this.activeDanmaku[j].top === this.dmLanes[l]) {
                                            var rightEdge = this.activeDanmaku[j].left + this.activeDanmaku[j].width;
                                            if (rightEdge > laneRightmost) laneRightmost = rightEdge;
                                        }
                                        if (laneRightmost < 336 && laneRightmost < minRightEdge) {
                                            minRightEdge = laneRightmost;
                                            bestLane = l;
                                        }
                                    }
                                    lane = bestLane;
                                }
                                if (lane < 0) return false;
                                this.danmakuIndex++;
                                this.danmakuIdCounter++;
                                this.activeDanmaku.push({
                                    id: this.danmakuIdCounter,
                                    text: dm.text,
                                    top: this.dmLanes[lane],
                                    left: void 0 !== initLeft ? initLeft : 336,
                                    width: estWidth,
                                    speed: 4 + (dm.text.length > 15 ? 1 : 0)
                                });
                                return true;
                            },
                            stopDanmakuScroll () {
                                if (this.danmakuTimer) {
                                    clearInterval(this.danmakuTimer);
                                    this.danmakuTimer = null;
                                }
                            },
                            tickDanmaku () {
                                if (!this.danmakuOn || 0 === this.danmakuList.length) return;
                                var items = this.activeDanmaku;
                                var changed = false;
                                var i;
                                var write = 0;
                                for(i = 0; i < items.length; i++){
                                    var item = items[i];
                                    item.left = item.left - item.speed;
                                    if (item.left > -300) {
                                        if (write !== i) items[write] = item;
                                        write++;
                                    } else changed = true;
                                }
                                if (write < items.length) {
                                    items.length = write;
                                    changed = true;
                                }
                                this.dmReleaseCounter++;
                                if (this.dmReleaseCounter >= 8) {
                                    this.dmReleaseCounter = 0;
                                    if (items.length < 14) {
                                        var beforeLen = items.length;
                                        var released = this.releaseOneDanmaku(336);
                                        if (released) {
                                            if (items.length !== beforeLen) changed = true;
                                        } else this.dmReleaseCounter = 5;
                                    }
                                }
                                if (this.danmakuIndex >= this.danmakuList.length) this.danmakuIndex = 0;
                                if (changed) this.activeDanmaku = items.slice(0);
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
                            showStaticFrame (url) {
                                this.clearFrameTimer();
                                this.clearStallTimer();
                                this.playToken = (this.playToken || 0) + 1;
                                this.resetBuffers(url || '/common/images/icon.png');
                                this.frameErrorCount = 0;
                                this.frameIndex = 0;
                                this.pendingSince = 0;
                                this.stableStreak = 0;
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
                            getSpeedDelay () {
                                return Math.max(16, this.getSpeedInterval(this.frameDelay || 33));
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
                            slotForIdx (idx) {
                                var i;
                                for(i = 0; i < SLOT_COUNT; i++)if (i !== this.frontSlot) {
                                    if (this._slots[i].frameIdx === idx) return i;
                                }
                                return -1;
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
                            swapToSlot (slot) {
                                var s = this._slots[slot];
                                if (!s || s.frameIdx < 0 || this.isPaused) return;
                                var oldFront = this.frontSlot;
                                var now = Date.now();
                                if (this.pendingSince) {
                                    var waited = now - this.pendingSince;
                                    var target = this.getSpeedDelay();
                                    if (waited > Math.max(120, target * 1.5)) this.noteSlowFrame();
                                    else this.noteSmoothFrame();
                                    this.pendingSince = 0;
                                } else this.noteSmoothFrame();
                                this.lastSwapAt = now;
                                this.frameIndex = s.frameIdx;
                                this.showSlot(slot);
                                this._slots[oldFront] = {
                                    url: '',
                                    frameIdx: -1,
                                    loaded: false,
                                    failed: false
                                };
                                this.swapWaiting = false;
                                this.clearStallTimer();
                                this.updateProgress();
                                if (this.frameList.length > 1) {
                                    this.reconcilePrefetch();
                                    this.scheduleNextFrame(this.getSpeedDelay());
                                }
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
                            startStallWatch () {
                                var self = this;
                                var token = this.playToken;
                                this.clearStallTimer();
                                var stallMs = Math.max(500, Math.min(3000, Math.round(this.getSpeedDelay() * 5)));
                                this.stallTimer = setTimeout(function() {
                                    self.stallTimer = null;
                                    if (token !== self.playToken || self.isPaused) return;
                                    if (self.isFrameSkipped(self.nextFrameIndex())) {
                                        var skipAhead = self.readySlotAhead();
                                        if (skipAhead >= 0) return void self.swapToSlot(skipAhead);
                                    }
                                    var ready = self.readySlotFor(self.nextFrameIndex());
                                    if (ready >= 0) {
                                        if (self.swapWaiting) self.swapToSlot(ready);
                                        return;
                                    }
                                    self.frameErrorCount = self.frameErrorCount + 1;
                                    if (self.frameErrorCount > 8 || self.frameList.length < 2) return;
                                    var ahead = self.readySlotAhead();
                                    if (ahead >= 0) return void self.swapToSlot(ahead);
                                    self.noteSlowFrame();
                                    self.swapWaiting = true;
                                    self.startStallWatch();
                                }, stallMs);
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
                            restartPlayback () {
                                this.clearFrameTimer();
                                this.clearStallTimer();
                                this.swapWaiting = false;
                                this.scheduleNextFrame(this.getSpeedDelay());
                            },
                            startPlayback () {
                                var self = this;
                                if (0 === this.frameList.length) return;
                                this.clearFrameTimer();
                                this.clearStallTimer();
                                this.playCount = 0;
                                this.isPaused = false;
                                this.pauseIcon = '/common/images/vid_pause_new.png';
                                this.pauseLabel = '暂停';
                                this.frameErrorCount = 0;
                                this.pendingSince = 0;
                                this.stableStreak = 0;
                                this.lastSwapAt = 0;
                                this.updateProgress();
                                if (this.danmakuOn && this.cid && 0 === this.danmakuList.length) this.loadDanmakuV2();
                                else if (this.danmakuOn && this.danmakuList.length > 0) this.startDanmakuScroll();
                                var token = (this.playToken || 0) + 1;
                                this.playToken = token;
                                if (this.frameList.length < 2) {
                                    this.resetBuffers(this.frameList[0]);
                                    this.frameIndex = 0;
                                    return;
                                }
                                this.frameIndex = -1;
                                this.swapWaiting = true;
                                this.reconcilePrefetch();
                                var first = this.readySlotFor(this.nextFrameIndex());
                                if (first >= 0) this.swapToSlot(first);
                                else this.startStallWatch();
                                setTimeout(function() {
                                    if (token !== self.playToken) return;
                                    if (self.frameIndex >= 0) return;
                                    var ahead = self.readySlotAhead();
                                    if (ahead >= 0) return void self.swapToSlot(ahead);
                                    self.clearStallTimer();
                                    self.swapWaiting = false;
                                    self.frameIndex = 0;
                                    self.frame0 = self.frameList[0];
                                    self._slots[0] = {
                                        url: self.frameList[0],
                                        frameIdx: 0,
                                        loaded: false,
                                        failed: false
                                    };
                                    self.reconcilePrefetch();
                                    self.scheduleNextFrame(self.getSpeedDelay());
                                }, 400);
                            },
                            updateProgress () {
                                if (0 === this.frameList.length || this.frameIndex < 0) {
                                    this.progressWidth = 0;
                                    return;
                                }
                                var pct = (this.frameIndex + 1) / this.frameList.length;
                                this.progressWidth = Math.floor(300 * pct);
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
                            syncLike (done) {
                                var self = this;
                                this.ensureAid(function(ok) {
                                    if (!ok) {
                                        if (done) done(false);
                                        return;
                                    }
                                    self.getAuth(function(cookie, csrf) {
                                        if (!cookie || !csrf) {
                                            if (done) done(false);
                                            return;
                                        }
                                        _fetchbridge.default.fetch({
                                            url: 'https://api.bilibili.com/x/web-interface/archive/like',
                                            method: 'POST',
                                            data: 'bvid=' + self.bvid + '&like=1&csrf=' + csrf,
                                            header: {
                                                'Content-Type': 'application/x-www-form-urlencoded',
                                                Cookie: cookie,
                                                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:129.0) Gecko/20100101 Firefox/129.0',
                                                Referer: 'https://www.bilibili.com',
                                                Origin: 'https://www.bilibili.com',
                                                Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                                                'Accept-Language': 'zh-CN,zh;q=0.8'
                                            },
                                            responseType: 'json',
                                            timeout: 45000,
                                            success: function(res) {
                                                var data = res.data;
                                                if ('string' == typeof data) {
                                                    try {
                                                        data = JSON.parse(data);
                                                    } catch (e) {
                                                        data = null;
                                                    }
                                                }
                                                if (data && (0 === data.code || 65006 === data.code)) {
                                                    self.liked = true;
                                                    self.likeRetry = 0;
                                                    self.likeIcon = '/common/images/vid_liked.png';
                                                    if (done) done(true);
                                                } else {
                                                    self.likeRetry = self.likeRetry + 1;
                                                    if (self.likeRetry <= 4) setTimeout(function() {
                                                        self.syncLike(done);
                                                    }, 1500);
                                                    else if (done) done(false);
                                                }
                                            },
                                            fail: function() {
                                                self.likeRetry = self.likeRetry + 1;
                                                if (self.likeRetry <= 4) setTimeout(function() {
                                                    self.syncLike(done);
                                                }, 1500);
                                                else if (done) done(false);
                                            }
                                        });
                                    });
                                });
                            },
                            toggleCoin () {
                                this.coinRetry = 0;
                                this.syncCoin(null);
                            },
                            syncCoin (done) {
                                var self = this;
                                self.getAuth(function(cookie, csrf) {
                                    if (!cookie || !csrf) {
                                        if (done) done(false);
                                        return;
                                    }
                                    _fetchbridge.default.fetch({
                                        url: 'https://api.bilibili.com/x/web-interface/coin/add',
                                        method: 'POST',
                                        data: 'bvid=' + self.bvid + '&multiply=1&csrf=' + csrf,
                                        header: {
                                            'Content-Type': 'application/x-www-form-urlencoded',
                                            Cookie: cookie,
                                            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:129.0) Gecko/20100101 Firefox/129.0',
                                            Referer: 'https://www.bilibili.com',
                                            Origin: 'https://www.bilibili.com',
                                            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                                            'Accept-Language': 'zh-CN,zh;q=0.8'
                                        },
                                        responseType: 'json',
                                        timeout: 45000,
                                        success: function(res) {
                                            var data = res.data;
                                            if ('string' == typeof data) data = JSON.parse(data);
                                            if (data && 0 === data.code) {
                                                self.coined = true;
                                                self.coinRetry = 0;
                                                self.coinIcon = '/common/images/vid_coined.png';
                                                if (done) done(true);
                                            } else if (data && 34005 === data.code) {
                                                self.coined = true;
                                                self.coinRetry = 0;
                                                self.coinIcon = '/common/images/vid_coined.png';
                                                if (done) done(true);
                                            } else {
                                                self.coinRetry = self.coinRetry + 1;
                                                if (self.coinRetry <= 4) setTimeout(function() {
                                                    self.syncCoin(done);
                                                }, 1500);
                                                else if (done) done(false);
                                            }
                                        },
                                        fail: function() {
                                            self.coinRetry = self.coinRetry + 1;
                                            if (self.coinRetry <= 4) setTimeout(function() {
                                                self.syncCoin(done);
                                            }, 1500);
                                            else if (done) done(false);
                                        }
                                    });
                                });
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
                                                    if (self.favRetry <= 2) setTimeout(function() {
                                                        self.syncFavorite(done);
                                                    }, 2000);
                                                    else if (done) done(false);
                                                    return;
                                                }
                                                self.addFavorite(cookie, csrf, mediaId, done);
                                            },
                                            fail: function() {
                                                self.favRetry = self.favRetry + 1;
                                                if (self.favRetry <= 2) setTimeout(function() {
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
                                        if (self.favRetry <= 2) setTimeout(function() {
                                            self.addFavorite(cookie, csrf, mediaId, done);
                                        }, 2000);
                                        else if (done) done(false);
                                    }
                                });
                            },
                            togglePause () {
                                this.isPaused = !this.isPaused;
                                if (this.isPaused) {
                                    this.pauseIcon = '/common/images/vid_pause_new.png';
                                    this.pauseLabel = '继续';
                                    this.clearFrameTimer();
                                    this.clearStallTimer();
                                } else {
                                    this.pauseIcon = '/common/images/vid_pause_new.png';
                                    this.pauseLabel = '暂停';
                                    this.swapWaiting = false;
                                    this.scheduleNextFrame(this.getSpeedDelay());
                                }
                            },
                            back () {
                                this.fullCleanup();
                                _system.default.back();
                            },
                            onBackPress () {
                                this.fullCleanup();
                                return false;
                            },
                            fullCleanup () {
                                if (this.serverSegmentCancel) {
                                    this.serverSegmentCancel();
                                    this.serverSegmentCancel = null;
                                }
                                this.clearFrameTimer();
                                this.clearStallTimer();
                                this.stopDanmakuScroll();
                                if (this.serverPollTimer) {
                                    clearInterval(this.serverPollTimer);
                                    this.serverPollTimer = null;
                                }
                                this.frameList = [];
                                this.frameIndex = 0;
                                this.playCount = 0;
                                this.spriteUrls = [];
                                this.indexList = [];
                                this.imgXLen = 10;
                                this.imgYLen = 10;
                                this.imgXSize = 160;
                                this.imgYSize = 90;
                                this.danmakuList = [];
                                this.danmakuIndex = 0;
                                this.activeDanmaku = [];
                                this.danmakuIdCounter = 0;
                                this.dmReleaseCounter = 0;
                                this.dmLoading = false;
                                this.isPaused = false;
                                this.progressWidth = 0;
                                this.framesReady = false;
                                this.pageReady = false;
                                this.resetBuffers('/common/images/icon.png');
                            },
                            onDestroy () {
                                this.fullCleanup();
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
                                        "fullscreen-player"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "fullscreen-frame-wrap"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fullscreen-img"
                                            ],
                                            src: function() {
                                                return _vm_.frame0;
                                            },
                                            alt: "blank",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.opacity0 + ";");
                                            },
                                            events: {
                                                complete: function(evt) {
                                                    return _vm_.onFrame0Complete(evt);
                                                },
                                                error: function(evt) {
                                                    return _vm_.onFrame0Error(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fullscreen-img"
                                            ],
                                            src: function() {
                                                return _vm_.frame1;
                                            },
                                            alt: "blank",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.opacity1 + ";");
                                            },
                                            events: {
                                                complete: function(evt) {
                                                    return _vm_.onFrame1Complete(evt);
                                                },
                                                error: function(evt) {
                                                    return _vm_.onFrame1Error(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fullscreen-img"
                                            ],
                                            src: function() {
                                                return _vm_.frame2;
                                            },
                                            alt: "blank",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.opacity2 + ";");
                                            },
                                            events: {
                                                complete: function(evt) {
                                                    return _vm_.onFrame2Complete(evt);
                                                },
                                                error: function(evt) {
                                                    return _vm_.onFrame2Error(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fullscreen-img"
                                            ],
                                            src: function() {
                                                return _vm_.frame3;
                                            },
                                            alt: "blank",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.opacity3 + ";");
                                            },
                                            events: {
                                                complete: function(evt) {
                                                    return _vm_.onFrame3Complete(evt);
                                                },
                                                error: function(evt) {
                                                    return _vm_.onFrame3Error(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fullscreen-img"
                                            ],
                                            src: function() {
                                                return _vm_.frame4;
                                            },
                                            alt: "blank",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.opacity4 + ";");
                                            },
                                            events: {
                                                complete: function(evt) {
                                                    return _vm_.onFrame4Complete(evt);
                                                },
                                                error: function(evt) {
                                                    return _vm_.onFrame4Error(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fullscreen-img"
                                            ],
                                            src: function() {
                                                return _vm_.frame5;
                                            },
                                            alt: "blank",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.opacity5 + ";");
                                            },
                                            events: {
                                                complete: function(evt) {
                                                    return _vm_.onFrame5Complete(evt);
                                                },
                                                error: function(evt) {
                                                    return _vm_.onFrame5Error(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fullscreen-img"
                                            ],
                                            src: function() {
                                                return _vm_.frame6;
                                            },
                                            alt: "blank",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.opacity6 + ";");
                                            },
                                            events: {
                                                complete: function(evt) {
                                                    return _vm_.onFrame6Complete(evt);
                                                },
                                                error: function(evt) {
                                                    return _vm_.onFrame6Error(evt);
                                                }
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fullscreen-img"
                                            ],
                                            src: function() {
                                                return _vm_.frame7;
                                            },
                                            alt: "blank",
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("opacity: " + _vm_.opacity7 + ";");
                                            },
                                            events: {
                                                complete: function(evt) {
                                                    return _vm_.onFrame7Complete(evt);
                                                },
                                                error: function(evt) {
                                                    return _vm_.onFrame7Error(evt);
                                                }
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.showDanmaku;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "danmaku-layer"
                                                ]
                                            }
                                        }, [
                                            aiot.__cf__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    exp: function() {
                                                        return _vm_.activeDanmaku;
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
                                                                "dm-item"
                                                            ],
                                                            style: function() {
                                                                return __webpack_require__.g.$translateStyle$("left: " + item.left + "px; top: " + item.top + "px;");
                                                            },
                                                            value: function() {
                                                                return item.text;
                                                            }
                                                        }
                                                    }, [])
                                                ];
                                            })
                                        ])
                                    ];
                                })
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "overlay-top"
                                    ]
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "back-icon"
                                        ],
                                        src: "/common/images/icon_back.jpg",
                                        events: {
                                            click: function(evt) {
                                                return _vm_.back(evt);
                                            }
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "speed-bar"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "speed-btn " + (0 === _vm_.speedIndex ? "speed-on" : "");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        events: {
                                            click: function(evt) {
                                                return _vm_.setSpeed0(evt);
                                            }
                                        },
                                        value: "0.75x"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "speed-btn " + (1 === _vm_.speedIndex ? "speed-on" : "");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        events: {
                                            click: function(evt) {
                                                return _vm_.setSpeed1(evt);
                                            }
                                        },
                                        value: "1x"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "speed-btn " + (2 === _vm_.speedIndex ? "speed-on" : "");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        events: {
                                            click: function(evt) {
                                                return _vm_.setSpeed2(evt);
                                            }
                                        },
                                        value: "2x"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "speed-btn " + (3 === _vm_.speedIndex ? "speed-on" : "");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        events: {
                                            click: function(evt) {
                                                return _vm_.setSpeed3(evt);
                                            }
                                        },
                                        value: "4x"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "dm-btn " + (_vm_.danmakuOn ? "dm-on" : "");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        events: {
                                            click: function(evt) {
                                                return _vm_.toggleDanmaku(evt);
                                            }
                                        },
                                        value: "弹幕"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "overlay-bottom"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "fs-info-bar"
                                        ]
                                    }
                                }, [
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.upName;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "fs-up-name"
                                                    ],
                                                    value: function() {
                                                        return "UP: " + _vm_.upName;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fs-action-row"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "fs-action-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.toggleLike(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "fs-action-icon"
                                                    ],
                                                    src: function() {
                                                        return _vm_.likeIcon;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "fs-action-count"
                                                    ],
                                                    value: function() {
                                                        return _vm_.likeCountText;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "fs-action-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.toggleCoin(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "fs-action-icon"
                                                    ],
                                                    src: function() {
                                                        return _vm_.coinIcon;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "fs-action-count"
                                                    ],
                                                    value: function() {
                                                        return _vm_.coinCountText;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "fs-action-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.toggleFavorite(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "fs-action-icon"
                                                    ],
                                                    src: function() {
                                                        return _vm_.favIcon;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "fs-action-count"
                                                    ],
                                                    value: function() {
                                                        return _vm_.favCountText;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "fs-progress-bar"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fs-progress-fill"
                                            ],
                                            style: function() {
                                                return __webpack_require__.g.$translateStyle$("width: " + _vm_.progressWidth + "px;");
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "fs-controls"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.togglePause(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fs-pause-icon"
                                            ],
                                            src: function() {
                                                return _vm_.pauseIcon;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "fs-pause-label"
                                            ],
                                            value: function() {
                                                return _vm_.pauseLabel;
                                            }
                                        }
                                    }, [])
                                ])
                            ])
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
