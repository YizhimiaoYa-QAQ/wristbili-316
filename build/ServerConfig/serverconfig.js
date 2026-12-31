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
                                alignItems: "center",
                                backgroundColor: "#000000",
                                paddingTop: "10px",
                                paddingRight: "10px",
                                paddingBottom: "10px",
                                paddingLeft: "10px",
                                overflow: "hidden"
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
                                height: "44px",
                                flexDirection: "row",
                                alignItems: "center"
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
                                borderRadius: "14px",
                                marginRight: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "header-title"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "22px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "8px",
                                borderRadius: "18px",
                                backgroundColor: "rgba(255, 255, 255, 0.12)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.1)",
                                borderRightColor: "rgba(255,255,255,0.1)",
                                borderBottomColor: "rgba(255,255,255,0.1)",
                                borderLeftColor: "rgba(255,255,255,0.1)",
                                flexDirection: "column",
                                paddingTop: "12px",
                                paddingRight: "12px",
                                paddingBottom: "12px",
                                paddingLeft: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-label"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.7)",
                                fontSize: "14px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "label-row"
                                ]
                            ],
                            {
                                width: "292px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "clear-btn"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "14px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "addr-box"
                                ]
                            ],
                            {
                                width: "292px",
                                height: "44px",
                                borderRadius: "10px",
                                backgroundColor: "rgba(0, 0, 0, 0.45)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.2)",
                                borderRightColor: "rgba(255,255,255,0.2)",
                                borderBottomColor: "rgba(255,255,255,0.2)",
                                borderLeftColor: "rgba(255,255,255,0.2)",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingTop: "0",
                                paddingRight: "8px",
                                paddingBottom: "0",
                                paddingLeft: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "addr-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "13px",
                                lines: 2
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-row"
                                ]
                            ],
                            {
                                width: "316px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-save"
                                ]
                            ],
                            {
                                width: "150px",
                                height: "44px",
                                borderRadius: "22px",
                                backgroundColor: "rgba(251, 114, 153, 0.5)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-test"
                                ]
                            ],
                            {
                                width: "150px",
                                height: "44px",
                                borderRadius: "22px",
                                backgroundColor: "rgba(255, 255, 255, 0.15)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "17px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-text"
                                ]
                            ],
                            {
                                width: "296px",
                                color: "rgba(255, 255, 255, 0.85)",
                                fontSize: "14px",
                                marginTop: "10px",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "8px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-row"
                                ]
                            ],
                            {
                                width: "316px",
                                flexDirection: "row",
                                justifyContent: "center",
                                marginBottom: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-key"
                                ]
                            ],
                            {
                                width: "29px",
                                height: "38px",
                                marginLeft: "1px",
                                marginRight: "1px",
                                borderRadius: "6px",
                                backgroundColor: "rgba(255, 255, 255, 0.16)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-key-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "15px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-macro"
                                ]
                            ],
                            {
                                width: "60px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-macro-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "11px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-fn"
                                ]
                            ],
                            {
                                width: "60px",
                                backgroundColor: "rgba(251, 114, 153, 0.35)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-fn-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "14px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "hint-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "12px",
                                borderRadius: "16px",
                                backgroundColor: "rgba(255, 255, 255, 0.06)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.08)",
                                borderRightColor: "rgba(255,255,255,0.08)",
                                borderBottomColor: "rgba(255,255,255,0.08)",
                                borderLeftColor: "rgba(255,255,255,0.08)",
                                flexDirection: "column",
                                paddingTop: "12px",
                                paddingRight: "12px",
                                paddingBottom: "12px",
                                paddingLeft: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "hint-title"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "16px",
                                fontWeight: "bold",
                                marginBottom: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "hint-line"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.6)",
                                fontSize: "13px",
                                marginTop: "4px"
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
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        var _segmentserver = _interopRequireDefault(__webpack_require__("./src/common/scripts/segmentserver.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        const DEFAULT_SERVER_ADDR = _segmentserver.default.defaultAddr;
                        var _default = exports.default = {
                            private: {
                                serverAddr: '',
                                displayText: '',
                                statusText: '',
                                kbShow: false,
                                kbRows: [
                                    [
                                        'a',
                                        'b',
                                        'c',
                                        'd',
                                        'e',
                                        'f',
                                        'g',
                                        'h',
                                        'i',
                                        'j'
                                    ],
                                    [
                                        'k',
                                        'l',
                                        'm',
                                        'n',
                                        'o',
                                        'p',
                                        'q',
                                        'r',
                                        's',
                                        't'
                                    ],
                                    [
                                        'u',
                                        'v',
                                        'w',
                                        'x',
                                        'y',
                                        'z',
                                        '.',
                                        ':',
                                        '/'
                                    ],
                                    [
                                        '0',
                                        '1',
                                        '2',
                                        '3',
                                        '4',
                                        '5',
                                        '6',
                                        '7',
                                        '8',
                                        '9'
                                    ],
                                    [
                                        '-',
                                        '_',
                                        '?',
                                        '=',
                                        '@',
                                        '#',
                                        '%',
                                        '&',
                                        '+',
                                        '~'
                                    ]
                                ]
                            },
                            onInit () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_server_addr',
                                    success: function(data) {
                                        self.serverAddr = data || DEFAULT_SERVER_ADDR;
                                        self.updateDisplay();
                                    },
                                    fail: function() {
                                        self.serverAddr = DEFAULT_SERVER_ADDR;
                                        self.updateDisplay();
                                    }
                                });
                            },
                            updateDisplay () {
                                var a = this.serverAddr || '';
                                this.displayText = a;
                            },
                            clearAddr () {
                                this.serverAddr = '';
                                this.statusText = '';
                            },
                            sanitizeAddr () {
                                var a = (this.serverAddr || '').replace(/\s/g, '');
                                var h1 = a.lastIndexOf('http://');
                                var h2 = a.lastIndexOf('https://');
                                var h = h1 > h2 ? h1 : h2;
                                if (h > 0) a = a.substring(h);
                                this.serverAddr = a;
                            },
                            showKb () {
                                this.kbShow = true;
                                this.statusText = '';
                            },
                            hideKb () {
                                this.kbShow = false;
                                this.updateDisplay();
                            },
                            onKey (val) {
                                if ('⌫' === val) {
                                    if (this.serverAddr.length > 0) this.serverAddr = this.serverAddr.substring(0, this.serverAddr.length - 1);
                                } else this.serverAddr = this.serverAddr + val;
                                this.updateDisplay();
                            },
                            normalizeBase (addr) {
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
                            serverUrl (addr, path) {
                                var base = this.normalizeBase(addr);
                                var key = this.serverKey(addr);
                                return base + path + (key ? '?' + key : '');
                            },
                            saveAddr () {
                                this.sanitizeAddr();
                                var addr = this.serverAddr || DEFAULT_SERVER_ADDR;
                                this.serverAddr = addr;
                                _system2.default.set({
                                    key: 'bili_server_addr',
                                    value: addr
                                });
                                this.statusText = '已保存: ' + addr;
                            },
                            testConn () {
                                this.sanitizeAddr();
                                var addr = this.serverAddr || DEFAULT_SERVER_ADDR;
                                this.serverAddr = addr;
                                _system2.default.set({
                                    key: 'bili_server_addr',
                                    value: addr
                                });
                                this.statusText = '正在直连测试...';
                                this.testRequest(addr, false);
                            },
                            testRequest (addr, useBridge) {
                                var self = this;
                                _fetchbridge.default.fetch({
                                    url: self.serverUrl(addr, '/api/health'),
                                    transport: useBridge ? 'bridge' : 'direct',
                                    responseType: 'text',
                                    timeout: 15000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                data = null;
                                            }
                                        }
                                        if (data && 'ok' === data.status) self.statusText = '连接成功 (' + (useBridge ? '手机网桥' : '手环直连') + ')';
                                        else self.statusText = '连接异常: ' + JSON.stringify(data || res.data).substring(0, 90);
                                    },
                                    fail: function(err) {
                                        if (!useBridge && 'ready' === _fetchbridge.default.getStatus()) {
                                            self.statusText = '直连失败，改走手机网桥...';
                                            self.testRequest(addr, true);
                                            return;
                                        }
                                        var detail = err && (err.message || void 0 !== err.code) ? (void 0 !== err.code ? err.code + ' ' : '') + (err.message || '') : JSON.stringify(err);
                                        self.statusText = '连接失败: ' + detail;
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
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "header-title"
                                        ],
                                        value: "服务器地址"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "input-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.showKb(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "label-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "input-label"
                                            ],
                                            value: "服务器地址（点击输入）"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "clear-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.clearAddr(evt);
                                                }
                                            },
                                            value: "清空"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "addr-box"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "addr-text"
                                            ],
                                            value: function() {
                                                return _vm_.serverAddr || "\u70B9\u51FB\u8F93\u5165\u670D\u52A1\u5668\u5730\u5740";
                                            }
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return !_vm_.kbShow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "btn-row"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "btn-save"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.saveAddr(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "btn-text"
                                                    ],
                                                    value: "保存"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "btn-test"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.testConn(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "btn-text"
                                                    ],
                                                    value: "测试连接"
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
                                        return _vm_.statusText && !_vm_.kbShow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "status-text"
                                            ],
                                            value: function() {
                                                return _vm_.statusText;
                                            }
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.kbShow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "kb"
                                            ]
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.kbRows;
                                                },
                                                key: "$idx",
                                                value: "row"
                                            }
                                        }, function($idx, row) {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-row"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__cf__({
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            exp: function() {
                                                                return row;
                                                            },
                                                            key: "$idx",
                                                            value: "k"
                                                        }
                                                    }, function($idx, k) {
                                                        return [
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "kb-key"
                                                                    ],
                                                                    events: {
                                                                        click: function(evt) {
                                                                            return _vm_.onKey(k, evt);
                                                                        }
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ce__("text", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        classList: [
                                                                            "kb-key-text"
                                                                        ],
                                                                        value: function() {
                                                                            return k;
                                                                        }
                                                                    }
                                                                }, [])
                                                            ])
                                                        ];
                                                    })
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "kb-row"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "kb-key",
                                                        "kb-macro"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.onKey("https://", evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-macro-text"
                                                        ],
                                                        value: "https://"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "kb-key",
                                                        "kb-macro"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.onKey("http://", evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-macro-text"
                                                        ],
                                                        value: "http://"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "kb-key",
                                                        "kb-fn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.onKey("\u232B", evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-fn-text"
                                                        ],
                                                        value: "⌫"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "kb-key",
                                                        "kb-fn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.hideKb(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-fn-text"
                                                        ],
                                                        value: "收起"
                                                    }
                                                }, [])
                                            ])
                                        ])
                                    ])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return !_vm_.kbShow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "hint-card"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-title"
                                                ],
                                                value: "使用说明"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-line"
                                                ],
                                                value: "1. 默认使用内置公网服务，可直接播放"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-line"
                                                ],
                                                value: "2. 同 Wi-Fi 可填 http://电脑IP:3000"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-line"
                                                ],
                                                value: "3. 服务器不可达会自动切换转码拆帧"
                                            }
                                        }, [])
                                    ])
                                ];
                            })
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
