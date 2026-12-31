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
                            height: "480px",
                            flexDirection: "column",
                            alignItems: "center",
                            backgroundColor: "#fff3f8",
                            backgroundImage: "linear-gradient(to bottom,#ffffff,#ffe3ef)",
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
                            width: "316px",
                            height: "38px",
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
                            color: "#3a1728",
                            fontSize: "30px"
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
                            color: "#3a1728",
                            fontSize: "18px",
                            fontWeight: "bold",
                            marginLeft: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "sub-title"
                            ]
                        ],
                        {
                            color: "rgba(58, 23, 40, 0.5)",
                            fontSize: "12px",
                            marginTop: "4px",
                            marginBottom: "4px"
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
                            width: "316px",
                            flexDirection: "column",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "splash-item"
                            ]
                        ],
                        {
                            width: "300px",
                            height: "70px",
                            marginTop: "4px",
                            borderRadius: "12px",
                            backgroundColor: "rgba(255, 255, 255, 0.85)",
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
                            paddingTop: "4px",
                            paddingRight: "8px",
                            paddingBottom: "4px",
                            paddingLeft: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "splash-thumb"
                            ]
                        ],
                        {
                            width: "52px",
                            height: "52px",
                            borderRadius: "8px",
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "splash-name"
                            ]
                        ],
                        {
                            flex: 1,
                            marginLeft: "10px",
                            fontSize: "14px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "name-normal"
                            ]
                        ],
                        {
                            color: "#3a1728"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "name-active"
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
                                "status"
                            ]
                        ],
                        {
                            width: "292px",
                            color: "#fb7299",
                            fontSize: "11px",
                            marginTop: "6px",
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
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            status: '选择喜欢的开屏图',
                            selectedIndex: 1,
                            s1Name: '22/33 十周年',
                            s2Name: 'BML 2021',
                            s3Name: 'BW 粉色',
                            s4Name: 'BW 2020',
                            s5Name: '22/33 小电视',
                            s6Name: '22/33 白色',
                            s7Name: '圣诞快乐',
                            s8Name: '13周年庆',
                            s9Name: '12周年庆',
                            s10Name: '11周年庆',
                            s1Class: 'name-normal',
                            s2Class: 'name-normal',
                            s3Class: 'name-normal',
                            s4Class: 'name-normal',
                            s5Class: 'name-normal',
                            s6Class: 'name-normal',
                            s7Class: 'name-normal',
                            s8Class: 'name-normal',
                            s9Class: 'name-normal',
                            s10Class: 'name-normal'
                        },
                        onInit () {
                            var self = this;
                            _system2.default.get({
                                key: 'bili_splash_index',
                                success: function(data) {
                                    var idx = parseInt(data) || 1;
                                    if (idx < 1 || idx > 10) idx = 1;
                                    self.selectedIndex = idx;
                                    self.updateSelection();
                                },
                                fail: function() {
                                    self.selectedIndex = 1;
                                    self.updateSelection();
                                }
                            });
                        },
                        onShow () {},
                        updateSelection () {
                            var i = 0;
                            for(i = 1; i <= 10; i++){
                                this['s' + i + 'Class'] = i === this.selectedIndex ? 'name-active' : 'name-normal';
                                this['s' + i + 'Name'] = i === this.selectedIndex ? '已选 ' + this['s' + i + 'Name'] : this['s' + i + 'Name'].replace('已选 ', '');
                            }
                        },
                        select (index) {
                            this.selectedIndex = index;
                            _system2.default.set({
                                key: 'bili_splash_index',
                                value: '' + index
                            });
                            this.updateSelection();
                            this.status = '已选择：第' + index + '张开屏图';
                        },
                        select1 () {
                            this.select(1);
                        },
                        select2 () {
                            this.select(2);
                        },
                        select3 () {
                            this.select(3);
                        },
                        select4 () {
                            this.select(4);
                        },
                        select5 () {
                            this.select(5);
                        },
                        select6 () {
                            this.select(6);
                        },
                        select7 () {
                            this.select(7);
                        },
                        select8 () {
                            this.select(8);
                        },
                        select9 () {
                            this.select(9);
                        },
                        select10 () {
                            this.select(10);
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
                                    value: "更换开屏"
                                }
                            }, [])
                        ]),
                        aiot.__ce__("text", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "sub-title"
                                ],
                                value: "点击选择开屏图片"
                            }
                        }, []),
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
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select1(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_01.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s1Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s1Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select2(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_02.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s2Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s2Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select3(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_03.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s3Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s3Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select4(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_04.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s4Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s4Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select5(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_05.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s5Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s5Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select6(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_06.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s6Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s6Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select7(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_07.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s7Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s7Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select8(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_08.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s8Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s8Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select9(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_09.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s9Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s9Name;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "splash-item"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.select10(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "splash-thumb"
                                        ],
                                        src: "/common/images/splash/splash_10.png"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "splash-name " + _vm_.s10Class;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.s10Name;
                                        }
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
