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
                var __webpack_modules__ = {};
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
                                "info-body"
                            ]
                        ],
                        {
                            width: "312px",
                            flexDirection: "column",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-player"
                            ]
                        ],
                        {
                            width: "312px",
                            flexDirection: "column",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-frame-wrap"
                            ]
                        ],
                        {
                            width: "312px",
                            height: "176px",
                            borderRadius: "20px",
                            backgroundColor: "#1a1a1a",
                            overflow: "hidden",
                            position: "relative",
                            marginTop: "2px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-frame-img"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "0px",
                            top: "0px",
                            width: "312px",
                            height: "176px",
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-status"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "11px",
                            marginTop: "8px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "cover-wrap"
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
                                "cover-img"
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
                                "live-badge"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "10px",
                            top: "10px",
                            color: "#ffffff",
                            fontSize: "10px",
                            fontWeight: "bold",
                            backgroundColor: "#fb7299",
                            borderRadius: "8px",
                            paddingTop: "2px",
                            paddingRight: "8px",
                            paddingBottom: "2px",
                            paddingLeft: "8px"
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
                                "up-row"
                            ]
                        ],
                        {
                            width: "312px",
                            flexDirection: "row",
                            marginTop: "4px",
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
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px"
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
                                "stats"
                            ]
                        ],
                        {
                            width: "312px",
                            flexDirection: "row",
                            marginTop: "10px",
                            justifyContent: "space-around"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "stat-item"
                            ]
                        ],
                        {
                            flexDirection: "column",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "stat-num"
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
                                "stat-label"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.5)",
                            fontSize: "10px",
                            marginTop: "2px"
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
                            flexDirection: "row",
                            justifyContent: "center",
                            marginTop: "16px",
                            gap: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "actions"
                            ],
                            [
                                0,
                                "secondary"
                            ]
                        ],
                        {
                            marginTop: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "watch-btn"
                            ]
                        ],
                        {
                            width: "312px",
                            height: "44px",
                            borderRadius: "22px",
                            backgroundColor: "#fb7299",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "watch-btn-text"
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
                                "action-btn"
                            ]
                        ],
                        {
                            width: "146px",
                            height: "40px",
                            borderRadius: "20px",
                            backgroundColor: "#fb7299",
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
                                "qr-btn"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(251, 114, 153, 0.2)",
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
                                "action-icon"
                            ]
                        ],
                        {
                            width: "20px",
                            height: "20px",
                            marginRight: "4px"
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
                            fontSize: "13px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-exit"
                            ]
                        ],
                        {
                            width: "312px",
                            height: "40px",
                            borderRadius: "20px",
                            backgroundColor: "rgba(251, 114, 153, 0.2)",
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
                            marginTop: "12px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-exit-text"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "13px",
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
                            marginTop: "10px"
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
                    var LIVE_SERVER = 'https://a109fb79c16339b34.app.workbuddy.host';
                    var SHARE_CODE = 'AFHGAC4UCA';
                    var LIVE_DEFAULT_ICON = '/common/images/icon.png';
                    var _default = exports.default = {
                        private: {
                            roomId: '',
                            title: '直播间',
                            uname: '主播',
                            coverPic: '/common/images/icon.png',
                            onlineText: '0',
                            likeText: '0',
                            note: '正在获取直播间信息...',
                            areaName: '',
                            loadRetry: 0,
                            upFace: '/common/images/icon.png',
                            upUid: '',
                            liveStatus: 0,
                            watching: false,
                            frame0: '/common/images/icon.png',
                            frame1: '/common/images/icon.png',
                            frame2: '/common/images/icon.png',
                            frame3: '/common/images/icon.png',
                            frame4: '/common/images/icon.png',
                            opacity0: 1,
                            opacity1: 0,
                            opacity2: 0,
                            opacity3: 0,
                            opacity4: 0,
                            frontSlot: 0,
                            liveStallCount: 0,
                            liveStatusText: '',
                            liveWatchTimer: null,
                            liveOwnServer: false,
                            liveServerAddr: '',
                            liveTimer: null,
                            liveFps: 5,
                            liveTargetDelay: 200,
                            liveDelay: 200,
                            liveLatestSeq: 0,
                            liveFrontSeq: 0,
                            liveInited: false,
                            liveErrorCount: 0,
                            liveSmoothStreak: 0
                        },
                        onInit () {
                            this._alive = true;
                            if ('' === this.title) this.title = '直播间';
                            this.loadLiveInfo();
                        },
                        onShow () {},
                        loadLiveInfo () {
                            var self = this;
                            if (!this.roomId) {
                                this.note = '缺少房间号';
                                return;
                            }
                            this.note = '正在获取直播间信息...';
                            _system2.default.fetch({
                                url: 'https://api.live.bilibili.com/room/v1/Room/get_info?room_id=' + this.roomId,
                                header: {
                                    'User-Agent': 'Mozilla/5.0',
                                    Referer: 'https://live.bilibili.com/'
                                },
                                responseType: 'json',
                                timeout: 30000,
                                success: function(res) {
                                    if (self._alive === false) return;
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && data.data) {
                                        var d = data.data;
                                        self.loadRetry = 0;
                                        self.liveStatus = 1 === d.live_status ? 1 : 0;
                                        self.title = d.title || self.title;
                                        self.uname = d.uname || self.uname;
                                        self.areaName = d.area_name || '';
                                        self.upUid = d.uid ? '' + d.uid : '';
                                        var online = d.online || 0;
                                        if (online > 10000) self.onlineText = (online / 10000).toFixed(1) + '万';
                                        else self.onlineText = '' + online;
                                        var attention = d.attention || 0;
                                        if (attention > 10000) self.likeText = (attention / 10000).toFixed(1) + '万';
                                        else self.likeText = '' + attention;
                                        var pic = d.user_cover || d.keyframe || self.coverPic;
                                        if (0 !== pic.indexOf('http') && 0 === pic.indexOf('//')) pic = 'https:' + pic;
                                        if (pic.indexOf('hdslb.com') > 0 || pic.indexOf('biliimg.com') > 0) pic += '@312w_176h_1e_1c.jpg';
                                        self.coverPic = pic;
                                        var face = d.face || d.user_cover || self.coverPic;
                                        if (0 !== face.indexOf('http') && 0 === face.indexOf('//')) face = 'https:' + face;
                                        if (face.indexOf('hdslb.com') > 0 || face.indexOf('biliimg.com') > 0) face += '@24w_24h_1e_1c.jpg';
                                        self.upFace = face;
                                        self.note = 1 === d.live_status ? '正在直播中 · ' + self.areaName : '未开播';
                                    } else self.onLiveLoadFail();
                                },
                                fail: function() {
                                    if (self._alive === false) return;
                                    self.onLiveLoadFail();
                                }
                            });
                        },
                        onLiveLoadFail () {
                            if (this._alive === false) return;
                            this.loadRetry = this.loadRetry + 1;
                            if (this.loadRetry <= 2) {
                                this.note = '重试获取中(' + this.loadRetry + ')...';
                                var self = this;
                                this.clearLoadRetryTimer();
                                this.loadRetryTimer = setTimeout(function() {
                                    self.loadRetryTimer = null;
                                    if (self._alive === false) return;
                                    self.loadLiveInfo();
                                }, 3000);
                            } else this.note = '获取直播间信息失败，请重试';
                        },
                        clearLoadRetryTimer () {
                            if (this.loadRetryTimer) {
                                clearTimeout(this.loadRetryTimer);
                                this.loadRetryTimer = null;
                            }
                        },
                        watchOnBand () {
                            var self = this;
                            if (!this.roomId) {
                                this.note = '房间号尚未加载完成';
                                return;
                            }
                            if (1 !== this.liveStatus) {
                                this.note = '主播未开播，无法观看';
                                return;
                            }
                            this.resetLiveBuffers();
                            _system3.default.get({
                                key: 'bili_server_addr',
                                success: function(data) {
                                    var addr = (data || '').trim();
                                    if (addr && !self.isLegacyLiveServer(addr)) self.startOwnLiveWatch(addr);
                                    else self.watchOnBandLegacy();
                                },
                                fail: function() {
                                    self.watchOnBandLegacy();
                                }
                            });
                        },
                        normalizeServerBase (addr) {
                            return ((globalThis && globalThis.__wbUtil) || global.__wbUtil).normalizeServerBase(addr);
                        },
                        isLegacyLiveServer (addr) {
                            return this.normalizeServerBase(addr) === LIVE_SERVER;
                        },
                        liveServerUrl (path, query) {
                            var a = (this.liveServerAddr || '').trim();
                            var base = this.normalizeServerBase(a);
                            var qi = a.indexOf('?');
                            var key = qi >= 0 ? a.substring(qi + 1) : '';
                            var qs = (key ? key : '') + (query ? (key ? '&' : '') + query : '');
                            return base + path + (qs ? '?' + qs : '');
                        },
                        startOwnLiveWatch (addr) {
                            this.watching = true;
                            this.liveOwnServer = true;
                            this.liveServerAddr = this.normalizeServerBase(addr);
                            this.liveStatusText = '正在连接直播流...';
                            this.liveInited = false;
                            this.liveLatestSeq = 0;
                            this.liveFrontSeq = 0;
                            this.liveErrorCount = 0;
                            this.liveFps = 5;
                            this.liveTargetDelay = 200;
                            this.liveDelay = 200;
                            this.liveSmoothStreak = 0;
                            this._liveToken = (this._liveToken || 0) + 1;
                            this._liveStatusAt = 0;
                            this._liveStatusInFlight = false;
                            this._liveStatusFails = 0;
                            this._liveAwaitSince = 0;
                            this._liveBadSeq = 0;
                            this._liveStarted = true;
                            this.resetLiveBuffers();
                            this.fetchLiveStatus(true);
                            this.scheduleLiveTick();
                        },
                        watchOnBandLegacy () {
                            var self = this;
                            this.liveOwnServer = false;
                            this.liveServerAddr = '';
                            this.watching = true;
                            this.liveStatusText = '正在连接直播流...';
                            this._liveStarted = true;
                            this.resetLiveBuffers();
                            _system2.default.fetch({
                                url: LIVE_SERVER + '/live/start?room=' + encodeURIComponent(this.roomId) + '&sharecode=' + SHARE_CODE,
                                header: {
                                    Accept: 'application/json'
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
                                    if (data && 0 === data.code) {
                                        self.liveStatusText = '直播中';
                                        self.startLiveFrameLoop();
                                    } else {
                                        self.watching = false;
                                        self.note = '启动直播失败：' + (data && (data.error || data.message) || '未知错误');
                                    }
                                },
                                fail: function() {
                                    self.watching = false;
                                    self.note = '连接直播服务器失败';
                                }
                            });
                        },
                        resetLiveBuffers () {
                            this.clearLiveTimer();
                            if (this.liveWatchTimer) {
                                clearInterval(this.liveWatchTimer);
                                this.liveWatchTimer = null;
                            }
                            this.liveStallCount = 0;
                            this._lastSwapAt = 0;
                            this._slots = [];
                            var i;
                            for(i = 0; i < 5; i++)this._slots.push({
                                url: LIVE_DEFAULT_ICON,
                                pending: false,
                                seq: -1,
                                loaded: false
                            });
                            for(i = 0; i < 5; i++)this.setSlotUrl(i, LIVE_DEFAULT_ICON);
                            this.showSlot(0);
                        },
                        clearLiveSlot (slot) {
                            if (!this._slots || !this._slots[slot]) return;
                            this._slots[slot] = {
                                url: LIVE_DEFAULT_ICON,
                                pending: false,
                                seq: -1,
                                loaded: false
                            };
                            this.setSlotUrl(slot, LIVE_DEFAULT_ICON);
                        },
                        clearLiveTimer () {
                            if (this.liveTimer) {
                                clearTimeout(this.liveTimer);
                                this.liveTimer = null;
                            }
                        },
                        fetchLiveStatus (force) {
                            var self = this;
                            if (!this.liveOwnServer || !this.liveServerAddr || !this.watching) return;
                            if (this._liveStatusInFlight) return;
                            var now = Date.now();
                            if (!force && now - (this._liveStatusAt || 0) < 100) return;
                            this._liveStatusAt = now;
                            this._liveStatusInFlight = true;
                            var token = this._liveToken;
                            var query = 'room_id=' + encodeURIComponent(this.roomId) + (force ? '&force=1' : '');
                            _system2.default.fetch({
                                url: this.liveServerUrl('/api/live/status', query),
                                header: {
                                    Accept: 'application/json'
                                },
                                responseType: 'text',
                                timeout: 8000,
                                success: function(res) {
                                    if (token !== self._liveToken || !self.watching) return;
                                    self._liveStatusInFlight = false;
                                    self._liveStatusFails = 0;
                                    var data = res.data;
                                    if ('string' == typeof data) {
                                        try {
                                            data = JSON.parse(data);
                                        } catch (e) {
                                            data = null;
                                        }
                                    }
                                    if (!data) return;
                                    if (data.fps) {
                                        var f = parseInt(data.fps, 10);
                                        if (f > 0) {
                                            self.liveFps = f;
                                            self.liveTargetDelay = Math.max(80, Math.round(1000 / Math.min(f, 15)));
                                            if (!self.liveDelay) self.liveDelay = self.liveTargetDelay;
                                        }
                                    }
                                    if ('offline' === data.status) {
                                        self.failLiveWatch(data.error || '主播未开播');
                                        return;
                                    }
                                    if ('error' === data.status) {
                                        self.failLiveWatch(data.error || '直播取帧失败');
                                        return;
                                    }
                                    if (data.seq && data.seq > 0) {
                                        var seq = parseInt(data.seq, 10) || 0;
                                        if (seq > self.liveLatestSeq) self.liveLatestSeq = seq;
                                        if (!self.liveInited && 'streaming' === data.status) {
                                            self.liveInited = true;
                                            self.liveFrontSeq = Math.max(0, seq - 1);
                                            self.liveStatusText = '直播中';
                                            self.assignLiveSlots();
                                        } else if (self.liveInited) self.assignLiveSlots();
                                    } else if (!self.liveInited) self.liveStatusText = '正在连接直播流...';
                                },
                                fail: function() {
                                    if (token !== self._liveToken || !self.watching) return;
                                    self._liveStatusInFlight = false;
                                    self._liveStatusFails = (self._liveStatusFails || 0) + 1;
                                    if (!self.liveInited && self._liveStatusFails >= 4) self.failLiveWatch('连接直播服务器失败，请检查服务器地址或改用网页观看');
                                    else if (self.liveInited) self.liveStatusText = '直播信号重连中...';
                                }
                            });
                        },
                        scheduleLiveTick () {
                            var self = this;
                            this.clearLiveTimer();
                            if (!this.watching || !this.liveOwnServer) return;
                            var token = this._liveToken;
                            this.liveTimer = setTimeout(function() {
                                self.liveTimer = null;
                                if (token !== self._liveToken || !self.watching) return;
                                self.tickLive();
                            }, Math.max(80, this.liveDelay || 200));
                        },
                        tickLive () {
                            if (!this.watching || !this.liveOwnServer) return;
                            this.fetchLiveStatus(false);
                            if (!this.liveInited) {
                                this.scheduleLiveTick();
                                return;
                            }
                            var now = Date.now();
                            if (this.liveLatestSeq > 0 && this.liveLatestSeq - this.liveFrontSeq > 6) {
                                this.liveFrontSeq = Math.max(0, this.liveLatestSeq - 1);
                                this.resetLivePrefetch();
                            }
                            var nextSeq = this.liveFrontSeq + 1;
                            var nextSlot = this.findLiveSlot(nextSeq);
                            if (nextSlot >= 0 && this._slots[nextSlot].loaded) {
                                if (this._liveAwaitSince) {
                                    var waited = now - this._liveAwaitSince;
                                    if (waited > Math.max(250, (this.liveDelay || 200) * 1.5)) this.noteLiveSlow();
                                    else this.noteLiveSmooth();
                                    this._liveAwaitSince = 0;
                                } else this.noteLiveSmooth();
                                this.swapLiveToSlot(nextSlot);
                            } else {
                                if (!this._liveAwaitSince) this._liveAwaitSince = now;
                                var ahead = this.pickReadyAheadLiveSlot(nextSeq);
                                if (ahead >= 0 && (this.liveLatestSeq - this.liveFrontSeq > 2 || now - this._liveAwaitSince > Math.max(500, (this.liveDelay || 200) * 2.5))) {
                                    this.noteLiveSlow();
                                    this._liveAwaitSince = 0;
                                    this.swapLiveToSlot(ahead);
                                }
                            }
                            this.assignLiveSlots();
                            this.scheduleLiveTick();
                        },
                        noteLiveSlow () {
                            this.liveSmoothStreak = 0;
                            var base = this.liveTargetDelay || 200;
                            var cur = this.liveDelay || base;
                            var max = Math.min(1000, Math.max(base * 2.5, 500));
                            if (cur < max) {
                                var next = Math.round(cur * 1.15);
                                if (next <= cur) next = cur + 1;
                                if (next > max) next = max;
                                this.liveDelay = next;
                            }
                        },
                        noteLiveSmooth () {
                            this.liveSmoothStreak = (this.liveSmoothStreak || 0) + 1;
                            if (this.liveSmoothStreak < 20) return;
                            this.liveSmoothStreak = 0;
                            var base = this.liveTargetDelay || 200;
                            if (this.liveDelay > base) {
                                var next = Math.round(this.liveDelay * 0.92);
                                if (next < base) next = base;
                                this.liveDelay = next;
                            }
                        },
                        failLiveWatch (msg) {
                            this.cleanupLive();
                            this.watching = false;
                            this.liveStatusText = '';
                            this.note = msg || '直播取帧失败';
                        },
                        findLiveSlot (seq) {
                            if (!this._slots) return -1;
                            var i;
                            for(i = 0; i < 5; i++)if (i !== this.frontSlot && this._slots[i] && this._slots[i].seq === seq) return i;
                            return -1;
                        },
                        pickReadyAheadLiveSlot (afterSeq) {
                            var best = -1;
                            var bestSeq = 0;
                            var i;
                            for(i = 0; i < 5; i++)if (i !== this.frontSlot) {
                                var s = this._slots[i];
                                if (s && s.seq > afterSeq && s.loaded && (best < 0 || s.seq < bestSeq)) {
                                    best = i;
                                    bestSeq = s.seq;
                                }
                            }
                            return best;
                        },
                        resetLivePrefetch () {
                            if (!this._slots) return;
                            var i;
                            for(i = 0; i < 5; i++)if (i !== this.frontSlot) this.clearLiveSlot(i);
                            this._liveAwaitSince = 0;
                            this.assignLiveSlots();
                        },
                        assignLiveSlots () {
                            if (!this._slots || this._slots.length < 5) return;
                            if (!this.liveOwnServer || !this.liveInited) return;
                            if (this.liveLatestSeq <= 0) return;
                            var want = [];
                            var k;
                            for(k = 1; k <= 4; k++){
                                var seq = this.liveFrontSeq + k;
                                if (seq > this.liveLatestSeq) break;
                                if (seq === this._liveBadSeq) continue;
                                want.push(seq);
                            }
                            var i;
                            for(i = 0; i < 5; i++)if (i !== this.frontSlot) {
                                var s = this._slots[i];
                                if (s && s.seq > 0 && want.indexOf(s.seq) < 0) this.clearLiveSlot(i);
                            }
                            var n;
                            for(n = 0; n < want.length; n++){
                                var target = want[n];
                                if (this.findLiveSlot(target) >= 0) continue;
                                var free = -1;
                                for(i = 0; i < 5; i++)if (i !== this.frontSlot) {
                                    var slot = this._slots[i];
                                    if (!slot || slot.seq <= 0) {
                                        free = i;
                                        break;
                                    }
                                }
                                if (free < 0) break;
                                var url = this.liveFrameUrl(target);
                                this._slots[free] = {
                                    url: url,
                                    pending: true,
                                    seq: target,
                                    loaded: false
                                };
                                this.setSlotUrl(free, url);
                            }
                        },
                        swapLiveToSlot (slot) {
                            var s = this._slots[slot];
                            if (!s || !(s.seq > 0) || !s.loaded) return;
                            var oldFront = this.frontSlot;
                            this.liveFrontSeq = s.seq;
                            if (this._liveBadSeq && this.liveFrontSeq >= this._liveBadSeq) this._liveBadSeq = 0;
                            this._lastSwapAt = Date.now();
                            this.showSlot(slot);
                            this.clearLiveSlot(oldFront);
                        },
                        showSlot (slot) {
                            this.frontSlot = slot;
                            this.opacity0 = 0 === slot ? 1 : 0;
                            this.opacity1 = 1 === slot ? 1 : 0;
                            this.opacity2 = 2 === slot ? 1 : 0;
                            this.opacity3 = 3 === slot ? 1 : 0;
                            this.opacity4 = 4 === slot ? 1 : 0;
                        },
                        slotUrl (slot) {
                            if (0 === slot) return this.frame0;
                            if (1 === slot) return this.frame1;
                            if (2 === slot) return this.frame2;
                            if (3 === slot) return this.frame3;
                            return this.frame4;
                        },
                        setSlotUrl (slot, url) {
                            if (0 === slot) this.frame0 = url;
                            else if (1 === slot) this.frame1 = url;
                            else if (2 === slot) this.frame2 = url;
                            else if (3 === slot) this.frame3 = url;
                            else this.frame4 = url;
                        },
                        liveFrameUrl (seq) {
                            if (this.liveOwnServer && this.liveServerAddr) {
                                var q = 'room_id=' + encodeURIComponent(this.roomId);
                                if (void 0 !== seq && seq > 0) q += '&seq=' + seq;
                                return this.liveServerUrl('/api/live/frame', q);
                            }
                            return LIVE_SERVER + '/live/frame?room=' + encodeURIComponent(this.roomId) + '&t=' + Date.now() + '&sharecode=' + SHARE_CODE;
                        },
                        loadLiveSlot (slot, url) {
                            this._slots[slot] = {
                                url: url,
                                pending: true,
                                seq: -1,
                                loaded: false
                            };
                            this.setSlotUrl(slot, url);
                        },
                        startLiveFrameLoop () {
                            var self = this;
                            this.resetLiveBuffers();
                            for(var i = 1; i < 5; i++)this.loadLiveSlot(i, this.liveFrameUrl());
                            this.liveWatchTimer = setInterval(function() {
                                self.liveFrameWatchdog();
                            }, 1000);
                        },
                        onFrame0Complete () {
                            this.onLiveSlotComplete(0);
                        },
                        onFrame1Complete () {
                            this.onLiveSlotComplete(1);
                        },
                        onFrame2Complete () {
                            this.onLiveSlotComplete(2);
                        },
                        onFrame3Complete () {
                            this.onLiveSlotComplete(3);
                        },
                        onFrame4Complete () {
                            this.onLiveSlotComplete(4);
                        },
                        onFrame0Error () {
                            this.onLiveSlotError(0);
                        },
                        onFrame1Error () {
                            this.onLiveSlotError(1);
                        },
                        onFrame2Error () {
                            this.onLiveSlotError(2);
                        },
                        onFrame3Error () {
                            this.onLiveSlotError(3);
                        },
                        onFrame4Error () {
                            this.onLiveSlotError(4);
                        },
                        onLiveSlotComplete (slot) {
                            if (slot === this.frontSlot) return;
                            var s = this._slots[slot];
                            if (!s) return;
                            if (this.liveOwnServer) {
                                if (!(s.seq > 0) || s.url !== this.slotUrl(slot)) return;
                                s.loaded = true;
                                s.pending = false;
                                return;
                            }
                            if (s.url !== this.slotUrl(slot)) return;
                            s.pending = false;
                            if (slot === (this.frontSlot + 1) % 5 && Date.now() - (this._lastSwapAt || 0) >= 900) this.swapLiveTo(slot);
                        },
                        onLiveSlotError (slot) {
                            if (slot === this.frontSlot) return;
                            var s = this._slots[slot];
                            if (!s || s.url !== this.slotUrl(slot)) return;
                            if (this.liveOwnServer) {
                                var bad = s.seq;
                                this.clearLiveSlot(slot);
                                this.liveErrorCount = (this.liveErrorCount || 0) + 1;
                                this._liveBadSeq = bad;
                                if (bad > 0 && bad === this.liveFrontSeq + 1) this.liveFrontSeq = bad;
                                if (this.liveLatestSeq > 0 && bad > 0 && this.liveLatestSeq - this.liveFrontSeq > 4) {
                                    this.liveFrontSeq = Math.max(0, this.liveLatestSeq - 1);
                                    this.resetLivePrefetch();
                                }
                                this.fetchLiveStatus(true);
                                return;
                            }
                            this.loadLiveSlot(slot, this.liveFrameUrl());
                        },
                        swapLiveTo (slot) {
                            var oldFront = this.frontSlot;
                            this.liveStallCount = 0;
                            this._lastSwapAt = Date.now();
                            this.showSlot(slot);
                            this.loadLiveSlot(oldFront, this.liveFrameUrl());
                        },
                        liveFrameWatchdog () {
                            var nxt = (this.frontSlot + 1) % 5;
                            var s = this._slots[nxt];
                            if (!s) return;
                            if (!s.pending) {
                                if (Date.now() - (this._lastSwapAt || 0) >= 900) this.swapLiveTo(nxt);
                                return;
                            }
                            this.liveStallCount = this.liveStallCount + 1;
                            if (this.liveStallCount >= 3) {
                                this.liveStallCount = 0;
                                this.loadLiveSlot(nxt, this.liveFrameUrl());
                            }
                        },
                        exitLive () {
                            this.cleanupLive();
                            this.watching = false;
                        },
                        cleanupLive () {
                            this._liveToken = (this._liveToken || 0) + 1;
                            this.clearLiveTimer();
                            if (this.liveWatchTimer) {
                                clearInterval(this.liveWatchTimer);
                                this.liveWatchTimer = null;
                            }
                            if (this._liveStarted && this.roomId) {
                                var stopUrl = '';
                                if (this.liveOwnServer && this.liveServerAddr) stopUrl = this.liveServerUrl('/api/live/stop', 'room_id=' + encodeURIComponent(this.roomId));
                                else if (!this.liveOwnServer) stopUrl = LIVE_SERVER + '/live/stop?room=' + encodeURIComponent(this.roomId) + '&sharecode=' + SHARE_CODE;
                                if (stopUrl) _system2.default.fetch({
                                    url: stopUrl,
                                    header: {
                                        Accept: 'application/json'
                                    },
                                    responseType: 'text',
                                    timeout: 8000,
                                    success: function() {},
                                    fail: function() {}
                                });
                            }
                            this._liveStarted = false;
                            this.liveInited = false;
                            this._liveStatusInFlight = false;
                        },
                        openInBrowser () {
                            this.note = '请在手环浏览器中打开: live.bilibili.com/' + this.roomId;
                        },
                        openUpHome () {
                            if (!this.upUid) {
                                this.note = 'UP主信息还未加载完成';
                                return;
                            }
                            _system.default.push({
                                uri: '/uphome',
                                params: {
                                    mid: this.upUid,
                                    name: this.uname,
                                    face: this.upFace
                                }
                            });
                        },
                        showQrCode () {
                            if (!this.roomId) {
                                this.note = '房间号尚未加载完成';
                                return;
                            }
                            _system.default.push({
                                uri: '/watchonphone',
                                params: {
                                    type: 'live',
                                    id: this.roomId
                                }
                            });
                        },
                        back () {
                            this._alive = false;
                            this.clearLoadRetryTimer();
                            this.cleanupLive();
                            _system.default.back();
                        },
                        onBackPress () {
                            this._alive = false;
                            this.clearLoadRetryTimer();
                            this.cleanupLive();
                            _system.default.back();
                            return true;
                        },
                        onDestroy () {
                            this._alive = false;
                            this.clearLoadRetryTimer();
                            this.cleanupLive();
                        },
                        onHide () {
                            if (this.watching) {
                                this.cleanupLive();
                                this.watching = false;
                            }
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
                                    value: "直播"
                                }
                            }, [])
                        ]),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.watching;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "live-player"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "live-frame-wrap"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-frame-img"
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
                                                    "live-frame-img"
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
                                                    "live-frame-img"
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
                                                    "live-frame-img"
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
                                                    "live-frame-img"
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
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-badge"
                                                ],
                                                value: "LIVE"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "live-status"
                                            ],
                                            value: function() {
                                                return _vm_.liveStatusText;
                                            }
                                        }
                                    }, []),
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
                                                "live-exit"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.exitLive(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-exit-text"
                                                ],
                                                value: "退出直播"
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
                                    return !_vm_.watching;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-body"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "cover-wrap"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover-img"
                                                ],
                                                src: function() {
                                                    return _vm_.coverPic;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-badge"
                                                ],
                                                value: "LIVE"
                                            }
                                        }, [])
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
                                                "up-row"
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
                                                    return _vm_.uname;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "stats"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "stat-item"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "stat-num"
                                                    ],
                                                    value: function() {
                                                        return _vm_.onlineText;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "stat-label"
                                                    ],
                                                    value: "实时观看"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "stat-item"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "stat-num"
                                                    ],
                                                    value: function() {
                                                        return _vm_.likeText;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "stat-label"
                                                    ],
                                                    value: "关注人数"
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
                                                    "watch-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.watchOnBand(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "watch-btn-text"
                                                    ],
                                                    value: "手环上看直播"
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "actions",
                                                "secondary"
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
                                                        return _vm_.openInBrowser(evt);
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
                                                    value: "前往直播间"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "action-btn",
                                                    "qr-btn"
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
                                                        "action-icon"
                                                    ],
                                                    src: "/common/images/vid_watchonphone.png"
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "action-text"
                                                    ],
                                                    value: "手机上看"
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "note"
                                            ],
                                            value: function() {
                                                return _vm_.note;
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
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
