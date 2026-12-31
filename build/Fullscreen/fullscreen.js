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
                    "./src/common/scripts/fetchbridge.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/common/scripts/fetchbridge.js"](module, exports, __webpack_require__);
                    },
                    "./src/common/scripts/framecache.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/common/scripts/framecache.js"](module, exports, __webpack_require__);
                    },
                    "./src/common/scripts/segmentserver.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/common/scripts/segmentserver.js"](module, exports, __webpack_require__);
                    },
                    "./src/common/scripts/cachestore.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/common/scripts/cachestore.js"](module, exports, __webpack_require__);
                    },
                    "./src/common/scripts/playerbase.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/common/scripts/playerbase.js"](module, exports, __webpack_require__);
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
                        var _cachestore = _interopRequireDefault(__webpack_require__("./src/common/scripts/cachestore.js"));
                        var _playerbase = _interopRequireDefault(__webpack_require__("./src/common/scripts/playerbase.js"));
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
                                frameRate: 20,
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
                            loadServerFrames () {
                                var self = this;
                                var addr = this.serverAddr || DEFAULT_SERVER_ADDR;
                                this.serverAddr = addr;
                                if (_segmentserver.default.isSegmentServer(addr)) return void this.startServerSegments(addr);
                                this.loadRequestedFrameRate(function() {
                                    _system2.default.get({
                                        key: 'bili_cookie',
                                        success: function(cookie) {
                                            self.requestServerFrames(addr, cookie || '', 0);
                                        },
                                        fail: function() {
                                            self.requestServerFrames(addr, '', 0);
                                        }
                                    });
                                });
                            },
                            loadRequestedFrameRate (cb) {
                                var self = this;
                                var done = function() {
                                    if (cb) {
                                        cb();
                                        cb = null;
                                    }
                                };
                                _system2.default.get({
                                    key: 'bili_frame_rate',
                                    success: function(data) {
                                        var f = parseInt(data, 10);
                                        if (!f || f < 1) f = 20;
                                        if (f > 30) f = 30;
                                        self.frameRate = f;
                                        done();
                                    },
                                    fail: function() {
                                        self.frameRate = 20;
                                        done();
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
                                        } else if (attempt < 2) self.scheduleRetry(function() {
                                            self.requestServerFrames(addr, cookie, attempt + 1);
                                        }, 1200);
                                        else self.fallbackToTranscode('服务器返回异常');
                                    },
                                    fail: function(err) {
                                        if (attempt < 2) self.scheduleRetry(function() {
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
                                _cachestore.default.get(cacheKey, function(cached) {
                                    if (self.applyDanmakuCache(cached)) return;
                                    _system2.default.get({
                                        key: cacheKey,
                                        success: function(raw) {
                                            var legacy = null;
                                            if (raw && raw.length > 4) {
                                                try {
                                                    legacy = JSON.parse(raw);
                                                } catch (e) {
                                                    legacy = null;
                                                }
                                            }
                                            if (self.applyDanmakuCache(legacy)) {
                                                _cachestore.default.set(cacheKey, legacy, 1800000);
                                                _system2.default.delete({
                                                    key: cacheKey
                                                });
                                                return;
                                            }
                                            self.fetchDanmakuV2();
                                        },
                                        fail: function() {
                                            self.fetchDanmakuV2();
                                        }
                                    });
                                });
                            },
                            applyDanmakuCache (cached) {
                                if (cached && cached.list && cached.list.length > 0 && cached.ts && Date.now() - cached.ts < 1800000) {
                                    this.dmLoading = false;
                                    this.danmakuList = cached.list;
                                    this.danmakuIndex = 0;
                                    this.startDanmakuScroll();
                                    return true;
                                }
                                return false;
                            },
                            saveDanmakuCache (list) {
                                if (!this.cid || !list || 0 === list.length) return;
                                _cachestore.default.set('dm_316_' + this.cid, {
                                    ts: Date.now(),
                                    list: list
                                }, 1800000);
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
                            getSpeedDelay () {
                                return Math.max(16, this.getSpeedInterval(this.frameDelay || 33));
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
                                self.scheduleRetry(function() {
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
                                                    if (self.likeRetry <= 4) self.scheduleRetry(function() {
                                                        self.syncLike(done);
                                                    }, 1500);
                                                    else if (done) done(false);
                                                }
                                            },
                                            fail: function() {
                                                self.likeRetry = self.likeRetry + 1;
                                                if (self.likeRetry <= 4) self.scheduleRetry(function() {
                                                    self.syncLike(done);
                                                }, 1500);
                                                else if (done) done(false);
                                            }
                                        });
                                    });
                                });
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
                                                if (self.coinRetry <= 4) self.scheduleRetry(function() {
                                                    self.syncCoin(done);
                                                }, 1500);
                                                else if (done) done(false);
                                            }
                                        },
                                        fail: function() {
                                            self.coinRetry = self.coinRetry + 1;
                                            if (self.coinRetry <= 4) self.scheduleRetry(function() {
                                                self.syncCoin(done);
                                            }, 1500);
                                            else if (done) done(false);
                                        }
                                    });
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
                                this.playToken = (this.playToken || 0) + 1;
                                this.clearRetryTimers();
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
                        var __pbMethods = _playerbase.default;
                        for (var __pbKey in __pbMethods) if (!_default[__pbKey]) _default[__pbKey] = __pbMethods[__pbKey];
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
