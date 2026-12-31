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
                    "./src/components/InputMethod/InputMethod.ux" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/components/InputMethod/InputMethod.ux"](module, exports, __webpack_require__);
                    },
                    "./src/components/InputMethod/assets/dic.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/components/InputMethod/assets/dic.js"](module, exports, __webpack_require__);
                    },
                    "./src/components/InputMethod/assets/dicUtil.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/components/InputMethod/assets/dicUtil.js"](module, exports, __webpack_require__);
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
                    __webpack_require__.g = (()=>{
                        if ('object' == typeof globalThis) return globalThis;
                        try {
                            return this || new Function('return this')();
                        } catch (e) {
                            if ('object' == typeof window) return window;
                        }
                    })();
                })();
                (()=>{
                    __webpack_require__.rv = ()=>"1.7.12";
                })();
                (()=>{
                    __webpack_require__.ruid = "bundler=rspack@1.7.12";
                })();
                var __webpack_exports__ = {};
                (()=>{
                    $app_exports$['input-method'] = __webpack_require__("./src/components/InputMethod/InputMethod.ux");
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
                                    "search-actions"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "38px",
                                marginTop: "4px",
                                flexDirection: "row",
                                justifyContent: "space-between"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "search-btn"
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
                                    "search-btn-text"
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
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-box"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "40px",
                                marginTop: "4px",
                                borderRadius: "12px",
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
                                paddingTop: "4px",
                                paddingRight: "8px",
                                paddingBottom: "4px",
                                paddingLeft: "8px",
                                alignItems: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "input-text"
                                ]
                            ],
                            {
                                flex: 1,
                                color: "#ffffff",
                                fontSize: "16px",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "cursor"
                                ]
                            ],
                            {
                                color: "#fb7299",
                                fontSize: "16px",
                                fontWeight: "bold"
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
                                color: "rgba(255, 255, 255, 0.6)",
                                fontSize: "10px",
                                marginTop: "4px",
                                textAlign: "center"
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
                                    "manga-card"
                                ]
                            ],
                            {
                                width: "316px",
                                height: "68px",
                                marginTop: "6px",
                                borderRadius: "14px",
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
                                    "manga-cover"
                                ]
                            ],
                            {
                                width: "48px",
                                height: "56px",
                                borderRadius: "8px",
                                backgroundColor: "#fb7299"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "manga-info"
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
                                    "manga-title"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: "bold",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "manga-author"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.55)",
                                fontSize: "11px",
                                marginTop: "3px",
                                lines: 1,
                                textOverflow: "ellipsis"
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
                                if (url.indexOf('@') < 0) url += '@60w_80h_1e_1c.jpg';
                            }
                            return url;
                        }
                        var _default = exports.default = {
                            private: {
                                status: '正在加载推荐漫画...',
                                keyword: '',
                                showCursor: true,
                                cursorTimer: null,
                                keyboardShow: false,
                                mangaList: [],
                                m1Show: false,
                                m1Id: '',
                                m1Title: '',
                                m1Author: '',
                                m1Cover: '',
                                m2Show: false,
                                m2Id: '',
                                m2Title: '',
                                m2Author: '',
                                m2Cover: '',
                                m3Show: false,
                                m3Id: '',
                                m3Title: '',
                                m3Author: '',
                                m3Cover: '',
                                m4Show: false,
                                m4Id: '',
                                m4Title: '',
                                m4Author: '',
                                m4Cover: ''
                            },
                            onInit () {
                                this.startCursorTimer();
                                this.loadHomeFeedProxy();
                            },
                            onShow () {
                                this.startCursorTimer();
                            },
                            onHide () {
                                this.stopCursorTimer();
                            },
                            startCursorTimer () {
                                var self = this;
                                if (this.cursorTimer) return;
                                this.cursorTimer = setInterval(function() {
                                    self.showCursor = !self.showCursor;
                                }, 600);
                            },
                            stopCursorTimer () {
                                if (this.cursorTimer) {
                                    clearInterval(this.cursorTimer);
                                    this.cursorTimer = null;
                                }
                            },
                            loadHomeFeedProxy () {
                                var self = this;
                                this.status = '正在加载推荐...';
                                _system2.default.fetch({
                                    url: 'https://apis.netstart.cn/bcomic/HomeFeed?pageNum=1&pageSize=4',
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
                                            self.status = '推荐加载失败，请输入关键词搜索';
                                            return;
                                        }
                                        var feeds = data.data && data.data.feeds ? data.data.feeds : [];
                                        if (0 === feeds.length) {
                                            self.status = '暂无推荐，请输入关键词搜索';
                                            return;
                                        }
                                        var list = [];
                                        var i = 0;
                                        for(i = 0; i < feeds.length && i < 4; i++){
                                            var f = feeds[i];
                                            list.push({
                                                id: f.item_id || f.parent_id || '',
                                                title: f.title || '未知标题',
                                                author_name: [],
                                                vertical_cover: f.image || '',
                                                square_cover: f.image || '',
                                                horizontal_cover: f.image || ''
                                            });
                                        }
                                        self.mangaList = list;
                                        self.applyList(list);
                                        self.status = '推荐 ' + list.length + ' 部漫画';
                                    },
                                    fail: function() {
                                        self.status = '推荐加载失败，请输入关键词搜索';
                                    }
                                });
                            },
                            applyList (list) {
                                var i = 0;
                                for(i = 1; i <= 4; i++){
                                    this['m' + i + 'Show'] = false;
                                    this['m' + i + 'Id'] = '';
                                    this['m' + i + 'Title'] = '';
                                    this['m' + i + 'Author'] = '';
                                    this['m' + i + 'Cover'] = '';
                                }
                                for(i = 0; i < list.length && i < 4; i++){
                                    var item = list[i];
                                    var n = i + 1;
                                    this['m' + n + 'Show'] = true;
                                    this['m' + n + 'Id'] = '' + (item.id || item.comic_id || '');
                                    this['m' + n + 'Title'] = item.title || '未知标题';
                                    var authors = item.author_name || item.authors || [];
                                    if ('string' == typeof authors) this['m' + n + 'Author'] = authors;
                                    else if (Array.isArray(authors) && authors.length > 0) this['m' + n + 'Author'] = authors.join(' ');
                                    else this['m' + n + 'Author'] = item.author || '';
                                    var cover = item.vertical_cover || item.square_cover || item.horizontal_cover || item.cover || '/common/images/icon_manga.png';
                                    this['m' + n + 'Cover'] = compressCover(cover);
                                }
                            },
                            openItem (n) {
                                var item = this.mangaList[n - 1];
                                if (!item) return;
                                var comicId = '' + (item.id || item.comic_id || '');
                                if (!comicId) {
                                    this.status = '缺少漫画ID';
                                    return;
                                }
                                _system.default.push({
                                    uri: '/mangadetail',
                                    params: {
                                        comicId: comicId,
                                        title: item.title || '',
                                        cover: cleanUrl(item.vertical_cover || item.square_cover || item.horizontal_cover || item.cover || '')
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
                            onInputComplete (evt) {
                                var content = evt.detail.content || '';
                                this.keyword = this.keyword + content;
                            },
                            onInputDelete () {
                                if (this.keyword.length > 0) this.keyword = this.keyword.substring(0, this.keyword.length - 1);
                            },
                            showKeyboard () {
                                this.keyboardShow = true;
                            },
                            doSearch () {
                                var kw = this.keyword.trim();
                                if (!kw) {
                                    this.status = '请先输入关键词';
                                    return;
                                }
                                this.keyboardShow = false;
                                this.status = '正在搜索：' + kw;
                                this.trySearchProxy(kw);
                            },
                            trySearchProxy (kw) {
                                var self = this;
                                this.status = '正在搜索...';
                                _system2.default.fetch({
                                    url: 'https://apis.netstart.cn/bcomic/Search?key_word=' + encodeURIComponent(kw) + '&page_num=1&page_size=4',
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
                                        if (!data) {
                                            self.status = '搜索返回数据无效';
                                            return;
                                        }
                                        if (0 !== data.code) {
                                            self.status = '搜索错误：' + (data.msg || data.message || '未知错误');
                                            return;
                                        }
                                        var list = self.extractList(data);
                                        if (list && list.length > 0) {
                                            self.mangaList = list;
                                            self.applyList(list);
                                            self.status = '找到 ' + list.length + ' 部漫画';
                                        } else self.status = '未找到相关漫画';
                                    },
                                    fail: function() {
                                        self.status = '搜索请求失败，请检查网络';
                                    }
                                });
                            },
                            extractList (data) {
                                if (!data || !data.data) return [];
                                var d = data.data;
                                var list = [];
                                if (d.list && Array.isArray(d.list)) list = d.list;
                                else if (d.result && Array.isArray(d.result)) list = d.result;
                                else if (d.comics && Array.isArray(d.comics)) list = d.comics;
                                else if (d.data && Array.isArray(d.data)) list = d.data;
                                return list;
                            },
                            back () {
                                this.stopCursorTimer();
                                this.safeBack();
                            },
                            safeBack () {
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
                            },
                            onDestroy () {
                                this._hidden = true;
                                this.stopCursorTimer();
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
                                        value: "漫画"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "search-actions"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "search-btn"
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
                                                "search-btn-text"
                                            ],
                                            value: "返回"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "search-btn",
                                            "pink"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.doSearch(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "search-btn-text",
                                                "white"
                                            ],
                                            value: "搜索"
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "input-box"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.showKeyboard(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "input-text"
                                        ],
                                        value: function() {
                                            return _vm_.keyword;
                                        }
                                    }
                                }, []),
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.showCursor;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cursor"
                                                ],
                                                value: "|"
                                            }
                                        }, [])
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
                            }, []),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "list"
                                    ]
                                }
                            }, [
                                aiot.__ci__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        shown: function() {
                                            return _vm_.m1Show;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "manga-card"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.open1(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "manga-cover"
                                                    ],
                                                    src: function() {
                                                        return _vm_.m1Cover;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "manga-info"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "manga-title"
                                                        ],
                                                        value: function() {
                                                            return _vm_.m1Title;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "manga-author"
                                                        ],
                                                        value: function() {
                                                            return _vm_.m1Author;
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
                                            return _vm_.m2Show;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "manga-card"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.open2(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "manga-cover"
                                                    ],
                                                    src: function() {
                                                        return _vm_.m2Cover;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "manga-info"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "manga-title"
                                                        ],
                                                        value: function() {
                                                            return _vm_.m2Title;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "manga-author"
                                                        ],
                                                        value: function() {
                                                            return _vm_.m2Author;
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
                                            return _vm_.m3Show;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "manga-card"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.open3(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "manga-cover"
                                                    ],
                                                    src: function() {
                                                        return _vm_.m3Cover;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "manga-info"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "manga-title"
                                                        ],
                                                        value: function() {
                                                            return _vm_.m3Title;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "manga-author"
                                                        ],
                                                        value: function() {
                                                            return _vm_.m3Author;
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
                                            return _vm_.m4Show;
                                        }
                                    }
                                }, function() {
                                    return [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "manga-card"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.open4(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "manga-cover"
                                                    ],
                                                    src: function() {
                                                        return _vm_.m4Cover;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "manga-info"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "manga-title"
                                                        ],
                                                        value: function() {
                                                            return _vm_.m4Title;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "manga-author"
                                                        ],
                                                        value: function() {
                                                            return _vm_.m4Author;
                                                        }
                                                    }
                                                }, [])
                                            ])
                                        ])
                                    ];
                                })
                            ]),
                            aiot.__cc__("input-method", {
                                __vm__: _vm_,
                                __opts__: {
                                    hide: function() {
                                        return !_vm_.keyboardShow;
                                    },
                                    keyboardtype: "QWERTY",
                                    maxlength: "5",
                                    screentype: "rect",
                                    vibratemode: "short",
                                    events: {
                                        complete: function(evt) {
                                            return _vm_.onInputComplete(evt);
                                        },
                                        delete: function(evt) {
                                            return _vm_.onInputDelete(evt);
                                        }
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
