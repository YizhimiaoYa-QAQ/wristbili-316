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
                    "./src/components/InputMethod/InputMethod.ux" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/components/InputMethod/InputMethod.ux"](module, exports, __webpack_require__);
                    },
                    "./src/components/InputMethod/assets/dic.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/components/InputMethod/assets/dic.js"](module, exports, __webpack_require__);
                    },
                    "./src/components/InputMethod/assets/dicUtil.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/components/InputMethod/assets/dicUtil.js"](module, exports, __webpack_require__);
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
                    $app_exports$['input-method'] = __webpack_require__("./src/components/InputMethod/InputMethod.ux");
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
                                backgroundImage: "/common/images/bg_blue.png",
                                backgroundSize: "120%",
                                backgroundPosition: "center -1px",
                                backgroundRepeat: "no-repeat",
                                paddingTop: "8px",
                                paddingRight: "8px",
                                paddingBottom: "8px",
                                paddingLeft: "8px"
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
                                width: "320px",
                                height: "44px",
                                flexDirection: "row",
                                alignItems: "center",
                                borderRadius: "16px",
                                backgroundColor: "rgba(255, 255, 255, 0.08)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                paddingTop: "0",
                                paddingRight: "8px",
                                paddingBottom: "0",
                                paddingLeft: "8px",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "back-btn"
                                ]
                            ],
                            {
                                width: "32px",
                                height: "32px",
                                justifyContent: "center",
                                alignItems: "center",
                                flexShrink: 0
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
                                fontSize: "30px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "header-avatar"
                                ]
                            ],
                            {
                                width: "32px",
                                height: "32px",
                                borderRadius: "16px",
                                marginLeft: "6px",
                                objectFit: "cover",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "header-name"
                                ]
                            ],
                            {
                                flex: 1,
                                color: "#ffffff",
                                fontSize: "15px",
                                fontWeight: "bold",
                                marginLeft: "8px",
                                lines: 1,
                                textOverflow: "ellipsis"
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
                                width: "310px",
                                color: "#fb7299",
                                fontSize: "10px",
                                textAlign: "center",
                                marginTop: "2px",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-list"
                                ]
                            ],
                            {
                                width: "320px",
                                height: "350px",
                                flexDirection: "column",
                                paddingTop: "4px",
                                paddingRight: "0",
                                paddingBottom: "4px",
                                paddingLeft: "0"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-item"
                                ]
                            ],
                            {
                                width: "320px",
                                height: "56px",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-row"
                                ]
                            ],
                            {
                                width: "310px",
                                flexDirection: "row",
                                alignItems: "flex-start"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-left"
                                ]
                            ],
                            {
                                justifyContent: "flex-start"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-right"
                                ]
                            ],
                            {
                                justifyContent: "flex-end"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-avatar"
                                ]
                            ],
                            {
                                width: "28px",
                                height: "28px",
                                borderRadius: "14px",
                                objectFit: "cover",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "msg-bubble"
                                ]
                            ],
                            {
                                maxWidth: "220px",
                                borderRadius: "14px",
                                paddingTop: "6px",
                                paddingRight: "10px",
                                paddingBottom: "6px",
                                paddingLeft: "10px",
                                marginTop: "0",
                                marginRight: "6px",
                                marginBottom: "0",
                                marginLeft: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bubble-me"
                                ]
                            ],
                            {
                                backgroundColor: "#fb7299",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bubble-other"
                                ]
                            ],
                            {
                                backgroundColor: "rgba(255, 255, 255, 0.12)",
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
                                    "msg-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "13px",
                                lines: 2,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "empty-hint"
                                ]
                            ],
                            {
                                width: "310px",
                                color: "rgba(255, 255, 255, 0.3)",
                                fontSize: "12px",
                                textAlign: "center",
                                marginTop: "40px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-panel"
                                ]
                            ],
                            {
                                width: "320px",
                                flexDirection: "column",
                                alignItems: "center",
                                marginBottom: "4px",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-box"
                                ]
                            ],
                            {
                                width: "310px",
                                height: "42px",
                                borderRadius: "14px",
                                backgroundColor: "rgba(255, 255, 255, 0.12)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)",
                                flexDirection: "row",
                                paddingTop: "8px",
                                paddingRight: "8px",
                                paddingBottom: "8px",
                                paddingLeft: "8px",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-text"
                                ]
                            ],
                            {
                                flex: 1,
                                color: "#ffffff",
                                fontSize: "13px",
                                lines: 2,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cursor"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "16px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-actions"
                                ]
                            ],
                            {
                                width: "310px",
                                height: "38px",
                                marginTop: "6px",
                                flexDirection: "row",
                                justifyContent: "space-between"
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
                                width: "148px",
                                height: "36px",
                                borderRadius: "18px",
                                justifyContent: "center",
                                alignItems: "center",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.15)",
                                borderRightColor: "rgba(255,255,255,0.15)",
                                borderBottomColor: "rgba(255,255,255,0.15)",
                                borderLeftColor: "rgba(255,255,255,0.15)"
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
                                backgroundColor: "rgba(255, 255, 255, 0.12)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "send-btn"
                                ]
                            ],
                            {
                                backgroundColor: "#fb7299"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "action-text"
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
                                    "white"
                                ]
                            ],
                            {
                                color: "#ffffff"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bottom-bar"
                                ]
                            ],
                            {
                                width: "320px",
                                height: "38px",
                                borderRadius: "19px",
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                justifyContent: "center",
                                alignItems: "center",
                                marginTop: "4px",
                                marginBottom: "4px",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "bottom-text"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "13px"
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
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.fetch"));
                        var _system3 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            private: {
                                targetName: '私信用户',
                                targetFace: '/common/images/icon.png',
                                targetUid: '',
                                myUid: '',
                                myFace: '/common/images/icon.png',
                                status: '正在加载消息...',
                                msgList: [],
                                showInput: false,
                                inputText: '',
                                showCursor: true,
                                cursorTimer: null,
                                loadingMore: false,
                                endSeqno: 0,
                                minSeqno: 0,
                                maxSeqno: 0,
                                cookie: '',
                                csrf: '',
                                refreshTimer: null,
                                retryCount: 0
                            },
                            onInit () {
                                var self = this;
                                this._hidden = false;
                                this._destroyed = false;
                                this.targetName = this.targetName || '私信用户';
                                this.targetFace = this.targetFace || '/common/images/icon.png';
                                this.targetUid = this.targetUid || '';
                                this.startTimers();
                                _system3.default.get({
                                    key: 'bili_cookie',
                                    success: function(cookie) {
                                        self.cookie = cookie || '';
                                        self.myUid = self.getCookieValue(cookie, 'DedeUserID');
                                        self.csrf = self.getCsrf(cookie);
                                        self.loadMyFace();
                                        self.loadMessages();
                                        self.startTimers();
                                    },
                                    fail: function() {
                                        self.status = '未登录，无法查看私信';
                                    }
                                });
                            },
                            onShow () {
                                this._hidden = false;
                                this.startTimers();
                            },
                            onHide () {
                                this._hidden = true;
                                this.clearTimers();
                            },
                            startTimers () {
                                var self = this;
                                if (this._hidden) return;
                                if (!this.cursorTimer) this.cursorTimer = setInterval(function() {
                                    self.showCursor = !self.showCursor;
                                }, 600);
                                if (this.cookie && !this.refreshTimer) this.refreshTimer = setInterval(function() {
                                    self.loadNewMessages();
                                }, 10000);
                            },
                            clearTimers () {
                                if (this.cursorTimer) {
                                    clearInterval(this.cursorTimer);
                                    this.cursorTimer = null;
                                }
                                if (this.refreshTimer) {
                                    clearInterval(this.refreshTimer);
                                    this.refreshTimer = null;
                                }
                            },
                            onDestroy () {
                                this._hidden = true;
                                this._destroyed = true;
                                this.clearTimers();
                                if (this.scrollTimer) {
                                    clearTimeout(this.scrollTimer);
                                    this.scrollTimer = null;
                                }
                                if (this.retryTimer) {
                                    clearTimeout(this.retryTimer);
                                    this.retryTimer = null;
                                }
                            },
                            getCsrf (cookie) {
                                var parts = cookie.split(';');
                                var i = 0;
                                for(i = 0; i < parts.length; i++){
                                    var p = parts[i].trim();
                                    if (0 === p.indexOf('bili_jct=')) return p.substring(9);
                                }
                                return '';
                            },
                            getCookieValue (cookie, key) {
                                return ((globalThis && globalThis.__wbUtil) || global.__wbUtil).getCookieValue(cookie, key);
                            },
                            cleanImageUrl (url) {
                                if (!url || 'string' != typeof url) return '/common/images/icon.png';
                                if (0 === url.indexOf('//')) url = 'https:' + url;
                                if (url.indexOf('@') > 0) url = url.split('@')[0];
                                if (url.indexOf('hdslb.com') > 0 || url.indexOf('biliimg.com') > 0) url += '@32w_32h_1e_1c.jpg';
                                return url;
                            },
                            generateDevId () {
                                var template = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx';
                                var result = '';
                                var i = 0;
                                for(i = 0; i < template.length; i++){
                                    var c = template[i];
                                    if ('x' === c || 'y' === c) {
                                        var r = Math.floor(16 * Math.random());
                                        var v = 'x' === c ? r : 0x3 & r | 0x8;
                                        result += v.toString(16).toUpperCase();
                                    } else result += c;
                                }
                                return result;
                            },
                            scrollToBottom () {
                                var self = this;
                                if (0 === this.msgList.length) return;
                                if (this._destroyed) return;
                                if (this.scrollTimer) clearTimeout(this.scrollTimer);
                                this.scrollTimer = setTimeout(function() {
                                    self.scrollTimer = null;
                                    if (self._destroyed) return;
                                    try {
                                        var el = self.$element('msgScroll');
                                        if (el) el.scrollTo({
                                            index: self.msgList.length - 1
                                        });
                                    } catch (e) {}
                                }, 150);
                            },
                            loadMyFace () {
                                var self = this;
                                if (!this.myUid) return;
                                _system2.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/card?mid=' + this.myUid,
                                    header: {
                                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                                    },
                                    responseType: 'json',
                                    timeout: 12000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && 0 === data.code && data.data && data.data.card) {
                                            var face = data.data.card.face || '';
                                            if (face) self.myFace = self.cleanImageUrl(face);
                                        }
                                    },
                                    fail: function() {}
                                });
                            },
                            parseMsgContent (msg, msgType) {
                                if (!msg && 0 !== msg) return '';
                                if (null != msgType) {
                                    var t = parseInt(msgType);
                                    if (2 === t) return '[图片]';
                                    if (5 === t) return '[撤回消息]';
                                    if (12 === t || 13 === t) return '[系统通知]';
                                    if (10 === t) return '[系统消息]';
                                    if (7 === t) return '[撤回消息]';
                                    if (306 === t) return '[系统通知]';
                                }
                                if ('string' == typeof msg) {
                                    try {
                                        var obj = JSON.parse(msg);
                                        if ('string' == typeof obj.content) return obj.content;
                                        if (obj.content && 'object' == typeof obj.content) {
                                            if ('string' == typeof obj.content.content) return obj.content.content;
                                            if ('string' == typeof obj.content.text) return obj.content.text;
                                        }
                                        if ('string' == typeof obj.text) return obj.text;
                                        return msg;
                                    } catch (e) {
                                        return msg;
                                    }
                                }
                                if ('object' == typeof msg) {
                                    if ('string' == typeof msg.content) return msg.content;
                                    if (msg.content && 'object' == typeof msg.content) {
                                        if ('string' == typeof msg.content.content) return msg.content.content;
                                        if ('string' == typeof msg.content.text) return msg.content.text;
                                    }
                                    if ('string' == typeof msg.text) return msg.text;
                                }
                                return '';
                            },
                            loadMessages () {
                                var self = this;
                                if (!this.targetUid || !this.cookie) {
                                    this.status = '缺少用户信息，无法加载消息';
                                    return;
                                }
                                this.status = '正在加载消息...';
                                var url = 'https://api.vc.bilibili.com/svr_sync/v1/svr_sync/fetch_session_msgs?sender_device_id=1&talker_id=' + this.targetUid + '&session_type=1&size=20&build=0&mobi_app=web';
                                _system2.default.fetch({
                                    url: url,
                                    header: {
                                        Cookie: this.cookie,
                                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                                        Referer: 'https://message.bilibili.com/'
                                    },
                                    responseType: 'json',
                                    timeout: 30000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                self.status = '消息解析失败';
                                                return;
                                            }
                                        }
                                        if (data && 0 === data.code && data.data) {
                                            if (data.data.min_seqno) self.minSeqno = data.data.min_seqno;
                                            if (data.data.max_seqno) self.maxSeqno = data.data.max_seqno;
                                            var msgs = data.data.messages || [];
                                            var parsed = [];
                                            var i = 0;
                                            for(i = 0; i < msgs.length; i++){
                                                var m = msgs[i];
                                                var isMe = m.sender_uid + '' === self.myUid;
                                                var text = self.parseMsgContent(m.content, m.msg_type);
                                                var face = isMe ? self.myFace : self.targetFace;
                                                parsed.push({
                                                    isMe: isMe,
                                                    text: text,
                                                    face: face,
                                                    seqno: m.msg_seqno || 0
                                                });
                                            }
                                            parsed.sort(function(a, b) {
                                                return a.seqno - b.seqno;
                                            });
                                            var maxSeq = data.data.max_seqno || 0;
                                            if (maxSeq > 0) self.endSeqno = maxSeq;
                                            else if (parsed.length > 0) self.endSeqno = parsed[parsed.length - 1].seqno;
                                            self.msgList = parsed;
                                            self.retryCount = 0;
                                            self.status = '共 ' + parsed.length + ' 条消息';
                                            self.scrollToBottom();
                                        } else if (data && 0 === data.code) {
                                            self.status = '暂无消息记录';
                                            self.retryCount = 0;
                                        } else {
                                            self.status = '加载失败(' + (data ? data.code : '?') + '): ' + (data && data.message ? data.message : '');
                                            self.retryLoad();
                                        }
                                    },
                                    fail: function() {
                                        self.status = '消息加载失败，正在重试...';
                                        self.retryLoad();
                                    }
                                });
                            },
                            retryLoad () {
                                var self = this;
                                if (this._destroyed) return;
                                if (this.retryCount >= 2) {
                                    this.status = '消息加载失败，请返回重试';
                                    return;
                                }
                                this.retryCount++;
                                if (this.retryTimer) clearTimeout(this.retryTimer);
                                this.retryTimer = setTimeout(function() {
                                    self.retryTimer = null;
                                    if (self._destroyed) return;
                                    self.loadMessages();
                                }, 2000);
                            },
                            loadNewMessages () {
                                var self = this;
                                if (!this.targetUid || !this.cookie) return;
                                var url = 'https://api.vc.bilibili.com/svr_sync/v1/svr_sync/fetch_session_msgs?sender_device_id=1&talker_id=' + this.targetUid + '&session_type=1&size=20&build=0&mobi_app=web';
                                if (this.endSeqno > 0) url += '&begin_seqno=' + (this.endSeqno + 1);
                                _system2.default.fetch({
                                    url: url,
                                    header: {
                                        Cookie: this.cookie,
                                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                                        Referer: 'https://message.bilibili.com/'
                                    },
                                    responseType: 'json',
                                    timeout: 15000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && 0 === data.code && data.data && data.data.messages && data.data.messages.length > 0) {
                                            var msgs = data.data.messages;
                                            var newItems = [];
                                            var i = 0;
                                            for(i = 0; i < msgs.length; i++){
                                                var m = msgs[i];
                                                var seq = m.msg_seqno || 0;
                                                if (!(seq > 0) || !(seq <= self.endSeqno)) {
                                                    var isMe = m.sender_uid + '' === self.myUid;
                                                    var text = self.parseMsgContent(m.content, m.msg_type);
                                                    var face = isMe ? self.myFace : self.targetFace;
                                                    newItems.push({
                                                        isMe: isMe,
                                                        text: text,
                                                        face: face,
                                                        seqno: seq
                                                    });
                                                    if (seq > self.endSeqno) self.endSeqno = seq;
                                                }
                                            }
                                            if (newItems.length > 0) {
                                                var seen = {};
                                                var merged = [];
                                                var j = 0;
                                                var oldList = self.msgList.concat(newItems);
                                                for(j = 0; j < oldList.length; j++){
                                                    var key = '' + oldList[j].seqno;
                                                    if (!(oldList[j].seqno > 0) || !seen[key]) {
                                                        seen[key] = true;
                                                        merged.push(oldList[j]);
                                                    }
                                                }
                                                merged.sort(function(a, b) {
                                                    return a.seqno - b.seqno;
                                                });
                                                self.msgList = merged;
                                                self.status = '共 ' + merged.length + ' 条消息';
                                                self.scrollToBottom();
                                            }
                                        }
                                    },
                                    fail: function() {}
                                });
                            },
                            toggleInput () {
                                this.showInput = !this.showInput;
                                if (this.showInput) this.inputText = '';
                            },
                            onInputComplete (evt) {
                                var content = evt.detail.content || '';
                                this.inputText = this.inputText + content;
                            },
                            onInputDelete () {
                                if (this.inputText.length > 0) this.inputText = this.inputText.substring(0, this.inputText.length - 1);
                            },
                            doClear () {
                                this.inputText = '';
                            },
                            sendMsg () {
                                var self = this;
                                if (!this.inputText || 0 === this.inputText.trim().length) {
                                    this.status = '请先输入消息内容';
                                    return;
                                }
                                if (!this.targetUid) {
                                    this.status = '缺少接收者ID';
                                    return;
                                }
                                if (!this.csrf || !this.myUid) {
                                    this.status = '登录信息不完整，无法发送';
                                    return;
                                }
                                var msg = this.inputText.trim();
                                var ts = Math.floor(new Date().getTime() / 1000);
                                var devId = this.generateDevId();
                                this.status = '正在发送...';
                                var contentJson = JSON.stringify({
                                    content: msg
                                });
                                var body = 'msg[sender_uid]=' + encodeURIComponent(this.myUid) + '&msg[receiver_id]=' + encodeURIComponent(this.targetUid) + "&msg[receiver_type]=1&msg[msg_type]=1&msg[dev_id]=" + encodeURIComponent(devId) + '&msg[timestamp]=' + ts + '&msg[content]=' + encodeURIComponent(contentJson) + "&msg[msg_status]=0&msg[new_face_version]=0&from_firework=0&build=0&mobi_app=web&csrf=" + encodeURIComponent(this.csrf);
                                _system2.default.fetch({
                                    url: 'https://api.vc.bilibili.com/web_im/v1/web_im/send_msg',
                                    method: 'POST',
                                    data: body,
                                    header: {
                                        'Content-Type': 'application/x-www-form-urlencoded',
                                        Cookie: this.cookie,
                                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                                        Referer: 'https://message.bilibili.com/'
                                    },
                                    responseType: 'json',
                                    timeout: 15000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                self.status = '发送响应解析失败';
                                                return;
                                            }
                                        }
                                        if (data && 0 === data.code) {
                                            var sentMsg = {
                                                isMe: true,
                                                text: msg,
                                                face: self.myFace,
                                                seqno: data.data && data.data.msg_key ? data.data.msg_key : 0
                                            };
                                            self.msgList = self.msgList.concat([
                                                sentMsg
                                            ]);
                                            self.inputText = '';
                                            self.showInput = false;
                                            self.status = '已发送';
                                            self.scrollToBottom();
                                        } else {
                                            var errMsg = '未知错误';
                                            if (data && data.message) errMsg = data.message;
                                            else if (data && data.msg) errMsg = data.msg;
                                            self.status = '发送失败(' + (data ? data.code : '?') + '): ' + errMsg;
                                        }
                                    },
                                    fail: function() {
                                        self.status = '发送请求失败，请检查网络';
                                    }
                                });
                            },
                            back () {
                                if (this.showInput) {
                                    this.showInput = false;
                                    return;
                                }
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
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "back-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.back(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "back-text"
                                            ],
                                            value: "‹"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "header-avatar"
                                        ],
                                        src: function() {
                                            return _vm_.targetFace;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "header-name"
                                        ],
                                        value: function() {
                                            return _vm_.targetName;
                                        }
                                    }
                                }, [])
                            ]),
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
                            }, []),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return !_vm_.showInput && _vm_.msgList.length > 0;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("list", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "msg-list"
                                            ],
                                            id: "msgScroll"
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.msgList;
                                                },
                                                key: "$idx",
                                                value: "msg"
                                            }
                                        }, function($idx, msg) {
                                            return [
                                                aiot.__ce__("list-item", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        type: "msgrow",
                                                        classList: [
                                                            "msg-item"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: function() {
                                                                const $classValue$ = "msg-row " + (msg.isMe ? "msg-right" : "msg-left");
                                                                if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                                return $classValue$;
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                shown: function() {
                                                                    return !msg.isMe;
                                                                }
                                                            }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        classList: [
                                                                            "msg-avatar"
                                                                        ],
                                                                        src: function() {
                                                                            return msg.face;
                                                                        }
                                                                    }
                                                                }, [])
                                                            ];
                                                        }),
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: function() {
                                                                    const $classValue$ = "msg-bubble " + (msg.isMe ? "bubble-me" : "bubble-other");
                                                                    if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                                    return $classValue$;
                                                                }
                                                            }
                                                        }, [
                                                            aiot.__ce__("text", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "msg-text"
                                                                    ],
                                                                    value: function() {
                                                                        return msg.text;
                                                                    }
                                                                }
                                                            }, [])
                                                        ]),
                                                        aiot.__ci__({
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                shown: function() {
                                                                    return msg.isMe;
                                                                }
                                                            }
                                                        }, function() {
                                                            return [
                                                                aiot.__ce__("image", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        classList: [
                                                                            "msg-avatar"
                                                                        ],
                                                                        src: function() {
                                                                            return msg.face;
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
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return !_vm_.showInput && 0 === _vm_.msgList.length;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "empty-hint"
                                            ],
                                            value: "暂无消息记录，发送第一条私信吧"
                                        }
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.showInput;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "input-panel"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "input-box"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "input-text"
                                                    ],
                                                    value: function() {
                                                        return _vm_.inputText;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.showCursor;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cursor"
                                                            ],
                                                            value: "|"
                                                        }
                                                    }, [])
                                                ];
                                            })
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "input-actions"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "action-btn",
                                                        "clear-btn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.doClear(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "action-text"
                                                        ],
                                                        value: "清空"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "action-btn",
                                                        "send-btn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.sendMsg(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "action-text",
                                                            "white"
                                                        ],
                                                        value: "发送"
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
                                        return !_vm_.showInput;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "bottom-bar"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.toggleInput(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bottom-text"
                                                ],
                                                value: "写私信..."
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__cc__("input-method", {
                                __vm__: _vm_,
                                __opts__: {
                                    hide: function() {
                                        return !_vm_.showInput;
                                    },
                                    keyboardtype: "QWERTY",
                                    maxlength: "5",
                                    screentype: "rect",
                                    vibratemode: "short",
                                    events: {
                                        complete: function(evt) {
                                            return _vm_.onInputComplete(evt);
                                        },
                                        delete: function(evt) {
                                            return _vm_.onInputDelete(evt);
                                        }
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
