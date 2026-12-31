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
                            backgroundColor: "#000000",
                            backgroundImage: "/common/images/bg_comment.png",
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
                            fontSize: "16px",
                            fontWeight: "bold",
                            marginLeft: "8px",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "chapter-name"
                            ]
                        ],
                        {
                            width: "318px",
                            color: "#fb7299",
                            fontSize: "12px",
                            fontWeight: "bold",
                            marginTop: "4px",
                            textAlign: "center",
                            lines: 1,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "image-box"
                            ]
                        ],
                        {
                            width: "318px",
                            height: "310px",
                            marginTop: "6px",
                            borderRadius: "14px",
                            backgroundColor: "rgba(255, 255, 255, 0.05)",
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
                                "manga-page"
                            ]
                        ],
                        {
                            width: "300px",
                            height: "290px",
                            objectFit: "contain"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "page-num"
                            ]
                        ],
                        {
                            width: "318px",
                            color: "rgba(255, 255, 255, 0.5)",
                            fontSize: "11px",
                            marginTop: "4px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "nav-actions"
                            ]
                        ],
                        {
                            width: "318px",
                            height: "38px",
                            marginTop: "6px",
                            flexDirection: "row",
                            justifyContent: "space-between"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "nav-btn"
                            ]
                        ],
                        {
                            width: "152px",
                            height: "36px",
                            borderRadius: "18px",
                            backgroundColor: "#000000",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "nav-btn-text"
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
                            backgroundColor: "#fb7299"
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
                    function compressImage(url) {
                        if (!url) return '';
                        url = cleanUrl(url);
                        if (url.indexOf('hdslb.com') > 0 || url.indexOf('biliimg.com') > 0) {
                            if (url.indexOf('@') < 0 && url.indexOf('?') < 0) url += '@240w_320h_1e_1c.jpg';
                            else if (url.indexOf('@') < 0 && url.indexOf('?') > 0) {
                                var parts = url.split('?');
                                url = parts[0] + '@240w_320h_1e_1c.jpg?' + parts[1];
                            }
                        }
                        return url;
                    }
                    var _default = exports.default = {
                        private: {
                            comicId: '',
                            epId: '',
                            title: '',
                            chapterName: '',
                            images: [],
                            tokens: [],
                            currentPage: 0,
                            pageStatus: '加载中...',
                            currentImage: '',
                            host: 'https://manga.hdslb.com'
                        },
                        onInit () {
                            if (!this.epId) {
                                this.pageStatus = '缺少章节ID';
                                return;
                            }
                            this.loadImagesProxy();
                        },
                        onShow () {},
                        loadImagesProxy () {
                            var self = this;
                            this.pageStatus = '正在加载图片索引...';
                            _system2.default.fetch({
                                url: 'https://apis.netstart.cn/bcomic/GetImageIndex?ep_id=' + this.epId,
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
                                        self.pageStatus = '图片索引接口不可用';
                                        return;
                                    }
                                    self.parseImagesProxy(data.data);
                                },
                                fail: function() {
                                    self.pageStatus = '图片索引请求失败';
                                }
                            });
                        },
                        parseImagesProxy (d) {
                            if (!d || !d.images || 0 === d.images.length) {
                                this.pageStatus = '该章节暂无图片';
                                return;
                            }
                            this.host = d.host || 'https://manga.hdslb.com';
                            var imgs = d.images;
                            this.images = imgs;
                            var urls = [];
                            var i = 0;
                            for(i = 0; i < imgs.length; i++){
                                var path = imgs[i].path || '';
                                if (0 !== path.indexOf('http')) path = this.host + path;
                                urls.push(path);
                            }
                            this.tokens = urls;
                            this.currentPage = 0;
                            this.showPage();
                        },
                        showPage () {
                            if (0 === this.tokens.length) {
                                this.currentImage = '';
                                this.pageStatus = '暂无图片';
                                return;
                            }
                            var idx = this.currentPage;
                            if (idx < 0) idx = 0;
                            if (idx >= this.tokens.length) idx = this.tokens.length - 1;
                            this.currentPage = idx;
                            var rawUrl = this.tokens[idx];
                            this.currentImage = compressImage(rawUrl);
                            this.pageStatus = idx + 1 + ' / ' + this.tokens.length;
                        },
                        prevPage () {
                            if (this.currentPage > 0) {
                                this.currentPage = this.currentPage - 1;
                                this.showPage();
                            }
                        },
                        nextPage () {
                            if (this.currentPage < this.tokens.length - 1) {
                                this.currentPage = this.currentPage + 1;
                                this.showPage();
                            }
                        },
                        back () {
                            try {
                                _system.default.back({
                                    fail: function() {
                                        try {
                                            _system.default.replace({
                                                uri: '/manga'
                                            });
                                        } catch (e2) {}
                                    }
                                });
                            } catch (e) {
                                try {
                                    _system.default.replace({
                                        uri: '/manga'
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
                                    value: function() {
                                        return _vm_.title;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("text", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "chapter-name"
                                ],
                                value: function() {
                                    return _vm_.chapterName;
                                }
                            }
                        }, []),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "image-box"
                                ]
                            }
                        }, [
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "manga-page"
                                    ],
                                    src: function() {
                                        return _vm_.currentImage;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("text", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "page-num"
                                ],
                                value: function() {
                                    return _vm_.pageStatus;
                                }
                            }
                        }, []),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "nav-actions"
                                ]
                            }
                        }, [
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "nav-btn"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.prevPage(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "nav-btn-text"
                                        ],
                                        value: "上一页"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "nav-btn",
                                        "pink"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.nextPage(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "nav-btn-text",
                                            "white"
                                        ],
                                        value: "下一页"
                                    }
                                }, [])
                            ])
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
