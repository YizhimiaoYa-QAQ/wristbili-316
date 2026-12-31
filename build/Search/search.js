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
                                width: "318px",
                                height: "34px",
                                flexDirection: "row",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "back"
                                ]
                            ],
                            {
                                width: "32px",
                                height: "32px",
                                justifyContent: "center",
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
                                fontSize: "28px"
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
                                color: "#ffffff",
                                fontSize: "18px",
                                fontWeight: "bold",
                                marginLeft: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "search-actions"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "38px",
                                marginTop: "4px",
                                flexDirection: "row",
                                justifyContent: "space-between"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "search-btn"
                                ]
                            ],
                            {
                                width: "152px",
                                height: "36px",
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
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "search-btn-text"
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
                                    "pink"
                                ]
                            ],
                            {
                                backgroundColor: "rgba(251, 114, 153, 0.5)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.1)",
                                borderRightColor: "rgba(255,255,255,0.1)",
                                borderBottomColor: "rgba(255,255,255,0.1)",
                                borderLeftColor: "rgba(255,255,255,0.1)"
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
                                    "input-box"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "40px",
                                marginTop: "4px",
                                borderRadius: "12px",
                                backgroundColor: "rgba(255, 255, 255, 0.12)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.1)",
                                borderRightColor: "rgba(255,255,255,0.1)",
                                borderBottomColor: "rgba(255,255,255,0.1)",
                                borderLeftColor: "rgba(255,255,255,0.1)",
                                flexDirection: "row",
                                paddingTop: "4px",
                                paddingRight: "8px",
                                paddingBottom: "4px",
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
                                fontSize: "16px",
                                lines: 1,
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
                                    "tab-row"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "36px",
                                marginTop: "4px",
                                flexDirection: "row",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "tab"
                                ]
                            ],
                            {
                                width: "100px",
                                height: "34px",
                                borderRadius: "17px",
                                backgroundColor: "rgba(255, 255, 255, 0.08)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)",
                                justifyContent: "center",
                                alignItems: "center",
                                marginLeft: "6px",
                                marginRight: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "tab-text"
                                ]
                            ],
                            {
                                fontSize: "16px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "tab-active"
                                ]
                            ],
                            {
                                color: "#fb7299"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "tab-normal"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)"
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
                                width: "318px",
                                color: "rgba(255, 255, 255, 0.6)",
                                fontSize: "10px",
                                marginTop: "4px",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "video-results"
                                ]
                            ],
                            {
                                width: "320px",
                                flexDirection: "column",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "result-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "6px",
                                borderRadius: "16px",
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
                                paddingTop: "6px",
                                paddingRight: "6px",
                                paddingBottom: "6px",
                                paddingLeft: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "thumb"
                                ]
                            ],
                            {
                                width: "304px",
                                height: "116px",
                                borderRadius: "12px",
                                backgroundColor: "rgba(251, 114, 153, 0.3)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)",
                                justifyContent: "flex-end",
                                alignItems: "flex-start"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "thumb-img"
                                ]
                            ],
                            {
                                position: "absolute",
                                left: "0px",
                                top: "0px",
                                width: "304px",
                                height: "116px",
                                borderRadius: "12px",
                                objectFit: "cover"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cover-tag"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "10px",
                                backgroundColor: "rgba(0, 0, 0, 0.48)",
                                borderRadius: "8px",
                                paddingTop: "2px",
                                paddingRight: "5px",
                                paddingBottom: "2px",
                                paddingLeft: "5px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "result-title"
                                ]
                            ],
                            {
                                width: "300px",
                                color: "#ffffff",
                                fontSize: "12px",
                                fontWeight: "bold",
                                marginTop: "5px",
                                paddingTop: "0",
                                paddingRight: "2px",
                                paddingBottom: "0",
                                paddingLeft: "2px",
                                lines: 2,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "up-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "6px",
                                borderRadius: "16px",
                                backgroundColor: "rgba(255, 255, 255, 0.12)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.1)",
                                borderRightColor: "rgba(255,255,255,0.1)",
                                borderBottomColor: "rgba(255,255,255,0.1)",
                                borderLeftColor: "rgba(255,255,255,0.1)",
                                flexDirection: "row",
                                paddingTop: "6px",
                                paddingRight: "6px",
                                paddingBottom: "6px",
                                paddingLeft: "6px",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "up-avatar"
                                ]
                            ],
                            {
                                width: "52px",
                                height: "52px",
                                borderRadius: "26px",
                                backgroundColor: "rgba(251, 114, 153, 0.3)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "up-info"
                                ]
                            ],
                            {
                                flexDirection: "column",
                                marginLeft: "10px",
                                justifyContent: "center",
                                flex: 1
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
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: "bold",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "up-fans"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.55)",
                                fontSize: "11px",
                                marginTop: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "history-section"
                                ]
                            ],
                            {
                                width: "318px",
                                marginTop: "6px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "history-title"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "14px",
                                marginBottom: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "history-tags"
                                ]
                            ],
                            {
                                width: "318px",
                                flexDirection: "row",
                                flexWrap: "wrap"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "history-tag"
                                ]
                            ],
                            {
                                height: "34px",
                                borderRadius: "17px",
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.08)",
                                borderRightColor: "rgba(255,255,255,0.08)",
                                borderBottomColor: "rgba(255,255,255,0.08)",
                                borderLeftColor: "rgba(255,255,255,0.08)",
                                justifyContent: "center",
                                alignItems: "center",
                                paddingTop: "0",
                                paddingRight: "12px",
                                paddingBottom: "0",
                                paddingLeft: "12px",
                                marginRight: "6px",
                                marginBottom: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "history-tag-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "16px",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "history-clear"
                                ]
                            ],
                            {
                                width: "90px",
                                height: "30px",
                                marginTop: "4px",
                                borderRadius: "15px",
                                backgroundColor: "rgba(255, 255, 255, 0.06)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.08)",
                                borderRightColor: "rgba(255,255,255,0.08)",
                                borderBottomColor: "rgba(255,255,255,0.08)",
                                borderLeftColor: "rgba(255,255,255,0.08)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "history-clear-text"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.4)",
                                fontSize: "14px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "up-results"
                                ]
                            ],
                            {
                                width: "320px",
                                height: "330px",
                                flexDirection: "column",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "up-list-item"
                                ]
                            ],
                            {
                                width: "320px",
                                height: "70px"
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
                                keyword: '',
                                status: '输入关键词后搜索',
                                isSearching: false,
                                spinTimer: null,
                                showCursor: true,
                                keyboardShow: false,
                                cursorTimer: null,
                                searchType: 'video',
                                videoMode: true,
                                upMode: false,
                                videoTabClass: 'tab-active',
                                upTabClass: 'tab-normal',
                                results: [],
                                upResultList: [],
                                r1Show: false,
                                r1Title: '',
                                r1Bvid: '',
                                r1Cid: '',
                                r1Pic: '/common/images/icon.png',
                                r1Tag: '搜索',
                                r2Show: false,
                                r2Title: '',
                                r2Bvid: '',
                                r2Cid: '',
                                r2Pic: '/common/images/icon.png',
                                r2Tag: '搜索',
                                r3Show: false,
                                r3Title: '',
                                r3Bvid: '',
                                r3Cid: '',
                                r3Pic: '/common/images/icon.png',
                                r3Tag: '搜索',
                                r4Show: false,
                                r4Title: '',
                                r4Bvid: '',
                                r4Cid: '',
                                r4Pic: '/common/images/icon.png',
                                r4Tag: '搜索',
                                r5Show: false,
                                r5Title: '',
                                r5Bvid: '',
                                r5Cid: '',
                                r5Pic: '/common/images/icon.png',
                                r5Tag: '搜索',
                                r6Show: false,
                                r6Title: '',
                                r6Bvid: '',
                                r6Cid: '',
                                r6Pic: '/common/images/icon.png',
                                r6Tag: '搜索',
                                r7Show: false,
                                r7Title: '',
                                r7Bvid: '',
                                r7Cid: '',
                                r7Pic: '/common/images/icon.png',
                                r7Tag: '搜索',
                                r8Show: false,
                                r8Title: '',
                                r8Bvid: '',
                                r8Cid: '',
                                r8Pic: '/common/images/icon.png',
                                r8Tag: '搜索',
                                u1Show: false,
                                u1Name: '',
                                u1Mid: '',
                                u1Face: '/common/images/icon.png',
                                u1Fans: '-',
                                u2Show: false,
                                u2Name: '',
                                u2Mid: '',
                                u2Face: '/common/images/icon.png',
                                u2Fans: '-',
                                u3Show: false,
                                u3Name: '',
                                u3Mid: '',
                                u3Face: '/common/images/icon.png',
                                u3Fans: '-',
                                u4Show: false,
                                u4Name: '',
                                u4Mid: '',
                                u4Face: '/common/images/icon.png',
                                u4Fans: '-',
                                u5Show: false,
                                u5Name: '',
                                u5Mid: '',
                                u5Face: '/common/images/icon.png',
                                u5Fans: '-',
                                u6Show: false,
                                u6Name: '',
                                u6Mid: '',
                                u6Face: '/common/images/icon.png',
                                u6Fans: '-',
                                u7Show: false,
                                u7Name: '',
                                u7Mid: '',
                                u7Face: '/common/images/icon.png',
                                u7Fans: '-',
                                u8Show: false,
                                u8Name: '',
                                u8Mid: '',
                                u8Face: '/common/images/icon.png',
                                u8Fans: '-',
                                showHistory: true,
                                h1Show: false,
                                h1: '',
                                h2Show: false,
                                h2: '',
                                h3Show: false,
                                h3: '',
                                h4Show: false,
                                h4: '',
                                h5Show: false,
                                h5: '',
                                h6Show: false,
                                h6: '',
                                h7Show: false,
                                h7: '',
                                h8Show: false,
                                h8: ''
                            },
                            onInit () {
                                this._hidden = false;
                                this.startCursorTimer();
                                this.loadHistory();
                                if (this.keyword && this.keyword.length > 0) {
                                    this.status = '来自热搜：' + this.keyword;
                                    this.doSearch();
                                }
                            },
                            onShow () {
                                this._hidden = false;
                                this.startCursorTimer();
                            },
                            onHide () {
                                this._hidden = true;
                                this.clearCursorTimer();
                            },
                            startCursorTimer () {
                                var self = this;
                                if (this._hidden || this.cursorTimer) return;
                                this.cursorTimer = setInterval(function() {
                                    self.showCursor = !self.showCursor;
                                }, 600);
                            },
                            clearCursorTimer () {
                                if (this.cursorTimer) {
                                    clearInterval(this.cursorTimer);
                                    this.cursorTimer = null;
                                }
                            },
                            onInputComplete (evt) {
                                var content = evt.detail.content || '';
                                this.keyword = this.keyword + content;
                                if (' ' === content) this.doSearch();
                            },
                            onInputDelete () {
                                if (this.keyword.length > 0) this.keyword = this.keyword.substring(0, this.keyword.length - 1);
                            },
                            showKeyboard () {
                                this.keyboardShow = true;
                            },
                            switchVideo () {
                                this.searchType = 'video';
                                this.videoMode = true;
                                this.upMode = false;
                                this.videoTabClass = 'tab-active';
                                this.upTabClass = 'tab-normal';
                                this.clearResults();
                                this.showHistory = true;
                            },
                            switchUp () {
                                this.searchType = 'up';
                                this.videoMode = false;
                                this.upMode = true;
                                this.videoTabClass = 'tab-normal';
                                this.upTabClass = 'tab-active';
                                this.clearResults();
                                this.showHistory = true;
                            },
                            clearResults () {
                                var i = 1;
                                for(i = 1; i <= 8; i++){
                                    this['r' + i + 'Show'] = false;
                                    this['r' + i + 'Title'] = '';
                                    this['r' + i + 'Bvid'] = '';
                                    this['r' + i + 'Cid'] = '';
                                    this['r' + i + 'Pic'] = '/common/images/icon.png';
                                    this['r' + i + 'Tag'] = '搜索';
                                    this['u' + i + 'Show'] = false;
                                    this['u' + i + 'Name'] = '';
                                    this['u' + i + 'Mid'] = '';
                                    this['u' + i + 'Face'] = '/common/images/icon.png';
                                    this['u' + i + 'Fans'] = '-';
                                }
                            },
                            loadHistory () {
                                var self = this;
                                _system3.default.get({
                                    key: 'bili_search_history',
                                    success: function(data) {
                                        var list = [];
                                        if (data) {
                                            try {
                                                list = JSON.parse(data);
                                            } catch (e) {
                                                list = [];
                                            }
                                        }
                                        var i = 0;
                                        for(i = 1; i <= 8; i++){
                                            self['h' + i + 'Show'] = false;
                                            self['h' + i] = '';
                                        }
                                        if (list && list.length > 0) {
                                            var count = Math.min(8, list.length);
                                            for(i = 0; i < count; i++){
                                                self['h' + (i + 1) + 'Show'] = true;
                                                self['h' + (i + 1)] = list[i];
                                            }
                                            self.showHistory = true;
                                        } else self.showHistory = true;
                                    },
                                    fail: function() {
                                        self.showHistory = true;
                                    }
                                });
                            },
                            saveHistory (kw) {
                                _system3.default.get({
                                    key: 'bili_search_history',
                                    success: function(data) {
                                        var list = [];
                                        if (data) {
                                            try {
                                                list = JSON.parse(data);
                                            } catch (e) {
                                                list = [];
                                            }
                                        }
                                        var idx = list.indexOf(kw);
                                        if (idx >= 0) list.splice(idx, 1);
                                        list.unshift(kw);
                                        if (list.length > 8) list = list.slice(0, 8);
                                        _system3.default.set({
                                            key: 'bili_search_history',
                                            value: JSON.stringify(list)
                                        });
                                    },
                                    fail: function() {
                                        var list = [
                                            kw
                                        ];
                                        _system3.default.set({
                                            key: 'bili_search_history',
                                            value: JSON.stringify(list)
                                        });
                                    }
                                });
                            },
                            searchFromHistory (n) {
                                var kw = this['h' + n] || '';
                                if (kw) {
                                    this.keyword = kw;
                                    this.doSearch();
                                }
                            },
                            searchFromHistory1 () {
                                this.searchFromHistory(1);
                            },
                            searchFromHistory2 () {
                                this.searchFromHistory(2);
                            },
                            searchFromHistory3 () {
                                this.searchFromHistory(3);
                            },
                            searchFromHistory4 () {
                                this.searchFromHistory(4);
                            },
                            searchFromHistory5 () {
                                this.searchFromHistory(5);
                            },
                            searchFromHistory6 () {
                                this.searchFromHistory(6);
                            },
                            searchFromHistory7 () {
                                this.searchFromHistory(7);
                            },
                            searchFromHistory8 () {
                                this.searchFromHistory(8);
                            },
                            clearHistory () {
                                var self = this;
                                _system3.default.delete({
                                    key: 'bili_search_history',
                                    success: function() {
                                        var i = 0;
                                        for(i = 1; i <= 8; i++){
                                            self['h' + i + 'Show'] = false;
                                            self['h' + i] = '';
                                        }
                                        self.showHistory = true;
                                    },
                                    fail: function() {}
                                });
                            },
                            doSearch () {
                                var self = this;
                                if (!this.keyword || 0 === this.keyword.trim().length) {
                                    this.status = '请先输入关键词';
                                    return;
                                }
                                this.clearResults();
                                this.showHistory = false;
                                this.keyboardShow = false;
                                this.status = '正在搜索：' + this.keyword;
                                this.startSpinner();
                                var kw = this.keyword.trim();
                                this.saveHistory(kw);
                                _system3.default.get({
                                    key: 'bili_cookie',
                                    success: function(data) {
                                        var cookie = data || '';
                                        var header = {
                                            'User-Agent': 'Mozilla/5.0'
                                        };
                                        if (cookie.length > 10) header['Cookie'] = cookie;
                                        self.trySearch(kw, header, 0);
                                    },
                                    fail: function() {
                                        self.trySearch(kw, {
                                            'User-Agent': 'Mozilla/5.0'
                                        }, 0);
                                    }
                                });
                            },
                            startSpinner () {
                                var self = this;
                                this.isSearching = true;
                                if (this.spinTimer) {
                                    clearInterval(this.spinTimer);
                                    this.spinTimer = null;
                                }
                            },
                            stopSpinner () {
                                this.isSearching = false;
                                if (this.spinTimer) {
                                    clearInterval(this.spinTimer);
                                    this.spinTimer = null;
                                }
                            },
                            buildSearchUrl (kw, index) {
                                var encoded = encodeURIComponent(kw);
                                if ('up' === this.searchType) {
                                    if (0 === index) return 'https://api.bilibili.com/x/web-interface/search/type?search_type=bili_user&keyword=' + encoded + '&page=1&page_size=8';
                                    return 'https://api.bilibili.com/x/web-interface/search/all/v2?keyword=' + encoded + '&page=1&page_size=8';
                                }
                                if (0 === index) return 'https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=' + encoded + '&page=1&page_size=8';
                                return 'https://api.bilibili.com/x/web-interface/search/all/v2?keyword=' + encoded + '&page=1&page_size=8';
                            },
                            trySearch (kw, header, index) {
                                var self = this;
                                var names = 'up' === this.searchType ? [
                                    'UP主接口',
                                    '综合接口'
                                ] : [
                                    '视频接口',
                                    '综合接口'
                                ];
                                this.status = '正在使用' + names[index] + '搜索...';
                                _system2.default.fetch({
                                    url: this.buildSearchUrl(kw, index),
                                    header: header,
                                    responseType: 'json',
                                    success: function(res) {
                                        var data2 = res.data;
                                        if ('string' == typeof data2) data2 = JSON.parse(data2);
                                        if ('up' === self.searchType) {
                                            var list = self.extractUpResults(data2);
                                            if (list && list.length > 0) {
                                                self.applyUpResults(list);
                                                self.status = '找到 ' + (list.length > 8 ? 8 : list.length) + ' 位UP主';
                                            } else if (index < 1) {
                                                self.status = '主接口无结果，切换备用接口...';
                                                self.trySearch(kw, header, index + 1);
                                            } else self.status = '两个接口都没有UP主结果';
                                        } else {
                                            var list = self.extractVideoResults(data2);
                                            if (list && list.length > 0) {
                                                self.applyVideoResults(list);
                                                self.status = '找到 ' + (list.length > 8 ? 8 : list.length) + ' 个视频';
                                            } else if (index < 1) {
                                                self.status = '主接口无结果，切换备用接口...';
                                                self.trySearch(kw, header, index + 1);
                                            } else self.status = '两个接口都没有视频结果';
                                        }
                                    },
                                    fail: function() {
                                        if (index < 1) {
                                            self.status = '主接口失败，切换备用接口...';
                                            self.trySearch(kw, header, index + 1);
                                        } else {
                                            self.stopSpinner();
                                            self.status = '搜索失败，备用接口也不可用';
                                        }
                                    }
                                });
                            },
                            extractVideoResults (data) {
                                if (!data || !data.data || !data.data.result) return [];
                                var result = data.data.result;
                                if (!result || 0 === result.length) return [];
                                if (result[0] && result[0].result_type) {
                                    var i = 0;
                                    for(i = 0; i < result.length; i++)if ('video' === result[i].result_type && result[i].data && result[i].data.length > 0) return result[i].data;
                                    return [];
                                }
                                return result;
                            },
                            extractUpResults (data) {
                                if (!data || !data.data || !data.data.result) return [];
                                var result = data.data.result;
                                if (!result || 0 === result.length) return [];
                                if (result[0] && result[0].result_type) {
                                    var i = 0;
                                    for(i = 0; i < result.length; i++)if ('bili_user' === result[i].result_type && result[i].data && result[i].data.length > 0) return result[i].data;
                                    return [];
                                }
                                return result;
                            },
                            formatNum (num) {
                                return ((globalThis && globalThis.__wbUtil) || global.__wbUtil).formatNum(num);
                            },
                            applyVideoResults (list) {
                                this.stopSpinner();
                                var count = Math.min(8, list.length);
                                var i = 0;
                                for(i = 0; i < count; i++){
                                    var n = i + 1;
                                    var item = list[i];
                                    this['r' + n + 'Show'] = true;
                                    this['r' + n + 'Title'] = item.title ? item.title.replace(/<[^>]+>/g, '') : 'B站视频';
                                    this['r' + n + 'Bvid'] = item.bvid || '';
                                    this['r' + n + 'Cid'] = '';
                                    this['r' + n + 'Tag'] = this.formatVideoTag(item);
                                    var pic = item.pic || '/common/images/icon.png';
                                    if (0 === pic.indexOf('//')) pic = 'https:' + pic;
                                    if (pic.indexOf('hdslb.com') > 0 || pic.indexOf('biliimg.com') > 0) {
                                        if (pic.indexOf('@') > 0) pic = pic.split('@')[0];
                                        pic += '@336w_210h_1e_1c.jpg';
                                    }
                                    this['r' + n + 'Pic'] = pic;
                                }
                            },
                            formatVideoTag (item) {
                                var view = item.play || item.view || item.video_review || 0;
                                if (item.stat && item.stat.view) view = item.stat.view;
                                if (view > 10000) return (view / 10000).toFixed(1) + '万播放';
                                if (view > 0) return view + '播放';
                                return '搜索';
                            },
                            applyUpResults (list) {
                                this.stopSpinner();
                                var count = Math.min(8, list.length);
                                var arr = [];
                                var i = 0;
                                for(i = 0; i < count; i++){
                                    var item = list[i];
                                    var face = item.upic || item.face || '/common/images/icon.png';
                                    if (0 === face.indexOf('//')) face = 'https:' + face;
                                    if (face.indexOf('@') > 0) face = face.split('@')[0];
                                    if (face.indexOf('hdslb.com') > 0 || face.indexOf('biliimg.com') > 0) face += '@48w_48h_1e_1c.jpg';
                                    arr.push({
                                        name: item.uname || 'UP主',
                                        mid: '' + (item.mid || ''),
                                        fans: this.formatNum(item.fans || 0),
                                        face: face
                                    });
                                }
                                this.upResultList = arr;
                            },
                            openResult (n) {
                                _system.default.push({
                                    uri: '/video',
                                    params: {
                                        title: this['r' + n + 'Title'],
                                        bvid: this['r' + n + 'Bvid'],
                                        cid: this['r' + n + 'Cid'],
                                        stat: '搜索结果',
                                        pic: this['r' + n + 'Pic']
                                    }
                                });
                            },
                            openUpFromList (idx) {
                                var item = this.upResultList[idx];
                                if (item) _system.default.push({
                                    uri: '/uphome',
                                    params: {
                                        mid: item.mid,
                                        name: item.name,
                                        face: item.face
                                    }
                                });
                            },
                            openResult1 () {
                                this.openResult(1);
                            },
                            openResult2 () {
                                this.openResult(2);
                            },
                            openResult3 () {
                                this.openResult(3);
                            },
                            openResult4 () {
                                this.openResult(4);
                            },
                            openResult5 () {
                                this.openResult(5);
                            },
                            openResult6 () {
                                this.openResult(6);
                            },
                            openResult7 () {
                                this.openResult(7);
                            },
                            openResult8 () {
                                this.openResult(8);
                            },
                            back () {
                                this.clearCursorTimer();
                                _system.default.back();
                            },
                            onDestroy () {
                                this._hidden = true;
                                this.clearCursorTimer();
                                this.stopSpinner();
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
                                            "back"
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
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "title"
                                        ],
                                        value: "搜索"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "search-actions"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "search-btn"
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
                                                "search-btn-text"
                                            ],
                                            value: "返回"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "search-btn",
                                            "pink"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.doSearch(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "search-btn-text",
                                                "white"
                                            ],
                                            value: "搜索发送"
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "input-box"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.showKeyboard(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "input-text"
                                        ],
                                        value: function() {
                                            return _vm_.keyword;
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
                                        "tab-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "tab"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.switchVideo(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: function() {
                                                const $classValue$ = "tab-text " + _vm_.videoTabClass;
                                                if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                return $classValue$;
                                            },
                                            value: "搜视频"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "tab"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.switchUp(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: function() {
                                                const $classValue$ = "tab-text " + _vm_.upTabClass;
                                                if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                return $classValue$;
                                            },
                                            value: "搜UP主"
                                        }
                                    }, [])
                                ])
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
                                        return _vm_.showHistory;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "history-section"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "history-title"
                                                ],
                                                value: "历史搜索"
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "history-tags"
                                                ]
                                            }
                                        }, [
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.h1Show;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "history-tag"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.searchFromHistory1(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "history-tag-text"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.h1;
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
                                                        return _vm_.h2Show;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "history-tag"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.searchFromHistory2(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "history-tag-text"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.h2;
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
                                                        return _vm_.h3Show;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "history-tag"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.searchFromHistory3(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "history-tag-text"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.h3;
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
                                                        return _vm_.h4Show;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "history-tag"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.searchFromHistory4(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "history-tag-text"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.h4;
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
                                                        return _vm_.h5Show;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "history-tag"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.searchFromHistory5(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "history-tag-text"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.h5;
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
                                                        return _vm_.h6Show;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "history-tag"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.searchFromHistory6(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "history-tag-text"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.h6;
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
                                                        return _vm_.h7Show;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "history-tag"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.searchFromHistory7(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "history-tag-text"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.h7;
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
                                                        return _vm_.h8Show;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "history-tag"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.searchFromHistory8(evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "history-tag-text"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.h8;
                                                                }
                                                            }
                                                        }, [])
                                                    ])
                                                ];
                                            })
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "history-clear"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.clearHistory(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "history-clear-text"
                                                    ],
                                                    value: "清除历史"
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
                                        return _vm_.videoMode;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-results"
                                            ]
                                        }
                                    }, [
                                        aiot.__ci__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                shown: function() {
                                                    return _vm_.r1Show;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "result-card"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openResult1(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "thumb"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "thumb-img"
                                                                ],
                                                                src: function() {
                                                                    return _vm_.r1Pic;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cover-tag"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.r1Tag;
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "result-title"
                                                            ],
                                                            value: function() {
                                                                return _vm_.r1Title;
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
                                                    return _vm_.r2Show;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "result-card"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openResult2(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "thumb"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "thumb-img"
                                                                ],
                                                                src: function() {
                                                                    return _vm_.r2Pic;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cover-tag"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.r2Tag;
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "result-title"
                                                            ],
                                                            value: function() {
                                                                return _vm_.r2Title;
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
                                                    return _vm_.r3Show;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "result-card"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openResult3(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "thumb"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "thumb-img"
                                                                ],
                                                                src: function() {
                                                                    return _vm_.r3Pic;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cover-tag"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.r3Tag;
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "result-title"
                                                            ],
                                                            value: function() {
                                                                return _vm_.r3Title;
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
                                                    return _vm_.r4Show;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "result-card"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openResult4(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "thumb"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "thumb-img"
                                                                ],
                                                                src: function() {
                                                                    return _vm_.r4Pic;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cover-tag"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.r4Tag;
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "result-title"
                                                            ],
                                                            value: function() {
                                                                return _vm_.r4Title;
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
                                                    return _vm_.r5Show;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "result-card"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openResult5(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "thumb"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "thumb-img"
                                                                ],
                                                                src: function() {
                                                                    return _vm_.r5Pic;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cover-tag"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.r5Tag;
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "result-title"
                                                            ],
                                                            value: function() {
                                                                return _vm_.r5Title;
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
                                                    return _vm_.r6Show;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "result-card"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openResult6(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "thumb"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "thumb-img"
                                                                ],
                                                                src: function() {
                                                                    return _vm_.r6Pic;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cover-tag"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.r6Tag;
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "result-title"
                                                            ],
                                                            value: function() {
                                                                return _vm_.r6Title;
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
                                                    return _vm_.r7Show;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "result-card"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openResult7(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "thumb"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "thumb-img"
                                                                ],
                                                                src: function() {
                                                                    return _vm_.r7Pic;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cover-tag"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.r7Tag;
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "result-title"
                                                            ],
                                                            value: function() {
                                                                return _vm_.r7Title;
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
                                                    return _vm_.r8Show;
                                                }
                                            }
                                        }, function() {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "result-card"
                                                        ],
                                                        events: {
                                                            click: function(evt) {
                                                                return _vm_.openResult8(evt);
                                                            }
                                                        }
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "thumb"
                                                            ]
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "thumb-img"
                                                                ],
                                                                src: function() {
                                                                    return _vm_.r8Pic;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "cover-tag"
                                                                ],
                                                                value: function() {
                                                                    return _vm_.r8Tag;
                                                                }
                                                            }
                                                        }, [])
                                                    ]),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "result-title"
                                                            ],
                                                            value: function() {
                                                                return _vm_.r8Title;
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
                                        return _vm_.upMode;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("list", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "up-results"
                                            ]
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.upResultList;
                                                },
                                                key: "$idx",
                                                value: "up"
                                            }
                                        }, function($idx, up) {
                                            return [
                                                aiot.__ce__("list-item", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "up-list-item"
                                                        ],
                                                        type: "upcard"
                                                    }
                                                }, [
                                                    aiot.__ce__("div", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "up-card"
                                                            ],
                                                            events: {
                                                                click: function(evt) {
                                                                    return _vm_.openUpFromList($idx, evt);
                                                                }
                                                            }
                                                        }
                                                    }, [
                                                        aiot.__ce__("image", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "up-avatar"
                                                                ],
                                                                src: function() {
                                                                    return up.face;
                                                                }
                                                            }
                                                        }, []),
                                                        aiot.__ce__("div", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "up-info"
                                                                ]
                                                            }
                                                        }, [
                                                            aiot.__ce__("text", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "up-name"
                                                                    ],
                                                                    value: function() {
                                                                        return up.name;
                                                                    }
                                                                }
                                                            }, []),
                                                            aiot.__ce__("text", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "up-fans"
                                                                    ],
                                                                    value: function() {
                                                                        return "粉丝 " + up.fans;
                                                                    }
                                                                }
                                                            }, [])
                                                        ])
                                                    ])
                                                ])
                                            ];
                                        })
                                    ])
                                ];
                            }),
                            aiot.__cc__("input-method", {
                                __vm__: _vm_,
                                __opts__: {
                                    hide: function() {
                                        return !_vm_.keyboardShow;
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
