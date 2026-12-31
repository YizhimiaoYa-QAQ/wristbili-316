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
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "card"
                            ]
                        ],
                        {
                            width: "310px",
                            height: "58px",
                            marginTop: "8px",
                            borderRadius: "14px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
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
                                "dyn-img"
                            ]
                        ],
                        {
                            width: "54px",
                            height: "42px",
                            borderRadius: "10px",
                            objectFit: "cover",
                            marginRight: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "dyn-info"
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
                                "name"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "12px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "content"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "12px",
                            marginTop: "4px",
                            lines: 2,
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
                            width: "200px",
                            height: "34px",
                            marginTop: "10px",
                            borderRadius: "17px",
                            backgroundColor: "#fb7299",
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
                    var _system3 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            status: '正在加载官方动态接口...',
                            items: [],
                            d1Show: false,
                            d1Name: '',
                            d1Text: '',
                            d1Pic: '',
                            d1HasPic: false,
                            d2Show: false,
                            d2Name: '',
                            d2Text: '',
                            d2Pic: '',
                            d2HasPic: false,
                            d3Show: false,
                            d3Name: '',
                            d3Text: '',
                            d3Pic: '',
                            d3HasPic: false,
                            d4Show: false,
                            d4Name: '',
                            d4Text: '',
                            d4Pic: '',
                            d4HasPic: false,
                            d5Show: false,
                            d5Name: '',
                            d5Text: '',
                            d5Pic: '',
                            d5HasPic: false,
                            d6Show: false,
                            d6Name: '',
                            d6Text: '',
                            d6Pic: '',
                            d6HasPic: false
                        },
                        onInit () {
                            this.loadDynamic();
                        },
                        onShow () {},
                        loadDynamic () {
                            var self = this;
                            this.status = '正在加载官方动态接口...';
                            _system3.default.get({
                                key: 'bili_cookie',
                                success: function(cookie) {
                                    if (!cookie || cookie.length < 10) {
                                        self.status = '未登录，无法读取动态';
                                        return;
                                    }
                                    _system2.default.fetch({
                                        url: 'https://api.bilibili.com/x/polymer/web-dynamic/v1/feed/all?timezone_offset=-480&type=all&page=1',
                                        header: {
                                            Cookie: cookie,
                                            'User-Agent': 'Mozilla/5.0',
                                            Referer: 'https://t.bilibili.com/'
                                        },
                                        responseType: 'json',
                                        success: function(res) {
                                            var data = res.data;
                                            if ('string' == typeof data) data = JSON.parse(data);
                                            if (data && data.data && data.data.items && data.data.items.length > 0) self.applyItems(data.data.items);
                                            else self.status = '动态接口无数据';
                                        },
                                        fail: function() {
                                            self.status = '动态接口请求失败';
                                        }
                                    });
                                },
                                fail: function() {
                                    self.status = '未登录，无法读取动态';
                                }
                            });
                        },
                        getText (item) {
                            var modules = item.modules || {};
                            var dynamic = modules.module_dynamic || {};
                            if (dynamic.major && dynamic.major.archive && dynamic.major.archive.title) return dynamic.major.archive.title;
                            if (dynamic.desc && dynamic.desc.text) return dynamic.desc.text;
                            if (dynamic.major && dynamic.major.draw && dynamic.major.draw.items && dynamic.major.draw.items.length > 0) return '发布了图片动态';
                            return '新的动态';
                        },
                        cleanImageUrl (url) {
                            if (!url) return '';
                            if (0 === url.indexOf('//')) url = 'https:' + url;
                            if (url.indexOf('@') > 0) url = url.split('@')[0];
                            if (url.indexOf('hdslb.com') > 0 || url.indexOf('biliimg.com') > 0) url += '@96w_72h_1e_1c.jpg';
                            return url;
                        },
                        getImage (item) {
                            var dynamic = item.modules && item.modules.module_dynamic ? item.modules.module_dynamic : {};
                            var major = dynamic.major || {};
                            if (major.draw && major.draw.items && major.draw.items.length > 0) return this.cleanImageUrl(major.draw.items[0].src || major.draw.items[0].url);
                            if (major.archive && major.archive.cover) return this.cleanImageUrl(major.archive.cover);
                            if (major.pgc && major.pgc.cover) return this.cleanImageUrl(major.pgc.cover);
                            if (major.article && major.article.covers && major.article.covers.length > 0) return this.cleanImageUrl(major.article.covers[0]);
                            if (major.common && major.common.cover) return this.cleanImageUrl(major.common.cover);
                            if (major.live_rcmd && major.live_rcmd.content) {
                                try {
                                    var live = JSON.parse(major.live_rcmd.content);
                                    if (live && live.live_play_info && live.live_play_info.cover) return this.cleanImageUrl(live.live_play_info.cover);
                                } catch (e) {}
                            }
                            return '';
                        },
                        applyItems (list) {
                            var i = 0;
                            this.items = list;
                            for(i = 1; i <= 6; i++){
                                this['d' + i + 'Show'] = false;
                                this['d' + i + 'HasPic'] = false;
                                this['d' + i + 'Pic'] = '';
                            }
                            for(i = 0; i < list.length && i < 6; i++){
                                var item = list[i];
                                var author = item.modules && item.modules.module_author ? item.modules.module_author : {};
                                var n = i + 1;
                                this['d' + n + 'Show'] = true;
                                this['d' + n + 'Name'] = author.name || 'UP 主';
                                this['d' + n + 'Text'] = this.getText(item);
                                this['d' + n + 'Pic'] = this.getImage(item);
                                this['d' + n + 'HasPic'] = this['d' + n + 'Pic'].length > 0;
                            }
                            this.status = '已加载 ' + (list.length > 6 ? 6 : list.length) + ' 条动态';
                        },
                        openItem (n) {
                            var item = this.items[n - 1];
                            if (!item) return;
                            var dynamic = item.modules && item.modules.module_dynamic ? item.modules.module_dynamic : {};
                            if (dynamic.major && dynamic.major.archive && dynamic.major.archive.bvid) _system.default.push({
                                uri: '/video',
                                params: {
                                    bvid: dynamic.major.archive.bvid,
                                    title: dynamic.major.archive.title,
                                    pic: dynamic.major.archive.cover || ''
                                }
                            });
                        },
                        open1 () {
                            this.openItem(1);
                        },
                        open2 () {
                            this.openItem(2);
                        },
                        open3 () {
                            this.openItem(3);
                        },
                        open4 () {
                            this.openItem(4);
                        },
                        open5 () {
                            this.openItem(5);
                        },
                        open6 () {
                            this.openItem(6);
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
                                    value: "动态"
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
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.d1Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "card"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.open1(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.d1HasPic;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dyn-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.d1Pic;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "dyn-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "name"
                                                ],
                                                value: function() {
                                                    return _vm_.d1Name;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content"
                                                ],
                                                value: function() {
                                                    return _vm_.d1Text;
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
                                    return _vm_.d2Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "card"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.open2(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.d2HasPic;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dyn-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.d2Pic;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "dyn-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "name"
                                                ],
                                                value: function() {
                                                    return _vm_.d2Name;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content"
                                                ],
                                                value: function() {
                                                    return _vm_.d2Text;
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
                                    return _vm_.d3Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "card"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.open3(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.d3HasPic;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dyn-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.d3Pic;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "dyn-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "name"
                                                ],
                                                value: function() {
                                                    return _vm_.d3Name;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content"
                                                ],
                                                value: function() {
                                                    return _vm_.d3Text;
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
                                    return _vm_.d4Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "card"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.open4(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.d4HasPic;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dyn-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.d4Pic;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "dyn-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "name"
                                                ],
                                                value: function() {
                                                    return _vm_.d4Name;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content"
                                                ],
                                                value: function() {
                                                    return _vm_.d4Text;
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
                                    return _vm_.d5Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "card"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.open5(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.d5HasPic;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dyn-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.d5Pic;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "dyn-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "name"
                                                ],
                                                value: function() {
                                                    return _vm_.d5Name;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content"
                                                ],
                                                value: function() {
                                                    return _vm_.d5Text;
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
                                    return _vm_.d6Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "card"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.open6(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ci__({
                                        __vm__: _vm_,
                                        __opts__: {
                                            shown: function() {
                                                return _vm_.d6HasPic;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "dyn-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.d6Pic;
                                                    }
                                                }
                                            }, [])
                                        ];
                                    }),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "dyn-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "name"
                                                ],
                                                value: function() {
                                                    return _vm_.d6Name;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "content"
                                                ],
                                                value: function() {
                                                    return _vm_.d6Text;
                                                }
                                            }
                                        }, [])
                                    ])
                                ])
                            ];
                        }),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "refresh"
                                ],
                                events: {
                                    click: function(evt) {
                                        return _vm_.loadDynamic(evt);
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
                                    value: "刷新动态"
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
