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
                                flexDirection: "column",
                                alignItems: "center",
                                backgroundColor: "#000000",
                                backgroundImage: "/common/images/bg_pink.png",
                                backgroundSize: "120%",
                                backgroundPosition: "center -1px",
                                backgroundRepeat: "no-repeat",
                                paddingTop: "4px",
                                paddingRight: "12px",
                                paddingBottom: "4px",
                                paddingLeft: "12px"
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
                                width: "312px",
                                height: "38px",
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
                                width: "24px",
                                height: "24px",
                                borderRadius: "12px"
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
                                fontSize: "16px",
                                fontWeight: "bold",
                                marginLeft: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "player"
                                ]
                            ],
                            {
                                width: "312px",
                                height: "176px",
                                borderRadius: "20px",
                                backgroundColor: "#1a1a1a",
                                justifyContent: "flex-end",
                                flexDirection: "column",
                                marginTop: "2px",
                                overflow: "hidden",
                                position: "relative"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "player-frame"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "312px",
                                height: "176px",
                                borderRadius: "20px",
                                objectFit: "cover"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "fullscreen-label"
                                ]
                            ],
                            {
                                position: "absolute",
                                right: "8px",
                                bottom: "8px",
                                color: "#ffffff",
                                fontSize: "11px",
                                fontWeight: "bold",
                                backgroundColor: "rgba(0, 0, 0, 0.55)",
                                borderRadius: "12px",
                                paddingTop: "3px",
                                paddingRight: "10px",
                                paddingBottom: "3px",
                                paddingLeft: "10px",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.18)",
                                borderRightColor: "rgba(255,255,255,0.18)",
                                borderBottomColor: "rgba(255,255,255,0.18)",
                                borderLeftColor: "rgba(255,255,255,0.18)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "frame-count-text"
                                ]
                            ],
                            {
                                width: "312px",
                                color: "rgba(255, 255, 255, 0.6)",
                                fontSize: "11px",
                                textAlign: "center",
                                marginTop: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "title"
                                ]
                            ],
                            {
                                width: "312px",
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: "bold",
                                marginTop: "8px",
                                lines: 2,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "stat-row"
                                ]
                            ],
                            {
                                width: "312px",
                                flexDirection: "row",
                                marginTop: "4px",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "stat-text"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.6)",
                                fontSize: "11px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "up-link"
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
                                    "up-face"
                                ]
                            ],
                            {
                                width: "36px",
                                height: "36px",
                                borderRadius: "18px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "up-name"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.6)",
                                fontSize: "11px",
                                marginLeft: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "actions"
                                ]
                            ],
                            {
                                width: "312px",
                                height: "64px",
                                marginTop: "10px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "action-btn"
                                ]
                            ],
                            {
                                width: "58px",
                                height: "64px",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "rgba(0, 0, 0, 0.5)",
                                borderRadius: "16px",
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
                                    "action-icon-img"
                                ]
                            ],
                            {
                                width: "38px",
                                height: "38px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "action-count"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.7)",
                                fontSize: "10px",
                                marginTop: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "action-label"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.7)",
                                fontSize: "10px",
                                marginTop: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "progress-bar"
                                ]
                            ],
                            {
                                width: "312px",
                                height: "6px",
                                marginTop: "8px",
                                borderRadius: "3px",
                                backgroundColor: "rgba(255, 255, 255, 0.15)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "progress-fill"
                                ]
                            ],
                            {
                                height: "6px",
                                borderRadius: "3px",
                                backgroundColor: "#fb7299"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "pause-bar"
                                ]
                            ],
                            {
                                width: "312px",
                                height: "40px",
                                marginTop: "8px",
                                borderRadius: "20px",
                                backgroundColor: "rgba(0, 0, 0, 0.6)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)",
                                justifyContent: "center",
                                alignItems: "center",
                                flexDirection: "row"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "pause-bar-icon"
                                ]
                            ],
                            {
                                width: "20px",
                                height: "20px",
                                marginRight: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "pause-bar-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "15px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bottom-btns"
                                ]
                            ],
                            {
                                width: "312px",
                                flexDirection: "row",
                                marginTop: "10px",
                                justifyContent: "center",
                                gap: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "comment-btn"
                                ]
                            ],
                            {
                                flex: 1,
                                height: "40px",
                                borderRadius: "20px",
                                backgroundColor: "rgba(0, 0, 0, 0.6)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "comment-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "post-btn"
                                ]
                            ],
                            {
                                flex: 1,
                                height: "40px",
                                borderRadius: "20px",
                                backgroundColor: "rgba(0, 0, 0, 0.6)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "post-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "note"
                                ]
                            ],
                            {
                                width: "300px",
                                color: "rgba(255, 255, 255, 0.3)",
                                fontSize: "9px",
                                textAlign: "center",
                                marginTop: "6px"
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
                                title: '手环上看 B 站是什么体验？',
                                bvid: '',
                                cid: '',
                                aid: '',
                                stat: '12.6万播放',
                                viewText: '播放量',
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
                                videoUrl: '',
                                playerTip: '正在获取 B 站播放地址...',
                                playStatus: '准备中',
                                note: '正在连接 api.bilibili.com',
                                frameTimer: null,
                                frameIndex: 0,
                                frameList: [],
                                frameDelay: 33,
                                baseFrameDelay: 33,
                                serverFps: 0,
                                pendingSince: 0,
                                stableStreak: 0,
                                playCount: 0,
                                isPaused: false,
                                showPauseBtn: false,
                                pauseIcon: '/common/images/vid_pause_new.png',
                                pauseLabel: '暂停',
                                showProgressBar: false,
                                showFullscreenBtn: false,
                                playToken: 0,
                                showFrameInfo: false,
                                frameInfoText: '',
                                progressWidth: 0,
                                liked: false,
                                coined: false,
                                faved: false,
                                likedText: '点赞',
                                coinText: '投币',
                                favText: '收藏',
                                likeIcon: '/common/images/vid_like.png',
                                coinIcon: '/common/images/vid_coin.png',
                                favIcon: '/common/images/vid_star.png',
                                likeCountText: '0',
                                coinCountText: '0',
                                favCountText: '0',
                                likeRetry: 0,
                                coinRetry: 0,
                                favRetry: 0,
                                canPost: false,
                                upName: '正在读取 UP 主',
                                upFace: '/common/images/icon.png',
                                upMid: '',
                                followed: false,
                                followText: '关注',
                                aiText: '',
                                desc: '',
                                useFrameMode: false,
                                useTranscodeMode: false,
                                useServerMode: false,
                                serverAddr: '',
                                serverSessionId: '',
                                serverPollTimer: null,
                                serverSegmentCancel: null,
                                transcodeQuality: 'standard',
                                offline: 'false',
                                c1User: '',
                                c1Text: '',
                                c2User: '',
                                c2Text: '',
                                c3User: '',
                                c3Text: '',
                                spriteUrls: [],
                                imgXLen: 10,
                                imgYLen: 10,
                                imgXSize: 160,
                                imgYSize: 90,
                                indexList: [],
                                pageReady: false,
                                framesReady: false
                            },
                            onInit () {
                                if ('' === this.title) this.title = '手环上看 B 站是什么体验？';
                                this.showStaticFrame(this.buildStandardCoverUrl(this.pic) || '/common/images/icon.png');
                                this.checkLogin();
                                if ('true' === this.offline) this.loadOfflineData();
                                else this.loadPlaySource();
                            },
                            onReady () {
                                this.pageReady = true;
                                this.tryStartPlayback();
                            },
                            onShow () {
                                this.applyKeepScreenOn();
                                if (this.frameList.length > 1 && !this.isPaused && this.frameIndex >= 0 && !this.frameTimer) this.scheduleNextFrame(this.getFrameInterval());
                                if (!this._shown) {
                                    this._shown = true;
                                    return;
                                }
                                if (this.bvid && 0 === this.frameList.length && !this.framesReady) {
                                    this.pageReady = true;
                                    this.showStaticFrame(this.buildStandardCoverUrl(this.pic) || '/common/images/icon.png');
                                    this.showFullscreenBtn = false;
                                    if ('true' === this.offline) this.loadOfflineData();
                                    else this.loadPlaySource();
                                }
                            },
                            onHide () {
                                this.clearFrameTimer();
                                this.clearStallTimer();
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
                                    this.startFramePlayback();
                                }
                            },
                            loadOfflineData () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_offline_' + this.bvid,
                                    success: function(data) {
                                        if (!data) {
                                            self.offline = 'false';
                                            self.loadPlaySource();
                                            return;
                                        }
                                        var cached = {};
                                        try {
                                            cached = JSON.parse(data);
                                        } catch (e) {
                                            self.offline = 'false';
                                            self.loadPlaySource();
                                            return;
                                        }
                                        if (!cached.frameList || 0 === cached.frameList.length) {
                                            self.offline = 'false';
                                            self.loadPlaySource();
                                            return;
                                        }
                                        self.cid = cached.cid || '';
                                        self.aid = cached.aid || '';
                                        self.title = cached.title || self.title;
                                        self.pic = cached.pic || self.pic;
                                        self.upName = cached.upName || self.upName;
                                        self.upFace = cached.upFace || self.upFace;
                                        self.upMid = cached.upMid || '';
                                        self.stat = cached.stat || self.stat;
                                        self.spriteUrls = cached.spriteUrls || [];
                                        self.imgXLen = cached.imgXLen || 10;
                                        self.imgYLen = cached.imgYLen || 10;
                                        self.imgXSize = cached.imgXSize || 160;
                                        self.imgYSize = cached.imgYSize || 90;
                                        self.indexList = cached.indexList || [];
                                        self.transcodeQuality = cached.transcodeQuality || 'standard';
                                        self.frameList = cached.frameList;
                                        self.frameInfoText = '离线 ' + cached.frameList.length + ' 帧';
                                        self.showFrameInfo = true;
                                        self.showProgressBar = true;
                                        self.showPauseBtn = true;
                                        self.isPaused = false;
                                        self.pauseIcon = '/common/images/vid_pause_new.png';
                                        self.pauseLabel = '暂停';
                                        self.progressWidth = 0;
                                        self.showStaticFrame(self.buildStandardCoverUrl(self.pic) || '/common/images/icon.png');
                                        self.framesReady = true;
                                        self.tryStartPlayback();
                                    },
                                    fail: function() {
                                        self.offline = 'false';
                                        self.loadPlaySource();
                                    }
                                });
                            },
                            loadPlaySource () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_playsource',
                                    success: function(data) {
                                        if ('cover' === data) {
                                            self.useFrameMode = false;
                                            self.useTranscodeMode = false;
                                            self.useServerMode = false;
                                        } else if ('transcode' === data) {
                                            self.useFrameMode = false;
                                            self.useTranscodeMode = true;
                                            self.useServerMode = false;
                                        } else {
                                            self.useFrameMode = false;
                                            self.useTranscodeMode = false;
                                            self.useServerMode = true;
                                        }
                                        _system2.default.get({
                                            key: 'bili_transcode_quality',
                                            success: function(q) {
                                                if ('120p' === q || '480p' === q || '1080p' === q) self.transcodeQuality = q;
                                                else self.transcodeQuality = 'standard';
                                                self.prepareVideo();
                                            },
                                            fail: function() {
                                                self.transcodeQuality = 'standard';
                                                self.prepareVideo();
                                            }
                                        });
                                    },
                                    fail: function() {
                                        self.useFrameMode = false;
                                        self.useTranscodeMode = false;
                                        self.useServerMode = true;
                                        self.transcodeQuality = 'standard';
                                        self.prepareVideo();
                                    }
                                });
                            },
                            checkLogin () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_cookie',
                                    success: function(data) {
                                        self.canPost = !!(data && data.length > 10);
                                    },
                                    fail: function() {
                                        self.canPost = false;
                                    }
                                });
                            },
                            prepareVideo () {
                                if (!this.bvid) return;
                                var self = this;
                                if (this.cid) {
                                    if (this.useServerMode) return void this.loadAidInfo(function() {
                                        self.ensurePlayUrl(function() {
                                            self.loadServerFrames();
                                        });
                                    });
                                    this.applyPlayMode();
                                    this.loadPlayUrl();
                                    this.loadAidInfo();
                                    return;
                                }
                                this.loadViewInfo();
                            },
                            loadViewInfo () {
                                var self = this;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/view?bvid=' + this.bvid,
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                data = null;
                                            }
                                        }
                                        if (data && data.data) {
                                            self.aid = data.data.aid ? '' + data.data.aid : '';
                                            self.cid = data.data.cid ? '' + data.data.cid : '';
                                            self.pic = data.data.pic || self.pic;
                                            self.showStaticFrame(self.buildStandardCoverUrl(self.pic) || '/common/images/icon.png');
                                            self.applyOwner(data.data.owner);
                                            self.applyStat(data.data.stat);
                                            self.desc = data.data.desc || '';
                                            if (!self.title || '手环上看 B 站是什么体验？' === self.title) self.title = data.data.title || self.title;
                                            if (self.useServerMode) self.ensurePlayUrl(function() {
                                                self.loadServerFrames();
                                            });
                                            else {
                                                self.applyPlayMode();
                                                self.loadPlayUrl();
                                            }
                                            self.loadCommentsForCache();
                                        }
                                    },
                                    fail: function() {}
                                });
                            },
                            loadAidInfo (cb) {
                                var self = this;
                                var done = function() {
                                    if (cb) {
                                        cb();
                                        cb = null;
                                    }
                                };
                                if (!this.bvid || this.aid) return void done();
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/view?bvid=' + this.bvid,
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                data = null;
                                            }
                                        }
                                        if (data && data.data) {
                                            self.aid = data.data.aid ? '' + data.data.aid : '';
                                            if (!self.cid) self.cid = data.data.cid ? '' + data.data.cid : '';
                                            if (data.data.pic) self.pic = data.data.pic;
                                            self.applyOwner(data.data.owner);
                                            self.applyStat(data.data.stat);
                                        }
                                        done();
                                    },
                                    fail: function() {
                                        done();
                                    }
                                });
                            },
                            cleanImageUrl (url) {
                                if (!url) return '';
                                if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) url = 'https:' + url;
                                if (url.indexOf('@') > 0) url = url.split('@')[0];
                                return url;
                            },
                            buildStandardCoverUrl (url) {
                                var cover = this.cleanImageUrl(url);
                                if (!cover) return '';
                                if (cover.indexOf('hdslb.com') > 0 || cover.indexOf('biliimg.com') > 0) return cover + '@312w_176h_1e_1c.jpg';
                                return cover;
                            },
                            applyOwner (owner) {
                                if (!owner) return;
                                this.upName = owner.name || 'UP 主';
                                this.upMid = owner.mid ? '' + owner.mid : '';
                                var face = this.cleanImageUrl(owner.face || '');
                                if (face) {
                                    if (face.indexOf('hdslb.com') > 0 || face.indexOf('biliimg.com') > 0) face += '@48w_48h_1e_1c.jpg';
                                    this.upFace = face;
                                }
                            },
                            formatView (view) {
                                if (!view) return '0播放';
                                if (view > 100000000) return (view / 100000000).toFixed(1) + '亿播放';
                                if (view > 10000) return (view / 10000).toFixed(1) + '万播放';
                                return view + '播放';
                            },
                            formatActionNum (num) {
                                if (!num) return '0';
                                if (num > 10000) return (num / 10000).toFixed(1) + '万';
                                return '' + num;
                            },
                            applyStat (stat) {
                                if (!stat) return;
                                var text = this.formatView(stat.view || 0);
                                this.stat = text;
                                this.viewText = text;
                                this.likeCountText = this.formatActionNum(stat.like || 0);
                                this.coinCountText = this.formatActionNum(stat.coin || 0);
                                this.favCountText = this.formatActionNum(stat.favorite || 0);
                            },
                            buildCoverFrameList () {
                                var frames = [];
                                var cover = this.cleanImageUrl(this.pic);
                                var crops = [
                                    '624w_420h_1e_1c.jpg',
                                    '624w_420h_1e_2c.jpg',
                                    '624w_420h_1e_3c.jpg',
                                    '624w_420h_2e_1c.jpg',
                                    '624w_420h_2e_2c.jpg',
                                    '624w_420h_2e_3c.jpg',
                                    '480w_320h_1e_1c.jpg',
                                    '480w_320h_1e_2c.jpg',
                                    '480w_320h_1e_3c.jpg',
                                    '312w_175h_0e_0c.jpg',
                                    '300w_210h_1e_1c.jpg',
                                    '300w_210h_1e_2c.jpg',
                                    '300w_210h_1e_3c.jpg',
                                    '260w_176h_1e_1c.jpg',
                                    '260w_176h_1e_2c.jpg',
                                    '260w_176h_1e_3c.jpg',
                                    '240w_162h_1e_1c.jpg',
                                    '240w_162h_1e_2c.jpg',
                                    '240w_162h_1e_3c.jpg',
                                    '208w_140h_1e_1c.jpg',
                                    '208w_140h_1e_2c.jpg',
                                    '208w_140h_1e_3c.jpg',
                                    '180w_120h_1e_1c.jpg',
                                    '180w_120h_1e_2c.jpg',
                                    '180w_120h_1e_3c.jpg',
                                    '160w_108h_1e_1c.jpg',
                                    '160w_108h_1e_2c.jpg'
                                ];
                                var i = 0;
                                if (cover.indexOf('hdslb.com') > 0 || cover.indexOf('biliimg.com') > 0) {
                                    for(i = 0; i < crops.length; i++)frames.push(cover + '@' + crops[i]);
                                }
                                this.frameList = frames;
                                this.frameInfoText = '图片帧 ' + frames.length + ' 帧';
                                this.showFrameInfo = true;
                                this.showProgressBar = true;
                                this.showPauseBtn = true;
                                this.isPaused = false;
                                this.pauseIcon = '/common/images/vid_pause_new.png';
                                this.pauseLabel = '暂停';
                                this.progressWidth = 0;
                                this.framesReady = true;
                                this.tryStartPlayback();
                            },
                            applyPlayMode () {
                                if (this.useServerMode) this.loadServerFrames();
                                else if (this.useTranscodeMode) this.loadVideoShot();
                                else if (this.useFrameMode) this.buildCoverFrameList();
                                else this.showCoverOnly();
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
                                this.frameInfoText = msg + '，已自动切换转码拆帧';
                                this.showFrameInfo = true;
                                this.loadVideoShot();
                            },
                            loadServerFrames () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_server_addr',
                                    success: function(data) {
                                        var addr = '';
                                        if (data && data.replace(/\s/g, '').length > 0) addr = self.normalizeServerBase(data);
                                        self.startWithServerAddr(addr || DEFAULT_SERVER_ADDR);
                                    },
                                    fail: function() {
                                        self.startWithServerAddr(DEFAULT_SERVER_ADDR);
                                    }
                                });
                            },
                            startWithServerAddr (addr) {
                                this.serverAddr = addr;
                                if (_segmentserver.default.isSegmentServer(addr)) return void this.startServerSegments(addr);
                                this.fetchServerFrames(addr, 0);
                            },
                            startServerSegments (addr) {
                                var self = this;
                                if (this.serverSegmentCancel) this.serverSegmentCancel();
                                this.showFrameInfo = true;
                                this.serverSegmentCancel = _segmentserver.default.start({
                                    addr: addr,
                                    bvid: this.bvid,
                                    cid: this.cid,
                                    videoUrl: this.videoUrl,
                                    status: function(text) {
                                        self.frameInfoText = text;
                                    },
                                    cachedProgress: function(done, total) {
                                        self.frameInfoText = done >= total ? '自有服务器 · ' + total + ' 帧' : '正在缓存视频帧 ' + done + '/' + total;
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
                                            self.frameInfoText = '服务器 GIF · 正在播放';
                                            self.showFrameInfo = true;
                                            self.showProgressBar = false;
                                            self.showPauseBtn = false;
                                            self.showFullscreenBtn = true;
                                            self.framesReady = false;
                                            console.log('[GIF] start url=' + result.gifUrl);
                                            return;
                                        }
                                        self.frameList = result.frameList;
                                        self.applyServerFps(result.fps || 4);
                                        self.frameIndex = 0;
                                        self.frameInfoText = '自有服务器 · ' + result.total + ' 帧';
                                        self.showFrameInfo = true;
                                        self.showProgressBar = true;
                                        self.showPauseBtn = true;
                                        self.framesReady = true;
                                        self.tryStartPlayback();
                                        console.log('[FRAME] start frames=' + result.total + ' delay=' + self.frameDelay);
                                    },
                                    fail: function(err) {
                                        self.serverSegmentCancel = null;
                                        var next = _segmentserver.default.nextAddr(addr);
                                        if (next) {
                                            self.frameInfoText = '主线路失败，切换备用自有服务器...';
                                            self.startServerSegments(next);
                                        } else self.fallbackToTranscode('自有服务器连接失败 ' + err);
                                    }
                                });
                            },
                            fetchServerFrames (addr, attempt) {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_cookie',
                                    success: function(cookie) {
                                        self.requestFrames(addr, cookie || '', attempt);
                                    },
                                    fail: function() {
                                        self.requestFrames(addr, '', attempt);
                                    }
                                });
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
                            serverErrorText (err) {
                                if (!err) return '';
                                if ('string' == typeof err) return err.substring(0, 60);
                                var code = void 0 !== err.code ? err.code : void 0 !== err.status ? err.status : '';
                                var msg = err.message || err.msg || '';
                                if (!code && !msg) {
                                    try {
                                        msg = JSON.stringify(err);
                                    } catch (e) {
                                        msg = '';
                                    }
                                }
                                return ('' !== code ? '[' + code + '] ' : '') + msg;
                            },
                            requestFrames (addr, cookie, attempt) {
                                var self = this;
                                var useGet = attempt >= 2;
                                var form = this.framesQuery(cookie);
                                var url = this.serverUrl(addr, '/api/frames', useGet ? form : '');
                                console.log('[SRV] req ' + (useGet ? 'GET ' : 'POST ') + url);
                                this.frameInfoText = attempt > 0 ? '正在重试连接服务器...' : '正在连接服务器...';
                                this.showFrameInfo = true;
                                this.serverFetch({
                                    url: url,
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
                                        console.log('[SRV] ok ' + JSON.stringify(data).substring(0, 160));
                                        if (data && data.sessionId) {
                                            self.serverSessionId = data.sessionId;
                                            if (data.fps) self.serverFps = data.fps;
                                            if ('ready' === data.status && data.frames && data.frames.length > 0) self.buildServerFrameList(addr, data.frames, data.sessionId, data.fps);
                                            else {
                                                self.frameInfoText = '服务器解码中...';
                                                self.pollServerStatus(addr, data.sessionId);
                                            }
                                        } else if (attempt < 2) {
                                            self.frameInfoText = '服务器返回异常，重试中...';
                                            setTimeout(function() {
                                                self.requestFrames(addr, cookie, attempt + 1);
                                            }, 1200);
                                        } else self.fallbackToTranscode('服务器返回异常 ' + self.serverErrorText(data || res));
                                    },
                                    fail: function(err) {
                                        var detail = self.serverErrorText(err);
                                        console.log('[SRV] fail ' + detail);
                                        if (attempt < 2) {
                                            self.frameInfoText = '连接失败，正在重试... ' + detail;
                                            setTimeout(function() {
                                                self.requestFrames(addr, cookie, attempt + 1);
                                            }, 1500);
                                        } else self.fallbackToTranscode('服务器连接失败 ' + detail);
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
                                                if (data.fps) self.serverFps = data.fps;
                                                self.buildServerFrameList(addr, data.frames, sessionId, data.fps);
                                            } else if (data && 'error' === data.status) {
                                                clearInterval(self.serverPollTimer);
                                                self.serverPollTimer = null;
                                                self.fallbackToTranscode('服务器解码失败 ' + (data.error || ''));
                                            } else self.frameInfoText = '服务器解码中... ' + (data && data.decodedFrames || 0) + '帧';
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
                                this.showFrameInfo = true;
                                this.showProgressBar = true;
                                this.showPauseBtn = true;
                                this.isPaused = false;
                                this.pauseIcon = '/common/images/vid_pause_new.png';
                                this.pauseLabel = '暂停';
                                this.progressWidth = 0;
                                this.framesReady = false;
                                function begin(list, text) {
                                    self.frameList = list;
                                    self.frameInfoText = text;
                                    self.framesReady = true;
                                    self.tryStartPlayback();
                                }
                                if (!sessionId) return void begin(frameList, '服务器 ' + frameList.length + ' 帧');
                                begin(frameList, '服务器 ' + frameList.length + ' 帧');
                            },
                            loadVideoShot () {
                                var self = this;
                                if (!this.cid) return void this.showCoverOnly();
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
                                                self.buildTranscodeFrames();
                                                return;
                                            }
                                        }
                                        self.showCoverOnly();
                                    },
                                    fail: function() {
                                        self.showCoverOnly();
                                    }
                                });
                            },
                            buildTranscodeFrames () {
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
                                if (0 === frameList.length) return void this.showCoverOnly();
                                this.frameList = frameList;
                                this.frameDelay = 33;
                                this.baseFrameDelay = 33;
                                this.frameInfoText = '转码 ' + frameList.length + ' 帧';
                                this.showFrameInfo = true;
                                this.showProgressBar = true;
                                this.showPauseBtn = true;
                                this.isPaused = false;
                                this.pauseIcon = '/common/images/vid_pause_new.png';
                                this.pauseLabel = '暂停';
                                this.progressWidth = 0;
                                this.framesReady = true;
                                this.tryStartPlayback();
                            },
                            showCoverOnly () {
                                var cover = this.buildStandardCoverUrl(this.pic);
                                this.showStaticFrame(cover || '/common/images/icon.png');
                                this.frameList = [];
                                this.frameIndex = 0;
                                this.playCount = 0;
                                this.showProgressBar = false;
                                this.showFullscreenBtn = false;
                                this.showFrameInfo = false;
                                this.isPaused = false;
                                this.progressWidth = 0;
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
                                this.playToken = this.playToken + 1;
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
                            getFrameInterval () {
                                var delay = this.frameDelay || 33;
                                if (delay < 16) delay = 16;
                                return delay;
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
                            swapToSlot (slot) {
                                var s = this._slots[slot];
                                if (!s || s.frameIdx < 0 || this.isPaused) return;
                                var oldFront = this.frontSlot;
                                var now = Date.now();
                                if (this.pendingSince) {
                                    var waited = now - this.pendingSince;
                                    var target = this.getFrameInterval();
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
                                    this.scheduleNextFrame(this.getFrameInterval());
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
                                var stallMs = Math.max(500, Math.min(3000, Math.round(this.getFrameInterval() * 5)));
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
                            startFramePlayback () {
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
                                this.showFullscreenBtn = true;
                                this.updateProgress();
                                console.log('[PLAY] start frames=' + this.frameList.length + ' delay=' + this.frameDelay);
                                var token = this.playToken + 1;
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
                                    self.scheduleNextFrame(self.getFrameInterval());
                                }, 400);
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
                                    this.scheduleNextFrame(this.getFrameInterval());
                                }
                            },
                            updateProgress () {
                                if (0 === this.frameList.length || this.frameIndex < 0) {
                                    this.progressWidth = 0;
                                    return;
                                }
                                var pct = this.frameIndex / this.frameList.length;
                                this.progressWidth = Math.round(312 * pct);
                            },
                            loadPlayUrl () {
                                this.ensurePlayUrl(function() {});
                            },
                            ensurePlayUrl (cb) {
                                var self = this;
                                if (this.videoUrl) return void cb(this.videoUrl);
                                if (!this.cid) return void this.loadAidInfo(function() {
                                    self.requestPlayUrl(cb);
                                });
                                this.requestPlayUrl(cb);
                            },
                            requestPlayUrl (cb) {
                                var self = this;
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
                                                if (data && 0 === data.code) {
                                                    self.liked = true;
                                                    self.likeRetry = 0;
                                                    self.likeIcon = '/common/images/vid_liked.png';
                                                    if (done) done(true);
                                                } else if (data && 65006 === data.code) {
                                                    self.liked = true;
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
                                            if ('string' == typeof data) {
                                                try {
                                                    data = JSON.parse(data);
                                                } catch (e) {
                                                    data = null;
                                                }
                                            }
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
                            loadAiSummary () {
                                _system.default.push({
                                    uri: '/aisummary',
                                    params: {
                                        bvid: this.bvid,
                                        cid: this.cid,
                                        title: this.title,
                                        upName: this.upName,
                                        upMid: this.upMid,
                                        pic: this.pic,
                                        desc: this.desc
                                    }
                                });
                            },
                            openUpHome () {
                                if (!this.upMid) return;
                                _system.default.push({
                                    uri: '/uphome',
                                    params: {
                                        mid: this.upMid,
                                        name: this.upName,
                                        face: this.upFace
                                    }
                                });
                            },
                            showQrCode () {
                                if (!this.bvid) return;
                                _system.default.push({
                                    uri: '/watchonphone',
                                    params: {
                                        type: 'video',
                                        id: this.bvid
                                    }
                                });
                            },
                            goFullscreen () {
                                if (!this.bvid) return;
                                _system.default.push({
                                    uri: '/fullscreen',
                                    params: {
                                        bvid: this.bvid,
                                        cid: this.cid,
                                        aid: this.aid,
                                        videoUrl: this.videoUrl || '',
                                        title: this.title,
                                        pic: this.pic,
                                        offline: this.offline,
                                        upName: this.upName,
                                        likeCountText: this.likeCountText,
                                        coinCountText: this.coinCountText,
                                        favCountText: this.favCountText,
                                        likeIcon: this.likeIcon,
                                        coinIcon: this.coinIcon,
                                        favIcon: this.favIcon,
                                        serverMode: this.useServerMode,
                                        serverAddr: this.serverAddr
                                    }
                                });
                            },
                            toggleFollow () {
                                var self = this;
                                if (!this.upMid) return;
                                this.getAuth(function(cookie, csrf) {
                                    if (!cookie || !csrf) return;
                                    _fetchbridge.default.fetch({
                                        url: 'https://api.bilibili.com/x/relation/modify',
                                        method: 'POST',
                                        data: 'fid=' + self.upMid + '&act=1&re_src=11&csrf=' + csrf,
                                        header: {
                                            'Content-Type': 'application/x-www-form-urlencoded',
                                            Cookie: cookie,
                                            'User-Agent': 'Mozilla/5.0',
                                            Referer: 'https://space.bilibili.com/' + self.upMid
                                        },
                                        responseType: 'json',
                                        success: function(res) {
                                            var data = res.data;
                                            if ('string' == typeof data) {
                                                try {
                                                    data = JSON.parse(data);
                                                } catch (e) {
                                                    data = null;
                                                }
                                            }
                                            if (data && 0 === data.code) self.followed = true;
                                        },
                                        fail: function() {}
                                    });
                                });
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
                            tripleAction () {
                                var self = this;
                                this.syncLike(function() {
                                    self.syncCoin(function() {
                                        self.syncFavorite(function() {});
                                    });
                                });
                            },
                            goComments () {
                                _system.default.push({
                                    uri: '/comments',
                                    params: {
                                        bvid: this.bvid,
                                        title: this.title
                                    }
                                });
                            },
                            goPostComment () {
                                _system.default.push({
                                    uri: '/postcomment',
                                    params: {
                                        bvid: this.bvid,
                                        title: this.title
                                    }
                                });
                            },
                            loadCommentsForCache () {
                                var self = this;
                                if (!this.aid) return;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/v2/reply?type=1&oid=' + this.aid + '&sort=1&ps=3&pn=1',
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        var list = [];
                                        if (data && data.data && data.data.replies) list = data.data.replies;
                                        else if (data && data.replies) list = data.replies;
                                        if (list && list.length > 0) {
                                            var i = 0;
                                            for(i = 0; i < list.length && i < 3; i++){
                                                var item = list[i];
                                                var n = i + 1;
                                                var member = item.member || {};
                                                self['c' + n + 'User'] = member.uname || '用户';
                                                self['c' + n + 'Text'] = item.content && item.content.message ? item.content.message.substring(0, 40) : '';
                                            }
                                        }
                                    },
                                    fail: function() {}
                                });
                            },
                            addToWatchLater () {
                                var self = this;
                                if (!this.bvid) return;
                                var item = {
                                    bvid: this.bvid,
                                    title: this.title || 'B站视频',
                                    pic: this.pic || '/common/images/icon.png',
                                    upName: this.upName || 'UP主',
                                    upFace: this.upFace || '/common/images/icon.png',
                                    upMid: this.upMid || '',
                                    c1User: this.c1User || '',
                                    c1Text: this.c1Text || '',
                                    c2User: this.c2User || '',
                                    c2Text: this.c2Text || '',
                                    c3User: this.c3User || '',
                                    c3Text: this.c3Text || ''
                                };
                                _system2.default.get({
                                    key: 'bili_watchlater',
                                    success: function(data) {
                                        var list = [];
                                        try {
                                            list = JSON.parse(data || '[]');
                                        } catch (e) {
                                            list = [];
                                        }
                                        if (!Array.isArray(list)) list = [];
                                        var exists = false;
                                        var i = 0;
                                        for(i = 0; i < list.length; i++)if (list[i] && list[i].bvid === self.bvid) {
                                            exists = true;
                                            break;
                                        }
                                        if (exists) return;
                                        list.unshift(item);
                                        if (list.length > 30) list = list.slice(0, 30);
                                        _system2.default.set({
                                            key: 'bili_watchlater',
                                            value: JSON.stringify(list)
                                        });
                                        _system.default.push({
                                            uri: '/downloadprogress',
                                            params: {
                                                bvid: self.bvid,
                                                cid: self.cid || '',
                                                title: self.title || 'B站视频',
                                                pic: self.pic || '/common/images/icon.png',
                                                upName: self.upName || 'UP主',
                                                upFace: self.upFace || '/common/images/icon.png',
                                                upMid: self.upMid || '',
                                                stat: self.stat || ''
                                            }
                                        });
                                    },
                                    fail: function() {
                                        _system2.default.set({
                                            key: 'bili_watchlater',
                                            value: JSON.stringify([
                                                item
                                            ])
                                        });
                                        _system.default.push({
                                            uri: '/downloadprogress',
                                            params: {
                                                bvid: self.bvid,
                                                cid: self.cid || '',
                                                title: self.title || 'B站视频',
                                                pic: self.pic || '/common/images/icon.png',
                                                upName: self.upName || 'UP主',
                                                upFace: self.upFace || '/common/images/icon.png',
                                                upMid: self.upMid || '',
                                                stat: self.stat || ''
                                            }
                                        });
                                    }
                                });
                            },
                            saveOfflineData () {
                                if (0 === this.frameList.length) return;
                                var offlineData = {
                                    bvid: this.bvid,
                                    cid: this.cid,
                                    aid: this.aid,
                                    title: this.title,
                                    pic: this.pic,
                                    upName: this.upName,
                                    upFace: this.upFace,
                                    upMid: this.upMid,
                                    stat: this.stat,
                                    frameList: this.frameList,
                                    spriteUrls: this.spriteUrls,
                                    imgXLen: this.imgXLen,
                                    imgYLen: this.imgYLen,
                                    imgXSize: this.imgXSize,
                                    imgYSize: this.imgYSize,
                                    indexList: this.indexList,
                                    transcodeQuality: this.transcodeQuality,
                                    timestamp: Date.now()
                                };
                                _system2.default.set({
                                    key: 'bili_offline_' + this.bvid,
                                    value: JSON.stringify(offlineData),
                                    success: function() {},
                                    fail: function() {}
                                });
                            },
                            cleanupPlayback () {
                                this.playToken = this.playToken + 1;
                                this.clearFrameTimer();
                                this.clearStallTimer();
                                if (this.serverPollTimer) {
                                    clearInterval(this.serverPollTimer);
                                    this.serverPollTimer = null;
                                }
                                if (this.serverSegmentCancel) {
                                    this.serverSegmentCancel();
                                    this.serverSegmentCancel = null;
                                }
                                this.frameList = [];
                                this.frameIndex = 0;
                                this.playCount = 0;
                                this.isPaused = false;
                                this.showPauseBtn = false;
                                this.showProgressBar = false;
                                this.showFullscreenBtn = false;
                                this.showFrameInfo = false;
                                this.progressWidth = 0;
                                this.spriteUrls = [];
                                this.indexList = [];
                                this.imgXLen = 10;
                                this.imgYLen = 10;
                                this.imgXSize = 160;
                                this.imgYSize = 90;
                                this.framesReady = false;
                                this.pageReady = false;
                                this.resetBuffers('/common/images/icon.png');
                                this.frameErrorCount = 0;
                                this.bvid = '';
                                this.cid = '';
                                this.aid = '';
                                this.videoUrl = '';
                                this.title = '';
                                this.pic = '/common/images/icon.png';
                                this.desc = '';
                                this.upName = '';
                                this.upFace = '/common/images/icon.png';
                                this.upMid = '';
                                this.stat = '';
                                this.offline = 'false';
                                _system2.default.get({
                                    key: 'bili_keep_screen_on',
                                    success: function(data) {
                                        if ('true' !== data) _system3.default.setKeepScreenOn({
                                            keepScreenOn: false,
                                            success: function() {},
                                            fail: function() {}
                                        });
                                    },
                                    fail: function() {}
                                });
                            },
                            back () {
                                this.cleanupPlayback();
                                _system.default.back();
                            },
                            onBackPress () {
                                this.cleanupPlayback();
                                _system.default.back();
                                return true;
                            },
                            onDestroy () {
                                this.cleanupPlayback();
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
                                        value: "视频"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "player"
                                    ]
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "player-frame"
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
                                            "player-frame"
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
                                            "player-frame"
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
                                            "player-frame"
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
                                            "player-frame"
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
                                            "player-frame"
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
                                            "player-frame"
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
                                            "player-frame"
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
                                }, []),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.showFullscreenBtn;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "fullscreen-label"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goFullscreen(evt);
                                                    }
                                                },
                                                value: "全屏"
                                            }
                                        }, [])
                                    ];
                                })
                            ]),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "title"
                                    ],
                                    value: function() {
                                        return _vm_.title;
                                    }
                                }
                            }, []),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "stat-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "stat-text"
                                        ],
                                        value: function() {
                                            return "▶ " + _vm_.stat;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "up-link"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.openUpHome(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "up-face"
                                            ],
                                            src: function() {
                                                return _vm_.upFace;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "up-name"
                                            ],
                                            value: function() {
                                                return _vm_.upName;
                                            }
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "actions"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "action-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.toggleLike(evt);
                                            },
                                            longpress: function(evt) {
                                                return _vm_.tripleAction(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "action-icon-img"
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
                                                "action-count"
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
                                            "action-btn"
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
                                                "action-icon-img"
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
                                                "action-count"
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
                                            "action-btn"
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
                                                "action-icon-img"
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
                                                "action-count"
                                            ],
                                            value: function() {
                                                return _vm_.favCountText;
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "action-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.loadAiSummary(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "action-icon-img"
                                            ],
                                            src: "/common/images/vid_aisummary.png"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "action-label"
                                            ],
                                            value: "视频总结"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "action-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.addToWatchLater(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "action-icon-img"
                                            ],
                                            src: "/common/images/vid_watchlater.png"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "action-label"
                                            ],
                                            value: "稍后再看"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "action-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.showQrCode(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "action-icon-img"
                                            ],
                                            src: "/common/images/vid_watchonphone.png"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "action-label"
                                            ],
                                            value: "手机上看"
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.showProgressBar;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "progress-bar"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "progress-fill"
                                                ],
                                                style: function() {
                                                    return __webpack_require__.g.$translateStyle$("width: " + _vm_.progressWidth + "px;");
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
                                        return _vm_.showFrameInfo;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "frame-count-text"
                                            ],
                                            value: function() {
                                                return _vm_.frameInfoText;
                                            }
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "bottom-btns"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "comment-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.goComments(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "comment-text"
                                            ],
                                            value: "评论区"
                                        }
                                    }, [])
                                ]),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.canPost;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "post-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goPostComment(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "post-text"
                                                    ],
                                                    value: "发评论"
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
                                        return _vm_.showPauseBtn;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "pause-bar"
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
                                                    "pause-bar-icon"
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
                                                    "pause-bar-text"
                                                ],
                                                value: function() {
                                                    return _vm_.pauseLabel;
                                                }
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
