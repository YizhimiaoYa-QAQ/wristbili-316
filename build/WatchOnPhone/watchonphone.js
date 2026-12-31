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
                                "qr-card"
                            ]
                        ],
                        {
                            width: "280px",
                            backgroundColor: "#1a1a1a",
                            borderRadius: "20px",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
                            paddingTop: "20px",
                            paddingRight: "20px",
                            paddingBottom: "20px",
                            paddingLeft: "20px",
                            flexDirection: "column",
                            alignItems: "center",
                            marginTop: "20px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "qr-title"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "16px",
                            fontWeight: "bold",
                            marginBottom: "14px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "qr-img"
                            ]
                        ],
                        {
                            width: "160px",
                            height: "160px",
                            borderRadius: "8px",
                            backgroundColor: "#ffffff"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "qr-hint"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.5)",
                            fontSize: "11px",
                            marginTop: "12px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "qr-url"
                            ]
                        ],
                        {
                            color: "rgba(251, 114, 153, 0.6)",
                            fontSize: "9px",
                            marginTop: "6px",
                            textAlign: "center",
                            lines: 2,
                            textOverflow: "ellipsis"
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
                            marginTop: "12px"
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
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            pageTitle: '手机上看',
                            qrTitle: '扫码观看',
                            qrUrl: '',
                            qrUrlText: '',
                            qrHint: '用手机扫描二维码即可观看',
                            note: ''
                        },
                        onInit () {
                            var type = this.type || 'video';
                            var id = this.id || '';
                            var watchUrl = '';
                            if ('live' === type) {
                                this.pageTitle = '手机看直播';
                                this.qrTitle = '扫码看直播';
                                this.qrHint = '用手机扫描二维码即可观看直播';
                                watchUrl = 'https://live.bilibili.com/' + id;
                            } else {
                                this.pageTitle = '手机上看';
                                this.qrTitle = '扫码观看';
                                this.qrHint = '用手机扫描二维码即可在手机上观看';
                                watchUrl = 'https://www.bilibili.com/video/' + id;
                            }
                            this.qrUrlText = watchUrl;
                            var encoded = encodeURIComponent(watchUrl);
                            this.qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=1&color=000000&bgcolor=ffffff&qzone=0&data=' + encoded;
                            this.note = '二维码加载中...';
                        },
                        onShow () {},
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
                                    value: function() {
                                        return _vm_.pageTitle;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "qr-card"
                                ]
                            }
                        }, [
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "qr-title"
                                    ],
                                    value: function() {
                                        return _vm_.qrTitle;
                                    }
                                }
                            }, []),
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "qr-img"
                                    ],
                                    src: function() {
                                        return _vm_.qrUrl;
                                    }
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "qr-hint"
                                    ],
                                    value: function() {
                                        return _vm_.qrHint;
                                    }
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "qr-url"
                                    ],
                                    value: function() {
                                        return _vm_.qrUrlText;
                                    }
                                }
                            }, [])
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
