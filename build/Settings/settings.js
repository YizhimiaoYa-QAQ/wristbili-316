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
                                flexDirection: "column",
                                alignItems: "center",
                                backgroundColor: "#000000",
                                backgroundImage: "/common/images/bg_blue.png",
                                backgroundSize: "120%",
                                backgroundPosition: "center -1px",
                                backgroundRepeat: "no-repeat",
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
                                    "header"
                                ]
                            ],
                            {
                                width: "316px",
                                height: "50px",
                                flexDirection: "row",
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
                                fontSize: "24px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "app-card"
                                ]
                            ],
                            {
                                width: "316px",
                                height: "84px",
                                marginTop: "12px",
                                borderRadius: "24px",
                                backgroundColor: "rgba(233, 30, 99, 0.25)",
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
                                paddingRight: "16px",
                                paddingBottom: "0",
                                paddingLeft: "16px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "app-info"
                                ]
                            ],
                            {
                                flex: 1,
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "app-name"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "24px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "app-sub"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.75)",
                                fontSize: "12px",
                                marginTop: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "app-dev"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.55)",
                                fontSize: "11px",
                                marginTop: "2px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "app-arrow"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.6)",
                                fontSize: "22px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "app-icon"
                                ]
                            ],
                            {
                                width: "36px",
                                height: "36px",
                                borderRadius: "18px",
                                marginRight: "14px",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "account-card"
                                ]
                            ],
                            {
                                width: "316px",
                                height: "76px",
                                marginTop: "8px",
                                borderRadius: "24px",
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
                                alignItems: "center",
                                paddingTop: "0",
                                paddingRight: "16px",
                                paddingBottom: "0",
                                paddingLeft: "16px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "account-avatar"
                                ]
                            ],
                            {
                                width: "48px",
                                height: "48px",
                                borderRadius: "24px",
                                marginRight: "14px",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "account-info"
                                ]
                            ],
                            {
                                flex: 1,
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "account-name"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "20px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "account-sub"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "12px",
                                marginTop: "3px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "setting-card"
                                ]
                            ],
                            {
                                width: "316px",
                                height: "92px",
                                marginTop: "8px",
                                borderRadius: "24px",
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
                                alignItems: "center",
                                paddingTop: "0",
                                paddingRight: "20px",
                                paddingBottom: "0",
                                paddingLeft: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "row-icon"
                                ]
                            ],
                            {
                                width: "52px",
                                height: "52px",
                                borderRadius: "26px",
                                backgroundColor: "rgba(255, 255, 255, 0.08)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)",
                                marginRight: "18px",
                                flexShrink: 0,
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "row-icon-img"
                                ]
                            ],
                            {
                                width: "44px",
                                height: "44px",
                                borderRadius: "22px",
                                marginRight: "18px",
                                flexShrink: 0
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "icon-text"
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
                                    "bridge-icon"
                                ]
                            ],
                            {
                                backgroundColor: "rgba(255, 255, 255, 0.08)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "setting-title"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "24px",
                                fontWeight: "bold",
                                flex: 1
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "setting-value"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "26px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "setting-arrow"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "30px"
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
                                width: "292px",
                                color: "rgba(255, 255, 255, 0.4)",
                                fontSize: "11px",
                                marginTop: "10px",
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
                        var _system = _interopRequireDefault($app_require$1("@app-module/system.router"));
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        var _system3 = _interopRequireDefault($app_require$1("@app-module/system.brightness"));
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            private: {
                                status: '',
                                recMode: 'auto',
                                recModeName: '自动',
                                recModeNum: '3',
                                playSource: 'server',
                                playSourceName: '服务器',
                                serverAddr: '',
                                transcodeQuality: 'standard',
                                transcodeQualityName: '标准',
                                frameRate: 20,
                                frameRateName: '20 fps',
                                bridgeStatusName: '关闭',
                                accountAvatar: '/common/images/icon.png',
                                accountName: '未登录',
                                accountStatus: '点击登录账号',
                                keepScreenOn: true,
                                keepScreenOnText: '开'
                            },
                            onInit () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_recmode',
                                    success: function(data) {
                                        if ('personal' === data || 'popular' === data || 'auto' === data) self.recMode = data;
                                        self.updateRecMode();
                                    },
                                    fail: function() {
                                        self.updateRecMode();
                                    }
                                });
                                _system2.default.get({
                                    key: 'bili_playsource',
                                    success: function(data) {
                                        if ('cover' === data) {
                                            self.playSource = 'cover';
                                            self.playSourceName = '封面';
                                        } else if ('transcode' === data) {
                                            self.playSource = 'transcode';
                                            self.playSourceName = '转码';
                                        } else {
                                            self.playSource = 'server';
                                            self.playSourceName = '服务器';
                                        }
                                    },
                                    fail: function() {
                                        self.playSource = 'server';
                                        self.playSourceName = '服务器';
                                    }
                                });
                                _system2.default.get({
                                    key: 'bili_transcode_quality',
                                    success: function(data) {
                                        if ('120p' === data || '480p' === data || '1080p' === data) self.transcodeQuality = data;
                                        else self.transcodeQuality = 'standard';
                                        self.updateTranscodeQuality();
                                    },
                                    fail: function() {
                                        self.transcodeQuality = 'standard';
                                        self.updateTranscodeQuality();
                                    }
                                });
                                this.loadAccountInfo();
                                this.updateBridgeStatus();
                                this.loadKeepScreenOn();
                                this.loadFrameRate();
                            },
                            onShow () {
                                this.loadAccountInfo();
                                this.updateBridgeStatus();
                                this.loadKeepScreenOn();
                            },
                            updateBridgeStatus () {
                                var s = _fetchbridge.default.getStatus();
                                if ('disabled' === s) this.bridgeStatusName = '关闭';
                                else if ('ready' === s) this.bridgeStatusName = '就绪';
                                else this.bridgeStatusName = '连接中';
                            },
                            goBridge () {
                                _system.default.push({
                                    uri: '/bridge'
                                });
                            },
                            loadAccountInfo () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_cookie',
                                    success: function(cookie) {
                                        if (cookie && cookie.length > 10) {
                                            self.accountName = '已登录';
                                            self.accountStatus = '查看个人主页';
                                            _system2.default.get({
                                                key: 'bili_avatar_cached',
                                                success: function(avatar) {
                                                    if (avatar && avatar.length > 5) self.accountAvatar = avatar;
                                                },
                                                fail: function() {}
                                            });
                                            _system2.default.get({
                                                key: 'bili_uname_cached',
                                                success: function(uname) {
                                                    if (uname && uname.length > 0) self.accountName = uname;
                                                },
                                                fail: function() {}
                                            });
                                        } else {
                                            self.accountName = '未登录';
                                            self.accountStatus = '点击登录账号';
                                        }
                                    },
                                    fail: function() {
                                        self.accountName = '未登录';
                                        self.accountStatus = '点击登录账号';
                                    }
                                });
                            },
                            goMy () {
                                _system.default.push({
                                    uri: '/my'
                                });
                            },
                            updateRecMode () {
                                if ('personal' === this.recMode) {
                                    this.recModeName = '个性化';
                                    this.recModeNum = '1';
                                } else if ('popular' === this.recMode) {
                                    this.recModeName = '热门';
                                    this.recModeNum = '2';
                                } else {
                                    this.recModeName = '自动';
                                    this.recModeNum = '3';
                                }
                            },
                            switchRecMode () {
                                if ('auto' === this.recMode) this.recMode = 'personal';
                                else if ('personal' === this.recMode) this.recMode = 'popular';
                                else this.recMode = 'auto';
                                _system2.default.set({
                                    key: 'bili_recmode',
                                    value: this.recMode
                                });
                                this.updateRecMode();
                                this.status = '已设为：' + this.recModeName;
                            },
                            goServerConfig () {
                                _system.default.push({
                                    uri: '/serverconfig'
                                });
                            },
                            togglePlaySource () {
                                if ('server' === this.playSource) {
                                    this.playSource = 'transcode';
                                    this.playSourceName = '转码';
                                } else if ('transcode' === this.playSource) {
                                    this.playSource = 'cover';
                                    this.playSourceName = '封面';
                                } else {
                                    this.playSource = 'server';
                                    this.playSourceName = '服务器';
                                }
                                _system2.default.set({
                                    key: 'bili_playsource',
                                    value: this.playSource
                                });
                            },
                            updateTranscodeQuality () {
                                if ('120p' === this.transcodeQuality) this.transcodeQualityName = '120P';
                                else if ('480p' === this.transcodeQuality) this.transcodeQualityName = '480P';
                                else if ('1080p' === this.transcodeQuality) this.transcodeQualityName = '1080P';
                                else this.transcodeQualityName = '标准';
                            },
                            switchTranscodeQuality () {
                                if ('120p' === this.transcodeQuality) this.transcodeQuality = 'standard';
                                else if ('standard' === this.transcodeQuality) this.transcodeQuality = '480p';
                                else if ('480p' === this.transcodeQuality) this.transcodeQuality = '1080p';
                                else this.transcodeQuality = '120p';
                                _system2.default.set({
                                    key: 'bili_transcode_quality',
                                    value: this.transcodeQuality
                                });
                                this.updateTranscodeQuality();
                                this.status = '转码画质已设为：' + this.transcodeQualityName;
                            },
                            updateFrameRate () {
                                this.frameRateName = this.frameRate + ' fps';
                            },
                            loadFrameRate () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_frame_rate',
                                    success: function(data) {
                                        var n = parseInt(data, 10);
                                        if (15 === n || 20 === n || 25 === n || 30 === n) self.frameRate = n;
                                        else self.frameRate = 20;
                                        self.updateFrameRate();
                                    },
                                    fail: function() {
                                        self.frameRate = 20;
                                        self.updateFrameRate();
                                    }
                                });
                            },
                            switchFrameRate () {
                                if (15 === this.frameRate) this.frameRate = 20;
                                else if (20 === this.frameRate) this.frameRate = 25;
                                else if (25 === this.frameRate) this.frameRate = 30;
                                else if (30 === this.frameRate) this.frameRate = 15;
                                else this.frameRate = 20;
                                _system2.default.set({
                                    key: 'bili_frame_rate',
                                    value: '' + this.frameRate
                                });
                                this.updateFrameRate();
                                this.status = '帧率已设为：' + this.frameRateName;
                            },
                            loadKeepScreenOn () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_keep_screen_on',
                                    success: function(data) {
                                        self.keepScreenOn = 'false' !== data;
                                        self.keepScreenOnText = self.keepScreenOn ? '开' : '关';
                                        _system3.default.setKeepScreenOn({
                                            keepScreenOn: self.keepScreenOn,
                                            success: function() {},
                                            fail: function() {}
                                        });
                                    },
                                    fail: function() {
                                        self.keepScreenOn = true;
                                        self.keepScreenOnText = '开';
                                        _system3.default.setKeepScreenOn({
                                            keepScreenOn: true,
                                            success: function() {},
                                            fail: function() {}
                                        });
                                    }
                                });
                            },
                            toggleKeepScreenOn () {
                                this.keepScreenOn = !this.keepScreenOn;
                                this.keepScreenOnText = this.keepScreenOn ? '开' : '关';
                                _system2.default.set({
                                    key: 'bili_keep_screen_on',
                                    value: this.keepScreenOn ? 'true' : 'false'
                                });
                                _system3.default.setKeepScreenOn({
                                    keepScreenOn: this.keepScreenOn,
                                    success: function() {},
                                    fail: function() {}
                                });
                                this.status = '屏幕常亮已' + (this.keepScreenOn ? '开启' : '关闭');
                            },
                            goSelectSplash () {
                                _system.default.push({
                                    uri: '/selectsplash'
                                });
                            },
                            goCache () {
                                _system.default.push({
                                    uri: '/cache'
                                });
                            },
                            doLogout () {
                                _system2.default.delete({
                                    key: 'bili_cookie'
                                });
                                _system2.default.delete({
                                    key: 'bili_login_ok'
                                });
                                _system2.default.delete({
                                    key: 'bili_login_url'
                                });
                                _system2.default.delete({
                                    key: 'bili_avatar_cached'
                                });
                                _system2.default.delete({
                                    key: 'bili_uname_cached'
                                });
                                _system2.default.set({
                                    key: 'bili_recmode',
                                    value: 'popular'
                                });
                                this.recMode = 'popular';
                                this.updateRecMode();
                                this.accountName = '未登录';
                                this.accountStatus = '点击登录账号';
                                this.accountAvatar = '/common/images/icon.png';
                                this.status = '已退出登录';
                            },
                            goDeveloper () {
                                _system.default.push({
                                    uri: '/developer'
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
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "back-text"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.back(evt);
                                            }
                                        },
                                        value: "⇦ 设置"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "app-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.goDeveloper(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "app-icon"
                                        ],
                                        src: "/common/images/settings_about.png"
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "app-info"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "app-name"
                                            ],
                                            value: "WristBili"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "app-sub"
                                            ],
                                            value: "版本: v3.1.0 手环版"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "app-dev"
                                            ],
                                            value: "开发者: @Velvetine"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "app-arrow"
                                        ],
                                        value: "›"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "account-card"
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
                                            "account-avatar"
                                        ],
                                        src: function() {
                                            return _vm_.accountAvatar;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "account-info"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-name"
                                            ],
                                            value: function() {
                                                return _vm_.accountName;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-sub"
                                            ],
                                            value: function() {
                                                return _vm_.accountStatus;
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "app-arrow"
                                        ],
                                        value: "›"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.switchRecMode(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon-img"
                                        ],
                                        src: "/common/images/settings_freshtype.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "视频推荐相关性"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-value"
                                        ],
                                        value: function() {
                                            return _vm_.recModeNum;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.togglePlaySource(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon-img"
                                        ],
                                        src: "/common/images/settings_playsource.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "播放源"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-value"
                                        ],
                                        value: function() {
                                            return _vm_.playSourceName;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.switchTranscodeQuality(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon-img"
                                        ],
                                        src: "/common/images/settings_quality.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "转码画质"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-value"
                                        ],
                                        value: function() {
                                            return _vm_.transcodeQualityName;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.switchFrameRate(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon-img"
                                        ],
                                        src: "/common/images/settings_quality.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "帧率"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-value"
                                        ],
                                        value: function() {
                                            return _vm_.frameRateName;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.goBridge(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon",
                                            "bridge-icon"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "icon-text"
                                            ],
                                            value: "⇄"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "网桥"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-value"
                                        ],
                                        value: function() {
                                            return _vm_.bridgeStatusName;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.toggleKeepScreenOn(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon-img"
                                        ],
                                        src: "/common/images/settings_keepscreen.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "屏幕常亮"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-value"
                                        ],
                                        value: function() {
                                            return _vm_.keepScreenOnText;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.goSelectSplash(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon-img"
                                        ],
                                        src: "/common/images/settings_startuppage.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "更换开屏"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-arrow"
                                        ],
                                        value: "›"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.goCache(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon-img"
                                        ],
                                        src: "/common/images/settings_removetmp.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "清除缓存"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-arrow"
                                        ],
                                        value: "›"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "setting-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.doLogout(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "row-icon-img"
                                        ],
                                        src: "/common/images/settings_logout.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "退出登录"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-arrow"
                                        ],
                                        value: "›"
                                    }
                                }, [])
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
