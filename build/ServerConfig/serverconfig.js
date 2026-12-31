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
                    "./src/common/scripts/segmentserver.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/common/scripts/segmentserver.js"](module, exports, __webpack_require__);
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
                                height: "480px",
                                flexDirection: "column",
                                alignItems: "center",
                                backgroundColor: "#000000",
                                paddingTop: "10px",
                                paddingRight: "10px",
                                paddingBottom: "10px",
                                paddingLeft: "10px",
                                overflow: "hidden"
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
                                height: "44px",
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
                                width: "28px",
                                height: "28px",
                                borderRadius: "14px",
                                marginRight: "10px"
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
                                fontSize: "22px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "8px",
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
                                flexDirection: "column",
                                paddingTop: "12px",
                                paddingRight: "12px",
                                paddingBottom: "12px",
                                paddingLeft: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-label"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.7)",
                                fontSize: "14px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "label-row"
                                ]
                            ],
                            {
                                width: "292px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: "8px"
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
                                color: "#fb7299",
                                fontSize: "14px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "addr-box"
                                ]
                            ],
                            {
                                width: "292px",
                                height: "44px",
                                borderRadius: "10px",
                                backgroundColor: "rgba(0, 0, 0, 0.45)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.2)",
                                borderRightColor: "rgba(255,255,255,0.2)",
                                borderBottomColor: "rgba(255,255,255,0.2)",
                                borderLeftColor: "rgba(255,255,255,0.2)",
                                flexDirection: "row",
                                alignItems: "center",
                                paddingTop: "0",
                                paddingRight: "8px",
                                paddingBottom: "0",
                                paddingLeft: "8px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "addr-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "13px",
                                lines: 2
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-row"
                                ]
                            ],
                            {
                                width: "316px",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-save"
                                ]
                            ],
                            {
                                width: "150px",
                                height: "44px",
                                borderRadius: "22px",
                                backgroundColor: "rgba(251, 114, 153, 0.5)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-test"
                                ]
                            ],
                            {
                                width: "150px",
                                height: "44px",
                                borderRadius: "22px",
                                backgroundColor: "rgba(255, 255, 255, 0.15)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "17px",
                                fontWeight: "bold"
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
                                width: "296px",
                                color: "rgba(255, 255, 255, 0.85)",
                                fontSize: "14px",
                                marginTop: "10px",
                                textAlign: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "8px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-row"
                                ]
                            ],
                            {
                                width: "316px",
                                flexDirection: "row",
                                justifyContent: "center",
                                marginBottom: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-key"
                                ]
                            ],
                            {
                                width: "29px",
                                height: "38px",
                                marginLeft: "1px",
                                marginRight: "1px",
                                borderRadius: "6px",
                                backgroundColor: "rgba(255, 255, 255, 0.16)",
                                justifyContent: "center",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-key-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "15px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-macro"
                                ]
                            ],
                            {
                                width: "60px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-macro-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "11px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-fn"
                                ]
                            ],
                            {
                                width: "60px",
                                backgroundColor: "rgba(251, 114, 153, 0.35)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "kb-fn-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "14px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "hint-card"
                                ]
                            ],
                            {
                                width: "316px",
                                marginTop: "12px",
                                borderRadius: "16px",
                                backgroundColor: "rgba(255, 255, 255, 0.06)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.08)",
                                borderRightColor: "rgba(255,255,255,0.08)",
                                borderBottomColor: "rgba(255,255,255,0.08)",
                                borderLeftColor: "rgba(255,255,255,0.08)",
                                flexDirection: "column",
                                paddingTop: "12px",
                                paddingRight: "12px",
                                paddingBottom: "12px",
                                paddingLeft: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "hint-title"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "16px",
                                fontWeight: "bold",
                                marginBottom: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "hint-line"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.6)",
                                fontSize: "13px",
                                marginTop: "4px"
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
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        var _segmentserver = _interopRequireDefault(__webpack_require__("./src/common/scripts/segmentserver.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        const DEFAULT_SERVER_ADDR = _segmentserver.default.defaultAddr;
                        var _default = exports.default = {
                            private: {
                                serverAddr: '',
                                displayText: '',
                                statusText: '',
                                kbShow: false,
                                kbRows: [
                                    [
                                        'a',
                                        'b',
                                        'c',
                                        'd',
                                        'e',
                                        'f',
                                        'g',
                                        'h',
                                        'i',
                                        'j'
                                    ],
                                    [
                                        'k',
                                        'l',
                                        'm',
                                        'n',
                                        'o',
                                        'p',
                                        'q',
                                        'r',
                                        's',
                                        't'
                                    ],
                                    [
                                        'u',
                                        'v',
                                        'w',
                                        'x',
                                        'y',
                                        'z',
                                        '.',
                                        ':',
                                        '/'
                                    ],
                                    [
                                        '0',
                                        '1',
                                        '2',
                                        '3',
                                        '4',
                                        '5',
                                        '6',
                                        '7',
                                        '8',
                                        '9'
                                    ],
                                    [
                                        '-',
                                        '_',
                                        '?',
                                        '=',
                                        '@',
                                        '#',
                                        '%',
                                        '&',
                                        '+',
                                        '~'
                                    ]
                                ]
                            },
                            onInit () {
                                var self = this;
                                _system2.default.get({
                                    key: 'bili_server_addr',
                                    success: function(data) {
                                        self.serverAddr = data || DEFAULT_SERVER_ADDR;
                                        self.updateDisplay();
                                    },
                                    fail: function() {
                                        self.serverAddr = DEFAULT_SERVER_ADDR;
                                        self.updateDisplay();
                                    }
                                });
                            },
                            updateDisplay () {
                                var a = this.serverAddr || '';
                                this.displayText = a;
                            },
                            clearAddr () {
                                this.serverAddr = '';
                                this.statusText = '';
                            },
                            sanitizeAddr () {
                                var a = (this.serverAddr || '').replace(/\s/g, '');
                                var h1 = a.lastIndexOf('http://');
                                var h2 = a.lastIndexOf('https://');
                                var h = h1 > h2 ? h1 : h2;
                                if (h > 0) a = a.substring(h);
                                this.serverAddr = a;
                            },
                            showKb () {
                                this.kbShow = true;
                                this.statusText = '';
                            },
                            hideKb () {
                                this.kbShow = false;
                                this.updateDisplay();
                            },
                            onKey (val) {
                                if ('⌫' === val) {
                                    if (this.serverAddr.length > 0) this.serverAddr = this.serverAddr.substring(0, this.serverAddr.length - 1);
                                } else this.serverAddr = this.serverAddr + val;
                                this.updateDisplay();
                            },
                            normalizeBase (addr) {
                                var a = (addr || '').trim();
                                if (0 !== a.indexOf('http://') && 0 !== a.indexOf('https://')) a = 'https://' + a;
                                var qi = a.indexOf('?');
                                if (qi >= 0) a = a.substring(0, qi);
                                if ('/' === a.charAt(a.length - 1)) a = a.substring(0, a.length - 1);
                                return a;
                            },
                            serverKey (addr) {
                                return ((globalThis && globalThis.__wbUtil) || global.__wbUtil).serverKey(addr);
                            },
                            serverUrl (addr, path) {
                                var base = this.normalizeBase(addr);
                                var key = this.serverKey(addr);
                                return base + path + (key ? '?' + key : '');
                            },
                            saveAddr () {
                                this.sanitizeAddr();
                                var addr = this.serverAddr || DEFAULT_SERVER_ADDR;
                                this.serverAddr = addr;
                                _system2.default.set({
                                    key: 'bili_server_addr',
                                    value: addr
                                });
                                this.statusText = '已保存: ' + addr;
                            },
                            testConn () {
                                this.sanitizeAddr();
                                var addr = this.serverAddr || DEFAULT_SERVER_ADDR;
                                this.serverAddr = addr;
                                _system2.default.set({
                                    key: 'bili_server_addr',
                                    value: addr
                                });
                                this.statusText = '正在直连测试...';
                                this.testRequest(addr, false);
                            },
                            testRequest (addr, useBridge) {
                                var self = this;
                                _fetchbridge.default.fetch({
                                    url: self.serverUrl(addr, '/api/health'),
                                    transport: useBridge ? 'bridge' : 'direct',
                                    responseType: 'text',
                                    timeout: 15000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                data = null;
                                            }
                                        }
                                        if (data && 'ok' === data.status) self.statusText = '连接成功 (' + (useBridge ? '手机网桥' : '手环直连') + ')';
                                        else self.statusText = '连接异常: ' + JSON.stringify(data || res.data).substring(0, 90);
                                    },
                                    fail: function(err) {
                                        if (!useBridge && 'ready' === _fetchbridge.default.getStatus()) {
                                            self.statusText = '直连失败，改走手机网桥...';
                                            self.testRequest(addr, true);
                                            return;
                                        }
                                        var detail = err && (err.message || void 0 !== err.code) ? (void 0 !== err.code ? err.code + ' ' : '') + (err.message || '') : JSON.stringify(err);
                                        self.statusText = '连接失败: ' + detail;
                                    }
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
                                        value: "服务器地址"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "input-card"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.showKb(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "label-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "input-label"
                                            ],
                                            value: "服务器地址（点击输入）"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "clear-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.clearAddr(evt);
                                                }
                                            },
                                            value: "清空"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "addr-box"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "addr-text"
                                            ],
                                            value: function() {
                                                return _vm_.serverAddr || "\u70B9\u51FB\u8F93\u5165\u670D\u52A1\u5668\u5730\u5740";
                                            }
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return !_vm_.kbShow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "btn-row"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "btn-save"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.saveAddr(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "btn-text"
                                                    ],
                                                    value: "保存"
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "btn-test"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.testConn(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "btn-text"
                                                    ],
                                                    value: "测试连接"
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
                                        return _vm_.statusText && !_vm_.kbShow;
                                    }
                                }
                            }, function() {
                                return [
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
                                    }, [])
                                ];
                            }),
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.kbShow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "kb"
                                            ]
                                        }
                                    }, [
                                        aiot.__cf__({
                                            __vm__: _vm_,
                                            __opts__: {
                                                exp: function() {
                                                    return _vm_.kbRows;
                                                },
                                                key: "$idx",
                                                value: "row"
                                            }
                                        }, function($idx, row) {
                                            return [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-row"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__cf__({
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            exp: function() {
                                                                return row;
                                                            },
                                                            key: "$idx",
                                                            value: "k"
                                                        }
                                                    }, function($idx, k) {
                                                        return [
                                                            aiot.__ce__("div", {
                                                                __vm__: _vm_,
                                                                __opts__: {
                                                                    classList: [
                                                                        "kb-key"
                                                                    ],
                                                                    events: {
                                                                        click: function(evt) {
                                                                            return _vm_.onKey(k, evt);
                                                                        }
                                                                    }
                                                                }
                                                            }, [
                                                                aiot.__ce__("text", {
                                                                    __vm__: _vm_,
                                                                    __opts__: {
                                                                        classList: [
                                                                            "kb-key-text"
                                                                        ],
                                                                        value: function() {
                                                                            return k;
                                                                        }
                                                                    }
                                                                }, [])
                                                            ])
                                                        ];
                                                    })
                                                ])
                                            ];
                                        }),
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "kb-row"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "kb-key",
                                                        "kb-macro"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.onKey("https://", evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-macro-text"
                                                        ],
                                                        value: "https://"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "kb-key",
                                                        "kb-macro"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.onKey("http://", evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-macro-text"
                                                        ],
                                                        value: "http://"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "kb-key",
                                                        "kb-fn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.onKey("\u232B", evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-fn-text"
                                                        ],
                                                        value: "⌫"
                                                    }
                                                }, [])
                                            ]),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "kb-key",
                                                        "kb-fn"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.hideKb(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "kb-fn-text"
                                                        ],
                                                        value: "收起"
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
                                        return !_vm_.kbShow;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "hint-card"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-title"
                                                ],
                                                value: "使用说明"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-line"
                                                ],
                                                value: "1. 默认使用内置公网服务，可直接播放"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-line"
                                                ],
                                                value: "2. 同 Wi-Fi 可填 http://电脑IP:3000"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "hint-line"
                                                ],
                                                value: "3. 服务器不可达会自动切换转码拆帧"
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
