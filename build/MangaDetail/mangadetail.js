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
                            paddingTop: "6px",
                            paddingRight: "8px",
                            paddingBottom: "6px",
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
                            width: "34px",
                            height: "34px",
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
                            color: "#ffffff",
                            fontSize: "18px",
                            fontWeight: "bold",
                            marginLeft: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-card"
                            ]
                        ],
                        {
                            width: "318px",
                            height: "100px",
                            marginTop: "8px",
                            borderRadius: "16px",
                            backgroundColor: "rgba(255, 255, 255, 0.1)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
                            flexDirection: "row",
                            paddingTop: "8px",
                            paddingRight: "8px",
                            paddingBottom: "8px",
                            paddingLeft: "8px",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-cover"
                            ]
                        ],
                        {
                            width: "64px",
                            height: "84px",
                            borderRadius: "8px",
                            backgroundColor: "#fb7299"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-info"
                            ]
                        ],
                        {
                            flexDirection: "column",
                            marginLeft: "10px",
                            flex: 1,
                            justifyContent: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-title"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "16px",
                            fontWeight: "bold",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-author"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.6)",
                            fontSize: "12px",
                            marginTop: "4px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-tags"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "10px",
                            marginTop: "4px",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-desc"
                            ]
                        ],
                        {
                            width: "318px",
                            color: "rgba(255, 255, 255, 0.7)",
                            fontSize: "11px",
                            marginTop: "8px",
                            lines: 3,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "chapter-header"
                            ]
                        ],
                        {
                            width: "318px",
                            color: "#ffffff",
                            fontSize: "14px",
                            fontWeight: "bold",
                            marginTop: "10px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "chapter-list"
                            ]
                        ],
                        {
                            width: "320px",
                            flexDirection: "column",
                            alignItems: "center",
                            marginTop: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "chapter-item"
                            ]
                        ],
                        {
                            width: "316px",
                            height: "40px",
                            marginTop: "4px",
                            borderRadius: "12px",
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "chapter-text"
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
                                "status"
                            ]
                        ],
                        {
                            width: "318px",
                            color: "rgba(255, 255, 255, 0.5)",
                            fontSize: "10px",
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
                    var _system2 = _interopRequireDefault($app_require$1("@app-module/system.fetch"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    function cleanUrl(url) {
                        if (!url) return '';
                        if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) return 'https:' + url;
                        return url;
                    }
                    function compressCover(url) {
                        if (!url) return '';
                        url = cleanUrl(url);
                        if (url.indexOf('hdslb.com') > 0 || url.indexOf('biliimg.com') > 0) {
                            if (url.indexOf('@') < 0) url += '@120w_160h_1e_1c.jpg';
                        }
                        return url;
                    }
                    var _default = exports.default = {
                        private: {
                            comicId: '',
                            title: '',
                            author: '',
                            cover: '/common/images/icon_manga.png',
                            desc: '',
                            tags: '',
                            chapters: [],
                            status: '正在加载漫画详情...',
                            c1Show: false,
                            c1Name: '',
                            c1Id: '',
                            c2Show: false,
                            c2Name: '',
                            c2Id: '',
                            c3Show: false,
                            c3Name: '',
                            c3Id: '',
                            c4Show: false,
                            c4Name: '',
                            c4Id: ''
                        },
                        onInit () {
                            if (!this.comicId) {
                                this.status = '缺少漫画ID';
                                return;
                            }
                            this.loadDetailProxy();
                        },
                        onShow () {},
                        loadDetailProxy () {
                            var self = this;
                            this.status = '正在加载详情...';
                            _system2.default.fetch({
                                url: 'https://apis.netstart.cn/bcomic/ComicDetail?comic_id=' + this.comicId,
                                method: 'GET',
                                header: {
                                    'User-Agent': 'Mozilla/5.0'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) {
                                        try {
                                            data = JSON.parse(data);
                                        } catch (e) {
                                            data = null;
                                        }
                                    }
                                    if (!data || 0 !== data.code) {
                                        self.status = '详情接口不可用，请检查网络';
                                        return;
                                    }
                                    self.parseDetailProxy(data.data);
                                },
                                fail: function() {
                                    self.status = '详情请求失败，请检查网络';
                                }
                            });
                        },
                        parseDetailProxy (d) {
                            if (!d) {
                                this.status = '数据为空';
                                return;
                            }
                            this.title = d.title || this.title || '未知标题';
                            var authors = d.author_name || [];
                            if (Array.isArray(authors) && authors.length > 0) this.author = authors.join(' ');
                            else this.author = d.author || '未知作者';
                            var coverUrl = d.vertical_cover || d.square_cover || d.horizontal_cover || '';
                            if (coverUrl) this.cover = compressCover(coverUrl);
                            this.desc = d.evaluate || d.introduction || '';
                            var styles = d.styles || [];
                            if (Array.isArray(styles) && styles.length > 0) this.tags = styles.join(' ');
                            else this.tags = '';
                            var epList = d.ep_list || [];
                            this.chapters = epList;
                            this.applyChapters(epList);
                            this.status = '已加载 ' + epList.length + ' 个章节';
                        },
                        applyChapters (list) {
                            var i = 0;
                            for(i = 1; i <= 4; i++){
                                this['c' + i + 'Show'] = false;
                                this['c' + i + 'Name'] = '';
                                this['c' + i + 'Id'] = '';
                            }
                            for(i = 0; i < list.length && i < 4; i++){
                                var item = list[i];
                                var n = i + 1;
                                this['c' + n + 'Show'] = true;
                                this['c' + n + 'Name'] = item.title || item.short_title || '第' + item.ord + '话';
                                this['c' + n + 'Id'] = '' + (item.id || '');
                            }
                        },
                        readItem (n) {
                            var epId = this['c' + n + 'Id'];
                            if (!epId) {
                                this.status = '缺少章节ID';
                                return;
                            }
                            _system.default.push({
                                uri: '/mangareader',
                                params: {
                                    comicId: this.comicId,
                                    epId: epId,
                                    title: this.title,
                                    chapterName: this['c' + n + 'Name']
                                }
                            });
                        },
                        read1 () {
                            this.readItem(1);
                        },
                        read2 () {
                            this.readItem(2);
                        },
                        read3 () {
                            this.readItem(3);
                        },
                        read4 () {
                            this.readItem(4);
                        },
                        back () {
                            try {
                                _system.default.back({
                                    fail: function() {
                                        try {
                                            _system.default.replace({
                                                uri: '/my'
                                            });
                                        } catch (e2) {}
                                    }
                                });
                            } catch (e) {
                                try {
                                    _system.default.replace({
                                        uri: '/my'
                                    });
                                } catch (e2) {}
                            }
                        },
                        onBackPress () {
                            this.back();
                            return true;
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
                                    value: "漫画详情"
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "detail-card"
                                ]
                            }
                        }, [
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "detail-cover"
                                    ],
                                    src: function() {
                                        return _vm_.cover;
                                    }
                                }
                            }, []),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "detail-info"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-title"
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
                                            "detail-author"
                                        ],
                                        value: function() {
                                            return _vm_.author;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-tags"
                                        ],
                                        value: function() {
                                            return _vm_.tags;
                                        }
                                    }
                                }, [])
                            ])
                        ]),
                        aiot.__ce__("text", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "detail-desc"
                                ],
                                value: function() {
                                    return _vm_.desc;
                                }
                            }
                        }, []),
                        aiot.__ce__("text", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "chapter-header"
                                ],
                                value: "章节列表"
                            }
                        }, []),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "chapter-list"
                                ]
                            }
                        }, [
                            aiot.__ci__({
                                __vm__: _vm_,
                                __opts__: {
                                    shown: function() {
                                        return _vm_.c1Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "chapter-item"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.read1(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "chapter-text"
                                                ],
                                                value: function() {
                                                    return _vm_.c1Name;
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
                                        return _vm_.c2Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "chapter-item"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.read2(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "chapter-text"
                                                ],
                                                value: function() {
                                                    return _vm_.c2Name;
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
                                        return _vm_.c3Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "chapter-item"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.read3(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "chapter-text"
                                                ],
                                                value: function() {
                                                    return _vm_.c3Name;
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
                                        return _vm_.c4Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "chapter-item"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.read4(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "chapter-text"
                                                ],
                                                value: function() {
                                                    return _vm_.c4Name;
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            })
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
