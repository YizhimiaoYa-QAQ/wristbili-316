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
                                height: "42px",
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
                                fontSize: "20px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "12px",
                                borderRadius: "24px",
                                backgroundColor: "#1a1a2e",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                paddingTop: "16px",
                                paddingRight: "16px",
                                paddingBottom: "16px",
                                paddingLeft: "16px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-icon-row"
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
                                    "status-dot"
                                ]
                            ],
                            {
                                width: "12px",
                                height: "12px",
                                borderRadius: "6px",
                                marginRight: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dot-on"
                                ]
                            ],
                            {
                                backgroundColor: "#4caf50"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dot-off"
                                ]
                            ],
                            {
                                backgroundColor: "#666666"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "dot-connecting"
                                ]
                            ],
                            {
                                backgroundColor: "#ff9800"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-title"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "18px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "status-desc"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "12px",
                                marginTop: "8px"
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
                                height: "52px",
                                marginTop: "8px",
                                borderRadius: "24px",
                                backgroundColor: "#1a1a2e",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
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
                                    "setting-title"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "15px",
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
                                color: "#fb7299",
                                fontSize: "18px",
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
                                fontSize: "20px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "caps-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "8px",
                                borderRadius: "24px",
                                backgroundColor: "#1a1a2e",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                paddingTop: "16px",
                                paddingRight: "16px",
                                paddingBottom: "16px",
                                paddingLeft: "16px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "caps-title"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "14px",
                                fontWeight: "bold",
                                marginBottom: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "caps-text"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.8)",
                                fontSize: "12px",
                                lines: 10
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "info-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "8px",
                                borderRadius: "24px",
                                backgroundColor: "#1a1a2e",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                paddingTop: "16px",
                                paddingRight: "16px",
                                paddingBottom: "16px",
                                paddingLeft: "16px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "info-title"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "14px",
                                fontWeight: "bold",
                                marginBottom: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "info-text"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: "11px",
                                marginTop: "4px"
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
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            private: {
                                statusText: '已关闭',
                                statusDesc: '网桥模式未开启',
                                statusDotClass: 'dot-off',
                                bridgeToggleText: '关',
                                bridgeEnabled: false,
                                showCaps: false,
                                capsText: '',
                                status: ''
                            },
                            onShow () {},
                            onInit () {
                                var self = this;
                                this.refreshStatus();
                                _fetchbridge.default.onStatusChange(function() {
                                    self.refreshStatus();
                                });
                            },
                            refreshStatus () {
                                var s = _fetchbridge.default.getStatus();
                                this.bridgeEnabled = 'disabled' !== _fetchbridge.default.getStatus();
                                if ('disabled' === s) {
                                    this.statusText = '已关闭';
                                    this.statusDesc = '网桥模式未开启，所有请求走直连';
                                    this.statusDotClass = 'dot-off';
                                    this.bridgeToggleText = '关';
                                    this.showCaps = false;
                                } else if ('connecting' === s) {
                                    this.statusText = '连接中...';
                                    this.statusDesc = '正在建立 interconnect 会话';
                                    this.statusDotClass = 'dot-connecting';
                                    this.bridgeToggleText = '开';
                                    this.showCaps = false;
                                } else if ('handshaking' === s) {
                                    this.statusText = '握手协商中...';
                                    this.statusDesc = '会话已建立，正在进行能力协商';
                                    this.statusDotClass = 'dot-connecting';
                                    this.bridgeToggleText = '开';
                                    this.showCaps = false;
                                } else if ('ready' === s) {
                                    this.statusText = '已就绪';
                                    this.statusDesc = '网桥连接正常，请求将通过网桥代理';
                                    this.statusDotClass = 'dot-on';
                                    this.bridgeToggleText = '开';
                                    this.showCaps = true;
                                    this.capsText = _fetchbridge.default.getNegotiatedText();
                                }
                            },
                            toggleBridge () {
                                _fetchbridge.default.toggle();
                                var self = this;
                                if (this._toggleTimer) clearTimeout(this._toggleTimer);
                                this._toggleTimer = setTimeout(function() {
                                    self._toggleTimer = null;
                                    self.refreshStatus();
                                }, 100);
                                if ('disabled' === _fetchbridge.default.getStatus()) this.status = '网桥已关闭';
                                else this.status = '网桥已开启，正在连接...';
                            },
                            testBridge () {
                                var self = this;
                                this.status = '正在测试...';
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/online',
                                    responseType: 'json',
                                    timeout: 15000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && 0 === data.code) self.status = '测试成功：网桥通信正常';
                                        else self.status = '测试完成：返回码 ' + (data ? data.code : '未知');
                                        self.refreshStatus();
                                    },
                                    fail: function() {
                                        self.status = '测试失败：请检查网桥连接';
                                        self.refreshStatus();
                                    }
                                });
                            },
                            back () {
                                _system.default.back();
                            },
                            onDestroy () {
                                if (this._toggleTimer) {
                                    clearTimeout(this._toggleTimer);
                                    this._toggleTimer = null;
                                }
                                _fetchbridge.default.onStatusChange(null);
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
                                        value: "⇦ 网桥"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "status-card"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "status-icon-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: function() {
                                                const $classValue$ = "status-dot " + _vm_.statusDotClass;
                                                if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                                return $classValue$;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "status-title"
                                            ],
                                            value: function() {
                                                return _vm_.statusText;
                                            }
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "status-desc"
                                        ],
                                        value: function() {
                                            return _vm_.statusDesc;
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
                                            return _vm_.toggleBridge(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-title"
                                        ],
                                        value: "网桥模式"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "setting-value"
                                        ],
                                        value: function() {
                                            return _vm_.bridgeToggleText;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.showCaps;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "caps-card"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "caps-title"
                                                ],
                                                value: "协商能力"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "caps-text"
                                                ],
                                                value: function() {
                                                    return _vm_.capsText;
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            }),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "info-card"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-title"
                                        ],
                                        value: "协议说明"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-text"
                                        ],
                                        value: "FetchBridge v3 协议"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-text"
                                        ],
                                        value: "通过 QAIC interconnect 通道代理 HTTP 请求至手机端网桥插件，支持分片传输与 ACK 流控。"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-text"
                                        ],
                                        value: "网桥未就绪时自动降级为直连 fetch。"
                                    }
                                }, [])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.bridgeEnabled;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "setting-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.testBridge(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "setting-title"
                                                ],
                                                value: "测试连接"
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
                                ];
                            }),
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
