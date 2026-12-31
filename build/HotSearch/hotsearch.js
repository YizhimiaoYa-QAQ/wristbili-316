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
                            height: "42px",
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
                            width: "36px",
                            height: "36px",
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
                            fontSize: "34px"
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
                            fontSize: "20px",
                            fontWeight: "bold",
                            marginLeft: "8px"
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
                            fontSize: "11px",
                            marginTop: "4px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "hot-card"
                            ]
                        ],
                        {
                            width: "310px",
                            height: "42px",
                            marginTop: "7px",
                            borderRadius: "14px",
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
                                "rank"
                            ]
                        ],
                        {
                            width: "30px",
                            height: "26px",
                            borderRadius: "13px",
                            backgroundColor: "rgba(251, 114, 153, 0.5)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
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
                                "rank-gold"
                            ]
                        ],
                        {
                            width: "30px",
                            height: "26px",
                            borderRadius: "13px",
                            backgroundColor: "rgba(255, 215, 0, 0.5)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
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
                                "rank-silver"
                            ]
                        ],
                        {
                            width: "30px",
                            height: "26px",
                            borderRadius: "13px",
                            backgroundColor: "rgba(192, 192, 192, 0.5)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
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
                                "rank-bronze"
                            ]
                        ],
                        {
                            width: "30px",
                            height: "26px",
                            borderRadius: "13px",
                            backgroundColor: "rgba(205, 127, 50, 0.5)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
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
                                "hot-title"
                            ]
                        ],
                        {
                            width: "258px",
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
                                "hot-title-gold"
                            ]
                        ],
                        {
                            width: "258px",
                            color: "#b8860b",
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
                                "hot-title-silver"
                            ]
                        ],
                        {
                            width: "258px",
                            color: "#708090",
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
                                "hot-title-bronze"
                            ]
                        ],
                        {
                            width: "258px",
                            color: "#8b4513",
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
                                "refresh"
                            ]
                        ],
                        {
                            width: "220px",
                            height: "34px",
                            marginTop: "12px",
                            borderRadius: "17px",
                            backgroundColor: "rgba(251, 114, 153, 0.5)",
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
                                "refresh-text"
                            ]
                        ],
                        {
                            color: "#ffffff",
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
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            status: '正在加载 B 站热搜...',
                            h1: '加载中',
                            h2: '加载中',
                            h3: '加载中',
                            h4: '加载中',
                            h5: '加载中',
                            h6: '加载中',
                            h7: '加载中',
                            h8: '加载中'
                        },
                        onInit () {
                            this.loadHot();
                        },
                        onShow () {},
                        loadHot () {
                            var self = this;
                            this.status = '正在加载 B 站热搜...';
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/search/square?limit=8',
                                header: {
                                    'User-Agent': 'Mozilla/5.0'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    var list = [];
                                    if (data && data.data && data.data.trending && data.data.trending.list) list = data.data.trending.list;
                                    else if (data && data.data && data.data.list) list = data.data.list;
                                    if (list && list.length > 0) self.applyList(list);
                                    else self.useFallback();
                                },
                                fail: function() {
                                    self.useFallback();
                                }
                            });
                        },
                        getKeyword (item) {
                            return item.keyword || item.show_name || item.name || item.title || 'B站热搜';
                        },
                        applyList (list) {
                            var i = 0;
                            for(i = 1; i <= 8; i++)if (list[i - 1]) this['h' + i] = this.getKeyword(list[i - 1]);
                            this.status = '点击热搜词进入搜索';
                        },
                        useFallback () {
                            this.h1 = '热门动画';
                            this.h2 = '科技数码';
                            this.h3 = '音乐现场';
                            this.h4 = '游戏实况';
                            this.h5 = '鬼畜';
                            this.h6 = '影视剪辑';
                            this.h7 = '美食';
                            this.h8 = '学习';
                            this.status = '热搜接口失败，显示兜底词';
                        },
                        openHot (n) {
                            _system.default.push({
                                uri: '/search',
                                params: {
                                    keyword: this['h' + n]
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
                                    value: "热搜榜"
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
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hot-card"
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
                                        "rank-gold"
                                    ],
                                    value: "1"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "hot-title-gold"
                                    ],
                                    value: function() {
                                        return _vm_.h1;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hot-card"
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
                                        "rank-silver"
                                    ],
                                    value: "2"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "hot-title-silver"
                                    ],
                                    value: function() {
                                        return _vm_.h2;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hot-card"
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
                                        "rank-bronze"
                                    ],
                                    value: "3"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "hot-title-bronze"
                                    ],
                                    value: function() {
                                        return _vm_.h3;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hot-card"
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
                                        "rank"
                                    ],
                                    value: "4"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "hot-title"
                                    ],
                                    value: function() {
                                        return _vm_.h4;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hot-card"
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
                                        "rank"
                                    ],
                                    value: "5"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "hot-title"
                                    ],
                                    value: function() {
                                        return _vm_.h5;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hot-card"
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
                                        "rank"
                                    ],
                                    value: "6"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "hot-title"
                                    ],
                                    value: function() {
                                        return _vm_.h6;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hot-card"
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
                                        "rank"
                                    ],
                                    value: "7"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "hot-title"
                                    ],
                                    value: function() {
                                        return _vm_.h7;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "hot-card"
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
                                        "rank"
                                    ],
                                    value: "8"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "hot-title"
                                    ],
                                    value: function() {
                                        return _vm_.h8;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "refresh"
                                ],
                                events: {
                                    click: function(evt) {
                                        return _vm_.loadHot(evt);
                                    }
                                }
                            }
                        }, [
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "refresh-text"
                                    ],
                                    value: "刷新热搜榜"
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
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
