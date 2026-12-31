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
                            paddingTop: "8px",
                            paddingRight: "8px",
                            paddingBottom: "8px",
                            paddingLeft: "8px",
                            position: "relative",
                            backgroundColor: "#000000",
                            backgroundImage: "/common/images/bg_pink.png",
                            backgroundSize: "120%",
                            backgroundPosition: "center -1px",
                            backgroundRepeat: "no-repeat"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-top"
                            ]
                        ],
                        {
                            width: "320px",
                            height: "58px",
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: "2px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-avatar"
                            ]
                        ],
                        {
                            width: "48px",
                            height: "48px",
                            borderRadius: "24px",
                            justifyContent: "center",
                            alignItems: "center",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-avatar-img"
                            ]
                        ],
                        {
                            width: "48px",
                            height: "48px",
                            borderRadius: "24px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-login-btn"
                            ]
                        ],
                        {
                            width: "48px",
                            height: "48px",
                            borderRadius: "24px",
                            backgroundColor: "#fb7299",
                            justifyContent: "center",
                            alignItems: "center",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-login-text"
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
                                "bili-search-bar"
                            ]
                        ],
                        {
                            flex: 1,
                            height: "48px",
                            marginLeft: "8px",
                            borderRadius: "24px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.18)",
                            borderRightColor: "rgba(255,255,255,0.18)",
                            borderBottomColor: "rgba(255,255,255,0.18)",
                            borderLeftColor: "rgba(255,255,255,0.18)",
                            flexDirection: "row",
                            alignItems: "center",
                            paddingTop: "0",
                            paddingRight: "14px",
                            paddingBottom: "0",
                            paddingLeft: "14px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-search-icon-img"
                            ]
                        ],
                        {
                            width: "22px",
                            height: "22px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-search-text"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.6)",
                            fontSize: "16px",
                            marginLeft: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-msg-btn"
                            ]
                        ],
                        {
                            width: "48px",
                            height: "48px",
                            marginLeft: "6px",
                            justifyContent: "center",
                            alignItems: "center",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-msg-icon-img"
                            ]
                        ],
                        {
                            width: "28px",
                            height: "28px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "nav-glass"
                            ]
                        ],
                        {
                            width: "320px",
                            height: "84px",
                            marginTop: "4px",
                            borderRadius: "20px",
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.14)",
                            borderRightColor: "rgba(255,255,255,0.14)",
                            borderBottomColor: "rgba(255,255,255,0.14)",
                            borderLeftColor: "rgba(255,255,255,0.14)",
                            flexDirection: "column",
                            paddingTop: "4px",
                            paddingRight: "6px",
                            paddingBottom: "4px",
                            paddingLeft: "6px",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-tabs"
                            ]
                        ],
                        {
                            width: "308px",
                            height: "46px",
                            flexDirection: "row",
                            alignItems: "center",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-tab"
                            ]
                        ],
                        {
                            flex: 1,
                            height: "46px",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "bili-tab-text"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.5)",
                            fontSize: "22px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "active-text"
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
                                "bili-tab-bar"
                            ]
                        ],
                        {
                            width: "24px",
                            height: "3px",
                            marginTop: "3px",
                            borderRadius: "2px",
                            backgroundColor: "#fb7299"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hide-bar"
                            ]
                        ],
                        {
                            opacity: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "section"
                            ]
                        ],
                        {
                            width: "308px",
                            height: "28px",
                            marginTop: "2px",
                            position: "relative",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "section-title"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "4px",
                            top: 0,
                            width: "160px",
                            height: "28px",
                            color: "#ffffff",
                            fontSize: "18px",
                            fontWeight: "bold",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "section-more"
                            ]
                        ],
                        {
                            position: "absolute",
                            right: "4px",
                            top: 0,
                            width: "136px",
                            height: "28px",
                            color: "#fb7299",
                            fontSize: "13px",
                            textAlign: "right",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-refresh-hint"
                            ]
                        ],
                        {
                            color: "#ffeb3b",
                            fontSize: "12px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "list"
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
                                "video-card"
                            ]
                        ],
                        {
                            width: "316px",
                            marginTop: "10px",
                            borderRadius: "16px",
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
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
                                "cover"
                            ]
                        ],
                        {
                            width: "304px",
                            height: "162px",
                            borderRadius: "12px",
                            backgroundColor: "#fb7299",
                            justifyContent: "flex-end",
                            alignItems: "flex-start",
                            flexShrink: 0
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
                            width: "304px",
                            height: "162px",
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
                            fontSize: "13px",
                            backgroundColor: "rgba(0, 0, 0, 0.48)",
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
                                "video-title"
                            ]
                        ],
                        {
                            width: "300px",
                            color: "#ffffff",
                            fontSize: "16px",
                            fontWeight: "bold",
                            marginTop: "8px",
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
                                "live-up-row"
                            ]
                        ],
                        {
                            width: "300px",
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: "6px",
                            paddingTop: "0",
                            paddingRight: "2px",
                            paddingBottom: "0",
                            paddingLeft: "2px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-up-face"
                            ]
                        ],
                        {
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            marginRight: "8px",
                            flexShrink: 0,
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "live-up-name"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.6)",
                            fontSize: "13px",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "error-hint"
                            ]
                        ],
                        {
                            width: "320px",
                            flexDirection: "column",
                            alignItems: "center",
                            marginTop: "20px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "error-hint-text"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.6)",
                            fontSize: "14px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "error-hint-btns"
                            ]
                        ],
                        {
                            width: "220px",
                            flexDirection: "row",
                            justifyContent: "center",
                            marginTop: "12px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hint-btn"
                            ]
                        ],
                        {
                            width: "90px",
                            height: "36px",
                            marginTop: "0",
                            marginRight: "6px",
                            marginBottom: "0",
                            marginLeft: "6px",
                            borderRadius: "18px",
                            backgroundColor: "rgba(255, 255, 255, 0.1)",
                            color: "#ffffff",
                            fontSize: "13px",
                            fontWeight: "bold",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hint-btn"
                            ],
                            [
                                0,
                                "retry"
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
                                "preload-img"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "0px",
                            top: "0px",
                            width: "1px",
                            height: "1px",
                            opacity: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hot-item"
                            ]
                        ],
                        {
                            width: "316px",
                            height: "42px",
                            marginTop: "6px",
                            borderRadius: "14px",
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
                            flexDirection: "row",
                            alignItems: "center",
                            paddingTop: "0",
                            paddingRight: "10px",
                            paddingBottom: "0",
                            paddingLeft: "10px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hot-rank"
                            ]
                        ],
                        {
                            width: "26px",
                            height: "26px",
                            borderRadius: "13px",
                            backgroundColor: "rgba(251, 114, 153, 0.4)",
                            color: "#ffffff",
                            fontSize: "13px",
                            fontWeight: "bold",
                            textAlign: "center",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hot-rank"
                            ],
                            [
                                0,
                                "gold"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(255, 215, 0, 0.5)"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hot-rank"
                            ],
                            [
                                0,
                                "silver"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(192, 192, 192, 0.5)"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hot-rank"
                            ],
                            [
                                0,
                                "bronze"
                            ]
                        ],
                        {
                            backgroundColor: "rgba(205, 127, 50, 0.5)"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hot-word"
                            ]
                        ],
                        {
                            flex: 1,
                            color: "#ffffff",
                            fontSize: "14px",
                            fontWeight: "bold",
                            marginLeft: "10px",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hot-list"
                            ]
                        ],
                        {
                            minHeight: "480px"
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
                            loadTip: '加载中',
                            logged: false,
                            userAvatar: '/common/images/icon.png',
                            isLoading: true,
                            showError: false,
                            loadedCount: 0,
                            spinTimer: null,
                            pendingPics: [],
                            picLoadIndex: 0,
                            picTimer: null,
                            preloadFrames: [],
                            preloadIndex: 0,
                            preloadTimer: null,
                            preloadFrame: '/common/images/icon.png',
                            refreshPage: 1,
                            cookie: '',
                            v1Title: '正在加载推荐',
                            v1Stat: 'api.bilibili.com',
                            v1Bvid: '',
                            v1Cid: '',
                            v1Pic: '/common/images/cover_loading.png',
                            v1Tag: '推荐',
                            v2Title: '正在加载推荐',
                            v2Stat: 'api.bilibili.com',
                            v2Bvid: '',
                            v2Cid: '',
                            v2Pic: '/common/images/cover_loading.png',
                            v2Tag: '推荐',
                            v3Title: '正在加载推荐',
                            v3Stat: 'api.bilibili.com',
                            v3Bvid: '',
                            v3Cid: '',
                            v3Pic: '/common/images/cover_loading.png',
                            v3Tag: '推荐',
                            v4Title: '正在加载推荐',
                            v4Stat: 'api.bilibili.com',
                            v4Bvid: '',
                            v4Cid: '',
                            v4Pic: '/common/images/cover_loading.png',
                            v4Tag: '推荐',
                            v5Title: '正在加载推荐',
                            v5Stat: 'api.bilibili.com',
                            v5Bvid: '',
                            v5Cid: '',
                            v5Pic: '/common/images/cover_loading.png',
                            v5Tag: '推荐',
                            v6Title: '正在加载推荐',
                            v6Stat: 'api.bilibili.com',
                            v6Bvid: '',
                            v6Cid: '',
                            v6Pic: '/common/images/cover_loading.png',
                            v6Tag: '推荐',
                            v7Title: '正在加载推荐',
                            v7Stat: 'api.bilibili.com',
                            v7Bvid: '',
                            v7Cid: '',
                            v7Pic: '/common/images/cover_loading.png',
                            v7Tag: '推荐',
                            v8Title: '正在加载推荐',
                            v8Stat: 'api.bilibili.com',
                            v8Bvid: '',
                            v8Cid: '',
                            v8Pic: '/common/images/cover_loading.png',
                            v8Tag: '推荐',
                            v9Title: '正在加载推荐',
                            v9Stat: 'api.bilibili.com',
                            v9Bvid: '',
                            v9Cid: '',
                            v9Pic: '/common/images/cover_loading.png',
                            v9Tag: '推荐',
                            v10Title: '正在加载推荐',
                            v10Stat: 'api.bilibili.com',
                            v10Bvid: '',
                            v10Cid: '',
                            v10Pic: '/common/images/cover_loading.png',
                            v10Tag: '推荐',
                            v11Title: '正在加载推荐',
                            v11Stat: 'api.bilibili.com',
                            v11Bvid: '',
                            v11Cid: '',
                            v11Pic: '/common/images/cover_loading.png',
                            v11Tag: '推荐',
                            v12Title: '正在加载推荐',
                            v12Stat: 'api.bilibili.com',
                            v12Bvid: '',
                            v12Cid: '',
                            v12Pic: '/common/images/cover_loading.png',
                            v12Tag: '推荐',
                            v13Title: '正在加载推荐',
                            v13Stat: 'api.bilibili.com',
                            v13Bvid: '',
                            v13Cid: '',
                            v13Pic: '/common/images/cover_loading.png',
                            v13Tag: '推荐',
                            v14Title: '正在加载推荐',
                            v14Stat: 'api.bilibili.com',
                            v14Bvid: '',
                            v14Cid: '',
                            v14Pic: '/common/images/cover_loading.png',
                            v14Tag: '推荐',
                            v15Title: '正在加载推荐',
                            v15Stat: 'api.bilibili.com',
                            v15Bvid: '',
                            v15Cid: '',
                            v15Pic: '/common/images/cover_loading.png',
                            v15Tag: '推荐',
                            v16Title: '正在加载推荐',
                            v16Stat: 'api.bilibili.com',
                            v16Bvid: '',
                            v16Cid: '',
                            v16Pic: '/common/images/cover_loading.png',
                            v16Tag: '推荐',
                            v17Title: '正在加载推荐',
                            v17Stat: 'api.bilibili.com',
                            v17Bvid: '',
                            v17Cid: '',
                            v17Pic: '/common/images/cover_loading.png',
                            v17Tag: '推荐',
                            v18Title: '正在加载推荐',
                            v18Stat: 'api.bilibili.com',
                            v18Bvid: '',
                            v18Cid: '',
                            v18Pic: '/common/images/cover_loading.png',
                            v18Tag: '推荐',
                            v19Title: '正在加载推荐',
                            v19Stat: 'api.bilibili.com',
                            v19Bvid: '',
                            v19Cid: '',
                            v19Pic: '/common/images/cover_loading.png',
                            v19Tag: '推荐',
                            v20Title: '正在加载推荐',
                            v20Stat: 'api.bilibili.com',
                            v20Bvid: '',
                            v20Cid: '',
                            v20Pic: '/common/images/cover_loading.png',
                            v20Tag: '推荐',
                            sectionTitle: '首页推荐',
                            showRecList: true,
                            showLiveList: false,
                            showHotList: false,
                            tabLiveClass: '',
                            tabRecClass: 'active-text',
                            tabHotClass: '',
                            tabLiveBarClass: 'hide-bar',
                            tabRecBarClass: '',
                            tabHotBarClass: 'hide-bar',
                            h1: '',
                            h1Show: false,
                            h2: '',
                            h2Show: false,
                            h3: '',
                            h3Show: false,
                            h4: '',
                            h4Show: false,
                            h5: '',
                            h5Show: false,
                            h6: '',
                            h6Show: false,
                            h7: '',
                            h7Show: false,
                            h8: '',
                            h8Show: false,
                            h9: '',
                            h9Show: false,
                            h10: '',
                            h10Show: false,
                            l1Title: '正在加载直播',
                            l1RoomId: '',
                            l1Pic: '/common/images/cover_loading.png',
                            l1Online: '0',
                            l1Uname: '',
                            l1Face: '/common/images/icon.png',
                            l1Uid: '',
                            l2Title: '正在加载直播',
                            l2RoomId: '',
                            l2Pic: '/common/images/cover_loading.png',
                            l2Online: '0',
                            l2Uname: '',
                            l2Face: '/common/images/icon.png',
                            l2Uid: '',
                            l3Title: '正在加载直播',
                            l3RoomId: '',
                            l3Pic: '/common/images/cover_loading.png',
                            l3Online: '0',
                            l3Uname: '',
                            l3Face: '/common/images/icon.png',
                            l3Uid: '',
                            l4Title: '正在加载直播',
                            l4RoomId: '',
                            l4Pic: '/common/images/cover_loading.png',
                            l4Online: '0',
                            l4Uname: '',
                            l4Face: '/common/images/icon.png',
                            l4Uid: '',
                            l5Title: '正在加载直播',
                            l5RoomId: '',
                            l5Pic: '/common/images/cover_loading.png',
                            l5Online: '0',
                            l5Uname: '',
                            l5Face: '/common/images/icon.png',
                            l5Uid: '',
                            l6Title: '正在加载直播',
                            l6RoomId: '',
                            l6Pic: '/common/images/cover_loading.png',
                            l6Online: '0',
                            l6Uname: '',
                            l6Face: '/common/images/icon.png',
                            l6Uid: '',
                            l7Title: '正在加载直播',
                            l7RoomId: '',
                            l7Pic: '/common/images/cover_loading.png',
                            l7Online: '0',
                            l7Uname: '',
                            l7Face: '/common/images/icon.png',
                            l7Uid: '',
                            l8Title: '正在加载直播',
                            l8RoomId: '',
                            l8Pic: '/common/images/cover_loading.png',
                            l8Online: '0',
                            l8Uname: '',
                            l8Face: '/common/images/icon.png',
                            l8Uid: '',
                            l9Title: '正在加载直播',
                            l9RoomId: '',
                            l9Pic: '/common/images/cover_loading.png',
                            l9Online: '0',
                            l9Uname: '',
                            l9Face: '/common/images/icon.png',
                            l9Uid: '',
                            l10Title: '正在加载直播',
                            l10RoomId: '',
                            l10Pic: '/common/images/cover_loading.png',
                            l10Online: '0',
                            l10Uname: '',
                            l10Face: '/common/images/icon.png',
                            l10Uid: '',
                            liveRetryCount: 0,
                            liveLoadError: false,
                            hotLoading: false
                        },
                        onInit () {
                            this._alive = true;
                            this._hidden = false;
                            this.startSpinner();
                            this.checkLoginAndLoad();
                            this.loadUserAvatar();
                        },
                        onShow () {
                            this._hidden = false;
                            if (this.preloadFrames && this.preloadIndex < this.preloadFrames.length) this.startFramePreloader();
                            if (this.pendingPics && this.picLoadIndex < this.pendingPics.length) this.resumePicLoader();
                        },
                        onHide () {
                            this._hidden = true;
                            this.stopPicLoader();
                            this.stopFramePreloader();
                            if (this.spinTimer) {
                                clearInterval(this.spinTimer);
                                this.spinTimer = null;
                            }
                        },
                        startSpinner () {
                            var self = this;
                            this.isLoading = true;
                            this.showError = false;
                            if (this.spinTimer) {
                                clearInterval(this.spinTimer);
                                this.spinTimer = null;
                            }
                        },
                        stopSpinner () {
                            this.isLoading = false;
                            if (this.spinTimer) {
                                clearInterval(this.spinTimer);
                                this.spinTimer = null;
                            }
                        },
                        switchTab (tab) {
                            if ('live' === tab) {
                                this.showLiveList = true;
                                this.showRecList = false;
                                this.showHotList = false;
                                this.tabLiveClass = 'active-text';
                                this.tabRecClass = '';
                                this.tabHotClass = '';
                                this.tabLiveBarClass = '';
                                this.tabRecBarClass = 'hide-bar';
                                this.tabHotBarClass = 'hide-bar';
                                this.sectionTitle = '直播推荐';
                                this.loadTip = '直播中';
                                if (!this.l1RoomId) this.loadLiveList();
                            } else if ('hot' === tab) {
                                this.showLiveList = false;
                                this.showRecList = false;
                                this.showHotList = true;
                                this.tabLiveClass = '';
                                this.tabRecClass = '';
                                this.tabHotClass = 'active-text';
                                this.tabLiveBarClass = 'hide-bar';
                                this.tabRecBarClass = 'hide-bar';
                                this.tabHotBarClass = '';
                                this.sectionTitle = 'B站热搜';
                                this.loadTip = '点击词搜索';
                                this.loadHotSearch();
                            } else {
                                this.showLiveList = false;
                                this.showRecList = true;
                                this.showHotList = false;
                                this.tabLiveClass = '';
                                this.tabRecClass = 'active-text';
                                this.tabHotClass = '';
                                this.tabLiveBarClass = 'hide-bar';
                                this.tabRecBarClass = '';
                                this.tabHotBarClass = 'hide-bar';
                                this.sectionTitle = '首页推荐';
                                this.loadTip = this.logged ? '个性化' : '热门';
                            }
                        },
                        formatOnline (num) {
                            if (!num) return '0';
                            if (num > 10000) return (num / 10000).toFixed(1) + '万';
                            return '' + num;
                        },
                        setLiveItem (index, item) {
                            if (!item) return;
                            this['l' + index + 'Title'] = item.title || '直播间';
                            this['l' + index + 'RoomId'] = item.roomid ? '' + item.roomid : '';
                            this['l' + index + 'Uname'] = item.uname || '主播';
                            this['l' + index + 'Online'] = this.formatOnline(item.online || 0) + '人气';
                            var pic = item.cover || item.user_cover || '/common/images/icon.png';
                            if (0 !== pic.indexOf('http') && 0 === pic.indexOf('//')) pic = 'https:' + pic;
                            if (pic.indexOf('hdslb.com') > 0 || pic.indexOf('biliimg.com') > 0) {
                                if (pic.indexOf('@') > 0) pic = pic.split('@')[0];
                                pic += '@312w_176h_1e_1c.jpg';
                            }
                            this['l' + index + 'Pic'] = pic;
                            var face = item.face || item.uface || item.user_cover || '/common/images/icon.png';
                            if (0 !== face.indexOf('http') && 0 === face.indexOf('//')) face = 'https:' + face;
                            if (face.indexOf('hdslb.com') > 0 || face.indexOf('biliimg.com') > 0) {
                                if (face.indexOf('@') > 0) face = face.split('@')[0];
                                face += '@40w_40h_1e_1c.jpg';
                            }
                            this['l' + index + 'Face'] = face;
                            this['l' + index + 'Uid'] = item.uid ? '' + item.uid : '';
                        },
                        loadLiveList () {
                            var self = this;
                            this.liveLoadError = false;
                            this.loadTip = '直播加载中...';
                            var urls = [
                                'https://api.live.bilibili.com/room/v2/Area/getRoomList?parent_area_id=0&area_id=0&sort_type=online&page=1&page_size=10',
                                'https://api.live.bilibili.com/room/v1/Area/getRoomList?parent_area_id=0&area_id=0&sort_type=online&page=1&page_size=10',
                                'https://api.live.bilibili.com/xlive/web-interface/v1/second/getList?platform=web&parent_area_id=0&area_id=0&page=1',
                                'https://api.live.bilibili.com/room/v1/AppIndex/getAllList?platform=ios&device=phone'
                            ];
                            var urlIndex = this.liveRetryCount;
                            if (urlIndex >= urls.length) urlIndex = urls.length - 1;
                            var url = urls[urlIndex];
                            _system2.default.fetch({
                                url: url,
                                header: {
                                    'User-Agent': 'Mozilla/5.0 BiliApp/7.0.0',
                                    Referer: 'https://live.bilibili.com/'
                                },
                                responseType: 'json',
                                timeout: 30000,
                                success: function(res) {
                                    if (!self._alive) return;
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    var list = [];
                                    if (data && data.data && data.data.list) list = data.data.list;
                                    else if (data && data.data && data.data.rooms) list = data.data.rooms;
                                    else if (data && data.data && data.data.room_list) list = data.data.room_list;
                                    else if (data && data.data && data.data.module_list) {
                                        var modules = data.data.module_list;
                                        var m = 0;
                                        for(m = 0; m < modules.length; m++)if (modules[m] && modules[m].list && modules[m].list.length > 0) list = list.concat(modules[m].list);
                                    } else if (data && data.data) {
                                        var keys = Object.keys(data.data);
                                        if (keys.length > 0 && data.data[keys[0]] && data.data[keys[0]].list) list = data.data[keys[0]].list;
                                    }
                                    if (list && list.length > 0) {
                                        self.liveRetryCount = 0;
                                        self.liveLoadError = false;
                                        self.loadTip = '直播中';
                                        for(var i = 1; i <= 10; i++)self.setLiveItem(i, list[i - 1]);
                                    } else self.onLiveFail();
                                },
                                fail: function() {
                                    if (!self._alive) return;
                                    self.onLiveFail();
                                }
                            });
                        },
                        onLiveFail () {
                            if (!this._alive) return;
                            this.liveRetryCount = this.liveRetryCount + 1;
                            if (this.liveRetryCount <= 4) {
                                this.loadTip = '直播重试(' + this.liveRetryCount + ')...';
                                var self = this;
                                if (this.liveRetryTimer) {
                                    clearTimeout(this.liveRetryTimer);
                                    this.liveRetryTimer = null;
                                }
                                this.liveRetryTimer = setTimeout(function() {
                                    self.liveRetryTimer = null;
                                    if (!self._alive) return;
                                    self.loadLiveList();
                                }, 3000);
                            } else {
                                this.liveLoadError = true;
                                this.loadTip = '点击刷新';
                            }
                        },
                        reloadLiveList () {
                            if (!this.showLiveList) return;
                            this.liveRetryCount = 0;
                            this.liveLoadError = false;
                            for(var i = 1; i <= 10; i++){
                                this['l' + i + 'Title'] = '正在加载直播';
                                this['l' + i + 'RoomId'] = '';
                                this['l' + i + 'Pic'] = '/common/images/cover_loading.png';
                                this['l' + i + 'Online'] = '0';
                                this['l' + i + 'Uname'] = '';
                            }
                            this.loadLiveList();
                        },
                        onTipClick () {
                            if (this.showLiveList) this.reloadLiveList();
                            else if (this.showHotList) this.refresh();
                        },
                        openLive (index) {
                            _system.default.push({
                                uri: '/live',
                                params: {
                                    roomId: this['l' + index + 'RoomId'],
                                    title: this['l' + index + 'Title'],
                                    uname: this['l' + index + 'Uname'],
                                    pic: this['l' + index + 'Pic']
                                }
                            });
                        },
                        openLive1 () {
                            this.openLive(1);
                        },
                        openLive2 () {
                            this.openLive(2);
                        },
                        openLive3 () {
                            this.openLive(3);
                        },
                        openLive4 () {
                            this.openLive(4);
                        },
                        openLive5 () {
                            this.openLive(5);
                        },
                        openLive6 () {
                            this.openLive(6);
                        },
                        openLive7 () {
                            this.openLive(7);
                        },
                        openLive8 () {
                            this.openLive(8);
                        },
                        openLive9 () {
                            this.openLive(9);
                        },
                        openLive10 () {
                            this.openLive(10);
                        },
                        loadUserAvatar () {
                            var self = this;
                            _system3.default.get({
                                key: 'bili_avatar_cached',
                                success: function(data) {
                                    if (data && data.length > 5) self.userAvatar = data;
                                    self.fetchAvatarFromV2();
                                },
                                fail: function() {
                                    self.fetchAvatarFromV2();
                                }
                            });
                        },
                        fetchAvatarFromV2 () {
                            var self = this;
                            _system3.default.get({
                                key: 'bili_cookie',
                                success: function(cookie) {
                                    if (!cookie || cookie.length < 10) return;
                                    _system2.default.fetch({
                                        url: 'https://app.bilibili.com/x/v2/account/myinfo',
                                        header: {
                                            Cookie: cookie,
                                            'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36'
                                        },
                                        responseType: 'json',
                                        timeout: 15000,
                                        success: function(res) {
                                            var data = res.data;
                                            if ('string' == typeof data) data = JSON.parse(data);
                                            if (data && 0 === data.code && data.data && data.data.face) {
                                                var face = data.data.face;
                                                if (0 !== face.indexOf('http') && 0 === face.indexOf('//')) face = 'https:' + face;
                                                if (face.indexOf('@') > 0) face = face.split('@')[0];
                                                if (face.indexOf('hdslb.com') > 0 || face.indexOf('biliimg.com') > 0) face += '@40w_40h_1e_1c.jpg';
                                                self.userAvatar = face;
                                                _system3.default.set({
                                                    key: 'bili_avatar_cached',
                                                    value: face
                                                });
                                            }
                                        },
                                        fail: function() {
                                            self.fetchAvatarFallback(cookie);
                                        }
                                    });
                                },
                                fail: function() {}
                            });
                        },
                        fetchAvatarFallback (cookie) {
                            var self = this;
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/nav',
                                header: {
                                    Cookie: cookie,
                                    'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36'
                                },
                                responseType: 'json',
                                timeout: 8000,
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && data.data && data.data.isLogin && data.data.face) {
                                        var face = data.data.face;
                                        if (0 !== face.indexOf('http') && 0 === face.indexOf('//')) face = 'https:' + face;
                                        if (face.indexOf('@') > 0) face = face.split('@')[0];
                                        if (face.indexOf('hdslb.com') > 0 || face.indexOf('biliimg.com') > 0) face += '@40w_40h_1e_1c.jpg';
                                        self.userAvatar = face;
                                        _system3.default.set({
                                            key: 'bili_avatar_cached',
                                            value: face
                                        });
                                    }
                                },
                                fail: function() {}
                            });
                        },
                        checkLoginAndLoad () {
                            var self = this;
                            this.showError = false;
                            _system3.default.get({
                                key: 'bili_cookie',
                                success: function(data) {
                                    self.cookie = data || '';
                                    self.logged = self.cookie.length > 10;
                                    _system3.default.get({
                                        key: 'bili_recmode',
                                        success: function(mode) {
                                            if ('popular' === mode) {
                                                self.logged = false;
                                                self.loadTip = '热门加载中';
                                            } else if ('personal' === mode) if (self.logged) self.loadTip = '个性化加载中';
                                            else {
                                                self.loadTip = '未登录，加载热门';
                                                self.logged = false;
                                            }
                                            else self.loadTip = self.logged ? '个性化加载中' : '热门加载中';
                                            self.loadPopular();
                                        },
                                        fail: function() {
                                            self.loadTip = self.logged ? '个性化加载中' : '热门加载中';
                                            self.loadPopular();
                                        }
                                    });
                                },
                                fail: function() {
                                    self.logged = false;
                                    self.loadTip = '热门加载中';
                                    self.loadPopular();
                                }
                            });
                        },
                        refresh () {
                            if (this.showLiveList) {
                                this.loadTip = '刷新中';
                                this.liveRetryCount = 0;
                                this.liveLoadError = false;
                                this.loadLiveList();
                                return;
                            }
                            if (this.showHotList) {
                                this.loadTip = '刷新中...';
                                this.loadHotSearch(true);
                                return;
                            }
                            this.loadTip = '刷新中';
                            this.showError = false;
                            this.startSpinner();
                            this.refreshPage = this.refreshPage + 1;
                            if (this.refreshPage > 5) this.refreshPage = 1;
                            this.loadPopular();
                        },
                        retryLoad () {
                            this.showError = false;
                            this.loadTip = '正在重试';
                            this.startSpinner();
                            this.checkLoginAndLoad();
                        },
                        formatStat (item) {
                            var view = item.stat && item.stat.view ? item.stat.view : 0;
                            if (view > 10000) return (view / 10000).toFixed(1) + '万播放';
                            return view + '播放';
                        },
                        setItem (index, item) {
                            if (!item) return;
                            this['v' + index + 'Title'] = item.title || 'B站推荐视频';
                            this['v' + index + 'Stat'] = this.formatStat(item);
                            this['v' + index + 'Bvid'] = item.bvid || '';
                            this['v' + index + 'Cid'] = item.cid ? '' + item.cid : '';
                            this['v' + index + 'Tag'] = this['v' + index + 'Stat'];
                            var lowPic = item.pic || '/common/images/icon.png';
                            if (0 === lowPic.indexOf('//')) lowPic = 'https:' + lowPic;
                            if (lowPic.indexOf('hdslb.com') > 0 || lowPic.indexOf('biliimg.com') > 0) {
                                if (lowPic.indexOf('@') > 0) lowPic = lowPic.split('@')[0];
                                lowPic += '@336w_210h_1e_1c.jpg';
                            }
                            this['v' + index + 'Pic'] = '/common/images/cover_loading.png';
                            if (this.pendingPics) this.pendingPics.push({
                                index: index,
                                pic: lowPic
                            });
                        },
                        applyList (list) {
                            var i = 0;
                            this.sectionTitle = '首页推荐';
                            this.stopPicLoader();
                            this.stopFramePreloader();
                            this.pendingPics = [];
                            for(i = 1; i <= 20; i++)this.setItem(i, list[i - 1]);
                            this.loadedCount = list.length;
                            if (list.length >= 3) this.stopSpinner();
                            this.startPicLoader();
                            this.buildPreloadFrames(list);
                            this.startFramePreloader();
                        },
                        cleanImageUrl (url) {
                            return ((globalThis && globalThis.__wbUtil) || global.__wbUtil).cleanImageUrl(url);
                        },
                        buildFrameUrls (pic) {
                            var cover = this.cleanImageUrl(pic);
                            var frames = [];
                            if (!cover) return frames;
                            if (cover.indexOf('hdslb.com') > 0 || cover.indexOf('biliimg.com') > 0) {
                                frames.push(cover + '@336w_210h_1e_1c.jpg');
                                frames.push(cover + '@208w_140h_1e_1c.jpg');
                            }
                            return frames;
                        },
                        buildPreloadFrames (list) {
                            var frames = [];
                            var i = 0;
                            var max = list.length > 4 ? 4 : list.length;
                            for(i = 0; i < max; i++)if (list[i] && list[i].pic) frames = frames.concat(this.buildFrameUrls(list[i].pic));
                            this.preloadFrames = frames;
                            this.preloadIndex = 0;
                        },
                        startFramePreloader () {
                            var self = this;
                            if (!this.preloadFrames || 0 === this.preloadFrames.length) return;
                            if (this._hidden || this.preloadTimer) return;
                            if (this.preloadIndex >= this.preloadFrames.length) this.preloadIndex = 0;
                            this.preloadFrame = this.preloadFrames[this.preloadIndex];
                            this.preloadTimer = setInterval(function() {
                                if (self._hidden) return;
                                self.preloadIndex = self.preloadIndex + 1;
                                if (self.preloadIndex >= self.preloadFrames.length) {
                                    self.stopFramePreloader();
                                    self.loadTip = self.logged ? '个性化 · 帧已预载' : '热门 · 帧已预载';
                                    return;
                                }
                                self.preloadFrame = self.preloadFrames[self.preloadIndex];
                            }, 300);
                        },
                        stopFramePreloader () {
                            if (this.preloadTimer) {
                                clearInterval(this.preloadTimer);
                                this.preloadTimer = null;
                            }
                        },
                        startPicLoader () {
                            var self = this;
                            this.picLoadIndex = 0;
                            if (this.picTimer) clearInterval(this.picTimer);
                            this.picTimer = null;
                            this.loadNextPics(3);
                            this.resumePicLoader();
                        },
                        loadNextPics (count) {
                            var self = this;
                            var n = 0;
                            while(n < count && self.picLoadIndex < self.pendingPics.length){
                                var item = self.pendingPics[self.picLoadIndex];
                                if (item) self['v' + item.index + 'Pic'] = item.pic;
                                self.picLoadIndex = self.picLoadIndex + 1;
                                n++;
                            }
                            if (self.picLoadIndex >= self.pendingPics.length) self.stopPicLoader();
                        },
                        resumePicLoader () {
                            var self = this;
                            if (this._hidden || this.picTimer) return;
                            if (!this.pendingPics || this.picLoadIndex >= this.pendingPics.length) return;
                            this.picTimer = setInterval(function() {
                                if (self._hidden) return;
                                self.loadNextPics(1);
                            }, 55);
                        },
                        stopPicLoader () {
                            if (this.picTimer) {
                                clearInterval(this.picTimer);
                                this.picTimer = null;
                            }
                        },
                        loadPopular () {
                            var self = this;
                            this.showError = false;
                            var url = this.logged ? 'https://api.bilibili.com/x/web-interface/index/top/feed/rcmd?ps=20&fresh_type=4&fresh_idx=' + this.refreshPage : 'https://api.bilibili.com/x/web-interface/popular?ps=20&pn=' + this.refreshPage;
                            _system2.default.fetch({
                                url: url,
                                header: this.logged ? {
                                    Cookie: this.cookie,
                                    'User-Agent': 'Mozilla/5.0'
                                } : {
                                    'User-Agent': 'Mozilla/5.0'
                                },
                                responseType: 'json',
                                timeout: 12000,
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    var list = [];
                                    if (data && data.data && data.data.item) list = data.data.item;
                                    else if (data && data.data && data.data.list) list = data.data.list;
                                    if (list && list.length > 0) {
                                        self.applyList(list);
                                        self.loadTip = self.logged ? '个性化' : '热门';
                                        self.sectionTitle = '首页推荐';
                                    } else if (self.logged) {
                                        self.logged = false;
                                        self.loadTip = '个性化失败，切热门';
                                        self.loadPopular();
                                    } else {
                                        self.loadTip = '无数据';
                                        self.isLoading = false;
                                        self.showError = true;
                                        if (self.spinTimer) {
                                            clearInterval(self.spinTimer);
                                            self.spinTimer = null;
                                        }
                                    }
                                },
                                fail: function() {
                                    if (self.logged) {
                                        self.logged = false;
                                        self.loadTip = '个性化失败，切热门';
                                        self.loadPopular();
                                    } else {
                                        self.loadTip = '网络失败';
                                        self.isLoading = false;
                                        self.showError = true;
                                        if (self.spinTimer) {
                                            clearInterval(self.spinTimer);
                                            self.spinTimer = null;
                                        }
                                    }
                                }
                            });
                        },
                        goSearch () {
                            _system.default.push({
                                uri: '/search'
                            });
                        },
                        goMy () {
                            _system.default.push({
                                uri: '/my'
                            });
                        },
                        goMessages () {
                            _system.default.push({
                                uri: '/messages'
                            });
                        },
                        loadHotSearch (force) {
                            var self = this;
                            if (!force && this.h1Show) return;
                            if (this.hotLoading) return;
                            this.hotLoading = true;
                            if (!force) this.loadTip = '加载中...';
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/search/square?limit=10',
                                header: {
                                    'User-Agent': 'Mozilla/5.0'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    self.hotLoading = false;
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    var list = [];
                                    if (data && data.data && data.data.trending && data.data.trending.list) list = data.data.trending.list;
                                    else if (data && data.data && data.data.list) list = data.data.list;
                                    if (list && list.length > 0) {
                                        var max = list.length > 10 ? 10 : list.length;
                                        var i = 0;
                                        for(i = 0; i < max; i++){
                                            var kw = list[i].keyword || list[i].show_name || list[i].name || list[i].title || '';
                                            self['h' + (i + 1)] = kw;
                                            self['h' + (i + 1) + 'Show'] = true;
                                        }
                                        self.loadTip = '点击词搜索';
                                    } else self.useHotFallback();
                                },
                                fail: function() {
                                    self.hotLoading = false;
                                    self.useHotFallback();
                                }
                            });
                        },
                        useHotFallback () {
                            var fallback = [
                                '热门动画',
                                '科技数码',
                                '音乐现场',
                                '游戏实况',
                                '鬼畜',
                                '影视剪辑',
                                '美食',
                                '学习',
                                '舞蹈',
                                '生活日常'
                            ];
                            var i = 0;
                            for(i = 0; i < 10; i++){
                                this['h' + (i + 1)] = fallback[i];
                                this['h' + (i + 1) + 'Show'] = true;
                            }
                            this.loadTip = '兜底热搜';
                        },
                        openHot (n) {
                            var kw = this['h' + n];
                            if (kw && kw.length > 0) _system.default.push({
                                uri: '/search',
                                params: {
                                    keyword: kw
                                }
                            });
                        },
                        openHot1 () {
                            this.openHot(1);
                        },
                        openHot2 () {
                            this.openHot(2);
                        },
                        openHot3 () {
                            this.openHot(3);
                        },
                        openHot4 () {
                            this.openHot(4);
                        },
                        openHot5 () {
                            this.openHot(5);
                        },
                        openHot6 () {
                            this.openHot(6);
                        },
                        openHot7 () {
                            this.openHot(7);
                        },
                        openHot8 () {
                            this.openHot(8);
                        },
                        openHot9 () {
                            this.openHot(9);
                        },
                        openHot10 () {
                            this.openHot(10);
                        },
                        goSettings () {
                            _system.default.push({
                                uri: '/settings'
                            });
                        },
                        doExit () {
                            _system.default.back();
                        },
                        openVideo (index) {
                            _system.default.push({
                                uri: '/video',
                                params: {
                                    title: this['v' + index + 'Title'],
                                    bvid: this['v' + index + 'Bvid'],
                                    cid: this['v' + index + 'Cid'],
                                    stat: this['v' + index + 'Stat'],
                                    pic: this['v' + index + 'Pic']
                                }
                            });
                        },
                        openVideo1 () {
                            this.openVideo(1);
                        },
                        openVideo2 () {
                            this.openVideo(2);
                        },
                        openVideo3 () {
                            this.openVideo(3);
                        },
                        openVideo4 () {
                            this.openVideo(4);
                        },
                        openVideo5 () {
                            this.openVideo(5);
                        },
                        openVideo6 () {
                            this.openVideo(6);
                        },
                        openVideo7 () {
                            this.openVideo(7);
                        },
                        openVideo8 () {
                            this.openVideo(8);
                        },
                        openVideo9 () {
                            this.openVideo(9);
                        },
                        openVideo10 () {
                            this.openVideo(10);
                        },
                        openVideo11 () {
                            this.openVideo(11);
                        },
                        openVideo12 () {
                            this.openVideo(12);
                        },
                        openVideo13 () {
                            this.openVideo(13);
                        },
                        openVideo14 () {
                            this.openVideo(14);
                        },
                        openVideo15 () {
                            this.openVideo(15);
                        },
                        openVideo16 () {
                            this.openVideo(16);
                        },
                        openVideo17 () {
                            this.openVideo(17);
                        },
                        openVideo18 () {
                            this.openVideo(18);
                        },
                        openVideo19 () {
                            this.openVideo(19);
                        },
                        openVideo20 () {
                            this.openVideo(20);
                        },
                        onDestroy () {
                            this._alive = false;
                            if (this.liveRetryTimer) {
                                clearTimeout(this.liveRetryTimer);
                                this.liveRetryTimer = null;
                            }
                            this.stopPicLoader();
                            this.stopFramePreloader();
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
                                    "bili-top"
                                ]
                            }
                        }, [
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.logged;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "bili-avatar"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.goMy(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bili-avatar-img"
                                                ],
                                                src: function() {
                                                    return _vm_.userAvatar;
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
                                        return !_vm_.logged;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "bili-login-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.goMy(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bili-login-text"
                                                ],
                                                value: "登录"
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "bili-search-bar"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.goSearch(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "bili-search-icon-img"
                                        ],
                                        src: "/common/images/icon_search.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "bili-search-text"
                                        ],
                                        value: "搜索视频和UP主"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "bili-msg-btn"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.goMessages(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "bili-msg-icon-img"
                                        ],
                                        src: "/common/images/icon_message.png"
                                    }
                                }, [])
                            ])
                        ]),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return !_vm_.showError;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "nav-glass"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "bili-tabs"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bili-tab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.switchTab("live", evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: function() {
                                                        const $classValue$ = "bili-tab-text " + _vm_.tabLiveClass;
                                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                        return $classValue$;
                                                    },
                                                    value: "直播"
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: function() {
                                                        const $classValue$ = "bili-tab-bar " + _vm_.tabLiveBarClass;
                                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                        return $classValue$;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bili-tab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.switchTab("rec", evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: function() {
                                                        const $classValue$ = "bili-tab-text " + _vm_.tabRecClass;
                                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                        return $classValue$;
                                                    },
                                                    value: "推荐"
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: function() {
                                                        const $classValue$ = "bili-tab-bar " + _vm_.tabRecBarClass;
                                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                        return $classValue$;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bili-tab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.switchTab("hot", evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: function() {
                                                        const $classValue$ = "bili-tab-text " + _vm_.tabHotClass;
                                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                        return $classValue$;
                                                    },
                                                    value: "热门"
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: function() {
                                                        const $classValue$ = "bili-tab-bar " + _vm_.tabHotBarClass;
                                                        if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                        return $classValue$;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "bili-tab"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goSettings(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "bili-tab-text"
                                                    ],
                                                    value: "设置"
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "section"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "section-title"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.refresh(evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.sectionTitle;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: function() {
                                                    const $classValue$ = "section-more " + (_vm_.liveLoadError ? "live-refresh-hint" : "");
                                                    if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                    return $classValue$;
                                                },
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.onTipClick(evt);
                                                    }
                                                },
                                                value: function() {
                                                    return _vm_.loadTip;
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
                                    return _vm_.showRecList && !_vm_.showError;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "list"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo1(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v1Pic;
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
                                                        return _vm_.v1Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v1Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo2(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v2Pic;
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
                                                        return _vm_.v2Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v2Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo3(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v3Pic;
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
                                                        return _vm_.v3Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v3Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo4(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v4Pic;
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
                                                        return _vm_.v4Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v4Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo5(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v5Pic;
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
                                                        return _vm_.v5Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v5Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo6(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v6Pic;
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
                                                        return _vm_.v6Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v6Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo7(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v7Pic;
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
                                                        return _vm_.v7Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v7Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo8(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v8Pic;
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
                                                        return _vm_.v8Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v8Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo9(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v9Pic;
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
                                                        return _vm_.v9Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v9Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo10(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v10Pic;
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
                                                        return _vm_.v10Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v10Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo11(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v11Pic;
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
                                                        return _vm_.v11Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v11Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo12(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v12Pic;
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
                                                        return _vm_.v12Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v12Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo13(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v13Pic;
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
                                                        return _vm_.v13Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v13Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo14(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v14Pic;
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
                                                        return _vm_.v14Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v14Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo15(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v15Pic;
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
                                                        return _vm_.v15Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v15Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo16(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v16Pic;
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
                                                        return _vm_.v16Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v16Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo17(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v17Pic;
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
                                                        return _vm_.v17Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v17Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo18(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v18Pic;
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
                                                        return _vm_.v18Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v18Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo19(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v19Pic;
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
                                                        return _vm_.v19Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v19Title;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openVideo20(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.v20Pic;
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
                                                        return _vm_.v20Tag;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v20Title;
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
                                    return _vm_.showRecList && !_vm_.showError;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "preload-img"
                                        ],
                                        src: function() {
                                            return _vm_.preloadFrame;
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.showError;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "error-hint"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "error-hint-text"
                                            ],
                                            value: "网络错误，请检查连接"
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "error-hint-btns"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-btn",
                                                    "retry"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.retryLoad(evt);
                                                    }
                                                },
                                                value: "重试"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.doExit(evt);
                                                    }
                                                },
                                                value: "退出"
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
                                    return _vm_.showLiveList && !_vm_.showError;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "list"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive1(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l1Pic;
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
                                                        return _vm_.l1Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l1Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp1(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l1Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l1Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive2(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l2Pic;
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
                                                        return _vm_.l2Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l2Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp2(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l2Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l2Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive3(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l3Pic;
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
                                                        return _vm_.l3Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l3Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp3(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l3Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l3Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive4(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l4Pic;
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
                                                        return _vm_.l4Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l4Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp4(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l4Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l4Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive5(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l5Pic;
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
                                                        return _vm_.l5Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l5Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp5(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l5Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l5Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive6(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l6Pic;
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
                                                        return _vm_.l6Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l6Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp6(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l6Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l6Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive7(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l7Pic;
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
                                                        return _vm_.l7Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l7Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp7(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l7Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l7Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive8(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l8Pic;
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
                                                        return _vm_.l8Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l8Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp8(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l8Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l8Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive9(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l9Pic;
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
                                                        return _vm_.l9Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l9Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp9(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l9Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l9Uname;
                                                    }
                                                }
                                            }, [])
                                        ])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openLive10(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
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
                                                        return _vm_.l10Pic;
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
                                                        return _vm_.l10Online;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.l10Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "live-up-row"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.goLiveUp10(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-face"
                                                    ],
                                                    src: function() {
                                                        return _vm_.l10Face;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "live-up-name"
                                                    ],
                                                    value: function() {
                                                        return _vm_.l10Uname;
                                                    }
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
                                    return _vm_.showHotList && !_vm_.showError;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "list",
                                            "hot-list"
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
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot1(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank",
                                                            "gold"
                                                        ],
                                                        value: "1"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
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
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot2(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank",
                                                            "silver"
                                                        ],
                                                        value: "2"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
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
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot3(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank",
                                                            "bronze"
                                                        ],
                                                        value: "3"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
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
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot4(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank"
                                                        ],
                                                        value: "4"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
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
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot5(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank"
                                                        ],
                                                        value: "5"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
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
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot6(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank"
                                                        ],
                                                        value: "6"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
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
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot7(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank"
                                                        ],
                                                        value: "7"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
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
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot8(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank"
                                                        ],
                                                        value: "8"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
                                                        ],
                                                        value: function() {
                                                            return _vm_.h8;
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
                                                return _vm_.h9Show;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot9(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank"
                                                        ],
                                                        value: "9"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
                                                        ],
                                                        value: function() {
                                                            return _vm_.h9;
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
                                                return _vm_.h10Show;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "hot-item"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.openHot10(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-rank"
                                                        ],
                                                        value: "10"
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "hot-word"
                                                        ],
                                                        value: function() {
                                                            return _vm_.h10;
                                                        }
                                                    }
                                                }, [])
                                            ])
                                        ];
                                    })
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
