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
                                "video-card"
                            ]
                        ],
                        {
                            width: "312px",
                            height: "56px",
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: "6px",
                            borderRadius: "12px",
                            backgroundColor: "rgba(0, 0, 0, 0.5)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
                            paddingTop: "4px",
                            paddingRight: "4px",
                            paddingBottom: "4px",
                            paddingLeft: "4px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-cover"
                            ]
                        ],
                        {
                            width: "80px",
                            height: "48px",
                            borderRadius: "8px",
                            backgroundColor: "#1a1a1a",
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-info"
                            ]
                        ],
                        {
                            flex: 1,
                            flexDirection: "column",
                            marginLeft: "8px",
                            justifyContent: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-title"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "13px",
                            fontWeight: "bold",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-up"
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
                                "progress-section"
                            ]
                        ],
                        {
                            width: "312px",
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: "12px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "progress-bar-bg"
                            ]
                        ],
                        {
                            flex: 1,
                            height: "8px",
                            borderRadius: "4px",
                            backgroundColor: "rgba(255, 255, 255, 0.15)"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "progress-bar-fill"
                            ]
                        ],
                        {
                            height: "8px",
                            borderRadius: "4px",
                            backgroundColor: "#fb7299"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "progress-percent"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "13px",
                            fontWeight: "bold",
                            marginLeft: "8px",
                            width: "40px",
                            textAlign: "right"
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
                            width: "312px",
                            color: "rgba(255, 255, 255, 0.7)",
                            fontSize: "12px",
                            marginTop: "6px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "step-list"
                            ]
                        ],
                        {
                            width: "312px",
                            marginTop: "10px",
                            flexDirection: "column"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "step-row"
                            ]
                        ],
                        {
                            width: "312px",
                            height: "26px",
                            flexDirection: "row",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "step-dot"
                            ]
                        ],
                        {
                            width: "18px",
                            height: "18px",
                            borderRadius: "9px",
                            fontSize: "10px",
                            fontWeight: "bold",
                            textAlign: "center",
                            lineHeight: "18px",
                            color: "#ffffff"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "dot-done"
                            ]
                        ],
                        {
                            backgroundColor: "#00c853"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "dot-active"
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
                                "dot-pending"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(255, 255, 255, 0.2)"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "step-label"
                            ]
                        ],
                        {
                            fontSize: "12px",
                            marginLeft: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "label-done"
                            ]
                        ],
                        {
                            color: "#00c853"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "label-active"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "label-pending"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.35)"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "complete-section"
                            ]
                        ],
                        {
                            width: "312px",
                            marginTop: "10px",
                            flexDirection: "column",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "complete-detail"
                            ]
                        ],
                        {
                            color: "#00c853",
                            fontSize: "12px",
                            fontWeight: "bold",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "complete-btn"
                            ]
                        ],
                        {
                            width: "160px",
                            height: "40px",
                            marginTop: "8px",
                            borderRadius: "20px",
                            backgroundColor: "rgba(251, 114, 153, 0.3)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "#fb7299",
                            borderRightColor: "#fb7299",
                            borderBottomColor: "#fb7299",
                            borderLeftColor: "#fb7299",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "complete-btn-text"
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
                                "error-section"
                            ]
                        ],
                        {
                            width: "312px",
                            marginTop: "10px",
                            flexDirection: "column",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "error-text"
                            ]
                        ],
                        {
                            color: "#ff5252",
                            fontSize: "12px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "retry-btn"
                            ]
                        ],
                        {
                            width: "120px",
                            height: "36px",
                            marginTop: "8px",
                            borderRadius: "18px",
                            backgroundColor: "rgba(255, 82, 82, 0.2)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "#ff5252",
                            borderRightColor: "#ff5252",
                            borderBottomColor: "#ff5252",
                            borderLeftColor: "#ff5252",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "retry-btn-text"
                            ]
                        ],
                        {
                            color: "#ff5252",
                            fontSize: "13px",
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
                    var _system2 = _interopRequireDefault($app_require$1("@app-module/system.fetch"));
                    var _system3 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    var _system4 = _interopRequireDefault($app_require$1("@app-module/system.vibrator"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            bvid: '',
                            cid: '',
                            title: 'B站视频',
                            pic: '/common/images/icon.png',
                            displayPic: '/common/images/icon.png',
                            upName: 'UP主',
                            upFace: '/common/images/icon.png',
                            upMid: '',
                            stat: '',
                            aid: '',
                            transcodeQuality: 'standard',
                            progressWidth: 0,
                            progressPercent: 0,
                            statusText: '准备下载...',
                            isComplete: false,
                            hasError: false,
                            errorText: '',
                            frameCount: 0,
                            step1Done: false,
                            step1Active: true,
                            step2Done: false,
                            step2Active: false,
                            step3Done: false,
                            step3Active: false,
                            step4Done: false,
                            step4Active: false,
                            step5Done: false,
                            step5Active: false,
                            spriteUrls: [],
                            imgXLen: 10,
                            imgYLen: 10,
                            imgXSize: 160,
                            imgYSize: 90,
                            indexList: [],
                            frameList: []
                        },
                        onInit () {
                            this.displayPic = this.buildDisplayPic(this.pic) || '/common/images/icon.png';
                            this.startDownload();
                        },
                        cleanImageUrl (url) {
                            return ((globalThis && globalThis.__wbUtil) || global.__wbUtil).cleanImageUrl(url);
                        },
                        buildDisplayPic (url) {
                            var cover = this.cleanImageUrl(url);
                            if (!cover) return '';
                            if (cover.indexOf('hdslb.com') > 0 || cover.indexOf('biliimg.com') > 0) return cover + '@160w_96h_1e_1c.jpg';
                            return cover;
                        },
                        startDownload () {
                            var self = this;
                            self.step1Done = true;
                            self.step1Active = false;
                            self.step2Active = true;
                            self.statusText = '正在获取视频信息...';
                            self.progressPercent = 10;
                            self.progressWidth = 31;
                            _system3.default.get({
                                key: 'bili_transcode_quality',
                                success: function(data) {
                                    if ('120p' === data || '480p' === data || '1080p' === data) self.transcodeQuality = data;
                                    self.proceedWithCid();
                                },
                                fail: function() {
                                    self.proceedWithCid();
                                }
                            });
                        },
                        proceedWithCid () {
                            var self = this;
                            if (this.cid) {
                                self.step2Done = true;
                                self.step2Active = false;
                                if (!self.aid) self.fetchAid();
                                self.fetchVideoshot();
                                return;
                            }
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/view?bvid=' + this.bvid,
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && data.data) {
                                        self.cid = data.data.cid ? '' + data.data.cid : '';
                                        self.aid = data.data.aid ? '' + data.data.aid : '';
                                        if (data.data.pic) {
                                            self.pic = data.data.pic;
                                            self.displayPic = self.buildDisplayPic(self.pic);
                                        }
                                        if (!self.title || 'B站视频' === self.title) self.title = data.data.title || self.title;
                                        if (data.data.owner) {
                                            self.upName = data.data.owner.name || self.upName;
                                            self.upMid = data.data.owner.mid ? '' + data.data.owner.mid : '';
                                            var face = data.data.owner.face || '';
                                            if (face) {
                                                if (0 === face.indexOf('//')) face = 'https:' + face;
                                                if (face.indexOf('@') > 0) face = face.split('@')[0];
                                                self.upFace = face;
                                            }
                                        }
                                        if (self.cid) {
                                            self.step2Done = true;
                                            self.step2Active = false;
                                            self.fetchVideoshot();
                                        } else self.showError('获取视频 CID 失败');
                                    } else self.showError('获取视频信息失败');
                                },
                                fail: function() {
                                    self.showError('网络请求失败，请检查网络连接');
                                }
                            });
                        },
                        fetchAid () {
                            var self = this;
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/view?bvid=' + this.bvid,
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && data.data) {
                                        if (data.data.aid) self.aid = '' + data.data.aid;
                                        if (data.data.owner) {
                                            self.upName = data.data.owner.name || self.upName;
                                            self.upMid = data.data.owner.mid ? '' + data.data.owner.mid : self.upMid;
                                            var face = data.data.owner.face || '';
                                            if (face) {
                                                if (0 === face.indexOf('//')) face = 'https:' + face;
                                                if (face.indexOf('@') > 0) face = face.split('@')[0];
                                                self.upFace = face;
                                            }
                                        }
                                        if (data.data.pic && '/common/images/icon.png' === self.pic) {
                                            self.pic = data.data.pic;
                                            self.displayPic = self.buildDisplayPic(self.pic);
                                        }
                                    }
                                },
                                fail: function() {}
                            });
                        },
                        fetchVideoshot () {
                            var self = this;
                            this.step3Active = true;
                            this.statusText = '正在获取视频帧数据...';
                            this.progressPercent = 30;
                            this.progressWidth = 94;
                            if (!this.cid) return void self.showError('缺少 CID，无法获取视频帧');
                            _system2.default.fetch({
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
                                        self.indexList = d.index || [];
                                        if (urls.length > 0) {
                                            self.spriteUrls = urls;
                                            self.step3Done = true;
                                            self.step3Active = false;
                                            self.buildFrames();
                                        } else self.showError('视频帧数据为空');
                                    } else self.showError('视频帧获取失败');
                                },
                                fail: function() {
                                    self.showError('视频帧请求失败，请检查网络');
                                }
                            });
                        },
                        buildFrames () {
                            var self = this;
                            this.step4Active = true;
                            this.statusText = '正在构建视频帧...';
                            this.progressPercent = 60;
                            this.progressWidth = 187;
                            if (this._buildTimer) clearTimeout(this._buildTimer);
                            this._buildTimer = setTimeout(function() {
                                self._buildTimer = null;
                                self._doBuildFrames();
                            }, 300);
                        },
                        _doBuildFrames () {
                            var self = this;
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
                            if (0 === frameList.length) return void self.showError('无可用视频帧');
                            self.frameList = frameList;
                            self.step4Done = true;
                            self.step4Active = false;
                            self.saveOfflineData();
                        },
                        saveOfflineData () {
                            var self = this;
                            this.step5Active = true;
                            this.statusText = '正在保存到本地...';
                            this.progressPercent = 85;
                            this.progressWidth = 265;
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
                            _system3.default.set({
                                key: 'bili_offline_' + this.bvid,
                                value: JSON.stringify(offlineData),
                                success: function() {
                                    self.step5Done = true;
                                    self.step5Active = false;
                                    self.frameCount = self.frameList.length;
                                    self.progressPercent = 100;
                                    self.progressWidth = 312;
                                    self.statusText = '下载完成';
                                    self.isComplete = true;
                                    self.doVibrate();
                                },
                                fail: function() {
                                    self.showError('下载写入失败（存储空间可能不足）');
                                }
                            });
                        },
                        doVibrate () {
                            var self = this;
                            try {
                                _system4.default.vibrate({
                                    mode: 'long'
                                });
                            } catch (e) {
                                try {
                                    _system4.default.vibrate();
                                } catch (e2) {}
                            }
                            if (this._vibrateTimer) clearTimeout(this._vibrateTimer);
                            this._vibrateTimer = setTimeout(function() {
                                self._vibrateTimer = null;
                                try {
                                    _system4.default.vibrate({
                                        mode: 'short'
                                    });
                                } catch (e) {
                                    try {
                                        _system4.default.vibrate();
                                    } catch (e2) {}
                                }
                            }, 500);
                        },
                        clearPendingTimers () {
                            if (this._buildTimer) {
                                clearTimeout(this._buildTimer);
                                this._buildTimer = null;
                            }
                            if (this._vibrateTimer) {
                                clearTimeout(this._vibrateTimer);
                                this._vibrateTimer = null;
                            }
                        },
                        showError (msg) {
                            this.hasError = true;
                            this.errorText = msg;
                            this.statusText = '下载失败';
                        },
                        retry () {
                            this.hasError = false;
                            this.errorText = '';
                            this.statusText = '正在重试...';
                            this.progressPercent = 0;
                            this.progressWidth = 0;
                            this.step1Done = true;
                            this.step1Active = false;
                            this.step2Done = false;
                            this.step2Active = true;
                            this.step3Done = false;
                            this.step3Active = false;
                            this.step4Done = false;
                            this.step4Active = false;
                            this.step5Done = false;
                            this.step5Active = false;
                            this.frameList = [];
                            this.spriteUrls = [];
                            this.indexList = [];
                            this.proceedWithCid();
                        },
                        back () {
                            this.clearPendingTimers();
                            _system.default.back();
                        },
                        onDestroy () {
                            this.clearPendingTimers();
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
                                    value: "下载进度"
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "video-card"
                                ]
                            }
                        }, [
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "video-cover"
                                    ],
                                    src: function() {
                                        return _vm_.displayPic;
                                    }
                                }
                            }, []),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "video-info"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "video-title"
                                        ],
                                        value: function() {
                                            return _vm_.title;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "video-up"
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
                                    "progress-section"
                                ]
                            }
                        }, [
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "progress-bar-bg"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "progress-bar-fill"
                                        ],
                                        style: function() {
                                            return __webpack_require__.g.$translateStyle$("width: " + _vm_.progressWidth + "px;");
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "progress-percent"
                                    ],
                                    value: function() {
                                        return _vm_.progressPercent + "%";
                                    }
                                }
                            }, [])
                        ]),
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
                        }, []),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "step-list"
                                ]
                            }
                        }, [
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "step-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-dot " + (_vm_.step1Done ? "dot-done" : _vm_.step1Active ? "dot-active" : "dot-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.step1Done ? "\u2713" : "1";
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-label " + (_vm_.step1Done ? "label-done" : _vm_.step1Active ? "label-active" : "label-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: "添加到稍后再看"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "step-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-dot " + (_vm_.step2Done ? "dot-done" : _vm_.step2Active ? "dot-active" : "dot-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.step2Done ? "\u2713" : "2";
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-label " + (_vm_.step2Done ? "label-done" : _vm_.step2Active ? "label-active" : "label-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: "获取视频信息"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "step-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-dot " + (_vm_.step3Done ? "dot-done" : _vm_.step3Active ? "dot-active" : "dot-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.step3Done ? "\u2713" : "3";
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-label " + (_vm_.step3Done ? "label-done" : _vm_.step3Active ? "label-active" : "label-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: "获取视频帧数据"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "step-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-dot " + (_vm_.step4Done ? "dot-done" : _vm_.step4Active ? "dot-active" : "dot-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.step4Done ? "\u2713" : "4";
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-label " + (_vm_.step4Done ? "label-done" : _vm_.step4Active ? "label-active" : "label-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: "构建视频帧"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "step-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-dot " + (_vm_.step5Done ? "dot-done" : _vm_.step5Active ? "dot-active" : "dot-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.step5Done ? "\u2713" : "5";
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "step-label " + (_vm_.step5Done ? "label-done" : _vm_.step5Active ? "label-active" : "label-pending");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: "保存到本地"
                                    }
                                }, [])
                            ])
                        ]),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.isComplete;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "complete-section"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "complete-detail"
                                            ],
                                            value: function() {
                                                return "已下载 " + _vm_.frameCount + " 帧 · 可离线观看";
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "complete-btn"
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
                                                    "complete-btn-text"
                                                ],
                                                value: "返回视频"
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
                                    return _vm_.hasError;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "error-section"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "error-text"
                                            ],
                                            value: function() {
                                                return _vm_.errorText;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "retry-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.retry(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "retry-btn-text"
                                                ],
                                                value: "重试"
                                            }
                                        }, [])
                                    ])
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
