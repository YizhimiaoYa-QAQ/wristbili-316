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
                            height: "44px",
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
                            fontSize: "32px"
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
                            fontSize: "22px",
                            fontWeight: "bold",
                            marginLeft: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "tabs"
                            ]
                        ],
                        {
                            width: "318px",
                            height: "42px",
                            marginTop: "4px",
                            flexDirection: "row",
                            justifyContent: "space-between"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "tab"
                            ]
                        ],
                        {
                            width: "154px",
                            height: "40px",
                            borderRadius: "20px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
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
                                "tab-text"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "16px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "tab-active"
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
                            width: "318px",
                            color: "#fb7299",
                            fontSize: "13px",
                            textAlign: "center",
                            marginTop: "4px"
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
                            marginTop: "4px",
                            flexDirection: "column",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-card"
                            ]
                        ],
                        {
                            width: "316px",
                            marginTop: "10px",
                            borderRadius: "16px",
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
                            flexDirection: "column",
                            paddingTop: "6px",
                            paddingRight: "6px",
                            paddingBottom: "6px",
                            paddingLeft: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "cover"
                            ]
                        ],
                        {
                            width: "304px",
                            height: "162px",
                            borderRadius: "12px",
                            backgroundColor: "#fb7299",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "cover-img"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "0px",
                            top: "0px",
                            width: "304px",
                            height: "162px",
                            borderRadius: "12px",
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-title"
                            ]
                        ],
                        {
                            width: "300px",
                            color: "#ffffff",
                            fontSize: "16px",
                            fontWeight: "bold",
                            marginTop: "8px",
                            paddingTop: "0",
                            paddingRight: "2px",
                            paddingBottom: "0",
                            paddingLeft: "2px",
                            lines: 2,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "up-name"
                            ]
                        ],
                        {
                            width: "300px",
                            color: "rgba(255, 255, 255, 0.5)",
                            fontSize: "13px",
                            marginTop: "4px",
                            paddingTop: "0",
                            paddingRight: "2px",
                            paddingBottom: "0",
                            paddingLeft: "2px",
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
                    var _system3 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            tab: 'fav',
                            status: '正在加载...',
                            cookie: '',
                            mid: '',
                            mediaId: '',
                            i1Show: false,
                            i1Title: '',
                            i1Up: '',
                            i1Cover: '',
                            i1Bvid: '',
                            i2Show: false,
                            i2Title: '',
                            i2Up: '',
                            i2Cover: '',
                            i2Bvid: '',
                            i3Show: false,
                            i3Title: '',
                            i3Up: '',
                            i3Cover: '',
                            i3Bvid: '',
                            i4Show: false,
                            i4Title: '',
                            i4Up: '',
                            i4Cover: '',
                            i4Bvid: '',
                            i5Show: false,
                            i5Title: '',
                            i5Up: '',
                            i5Cover: '',
                            i5Bvid: '',
                            i6Show: false,
                            i6Title: '',
                            i6Up: '',
                            i6Cover: '',
                            i6Bvid: '',
                            i7Show: false,
                            i7Title: '',
                            i7Up: '',
                            i7Cover: '',
                            i7Bvid: '',
                            i8Show: false,
                            i8Title: '',
                            i8Up: '',
                            i8Cover: '',
                            i8Bvid: '',
                            i9Show: false,
                            i9Title: '',
                            i9Up: '',
                            i9Cover: '',
                            i9Bvid: '',
                            i10Show: false,
                            i10Title: '',
                            i10Up: '',
                            i10Cover: '',
                            i10Bvid: '',
                            i11Show: false,
                            i11Title: '',
                            i11Up: '',
                            i11Cover: '',
                            i11Bvid: '',
                            i12Show: false,
                            i12Title: '',
                            i12Up: '',
                            i12Cover: '',
                            i12Bvid: '',
                            i13Show: false,
                            i13Title: '',
                            i13Up: '',
                            i13Cover: '',
                            i13Bvid: '',
                            i14Show: false,
                            i14Title: '',
                            i14Up: '',
                            i14Cover: '',
                            i14Bvid: '',
                            i15Show: false,
                            i15Title: '',
                            i15Up: '',
                            i15Cover: '',
                            i15Bvid: '',
                            i16Show: false,
                            i16Title: '',
                            i16Up: '',
                            i16Cover: '',
                            i16Bvid: '',
                            i17Show: false,
                            i17Title: '',
                            i17Up: '',
                            i17Cover: '',
                            i17Bvid: '',
                            i18Show: false,
                            i18Title: '',
                            i18Up: '',
                            i18Cover: '',
                            i18Bvid: '',
                            i19Show: false,
                            i19Title: '',
                            i19Up: '',
                            i19Cover: '',
                            i19Bvid: '',
                            i20Show: false,
                            i20Title: '',
                            i20Up: '',
                            i20Cover: '',
                            i20Bvid: '',
                            pendingPics: [],
                            picLoadIndex: 0,
                            picTimer: null
                        },
                        onInit () {
                            var self = this;
                            if (this.tab) this.tab = this.tab;
                            _system3.default.get({
                                key: 'bili_cookie',
                                success: function(data) {
                                    self.cookie = data || '';
                                    self.loadUserMid();
                                },
                                fail: function() {
                                    self.status = '未登录，无法读取';
                                }
                            });
                        },
                        onShow () {
                            this._hidden = false;
                            this.resumePicLoader();
                        },
                        onHide () {
                            this._hidden = true;
                            this.stopPicLoader();
                        },
                        startPicLoader () {
                            var self = this;
                            this.picLoadIndex = 0;
                            if (this.picTimer) clearInterval(this.picTimer);
                            this.picTimer = null;
                            this.loadNextPics(3);
                            this.resumePicLoader();
                        },
                        loadNextPics (count) {
                            var self = this;
                            var n = 0;
                            while(n < count && self.picLoadIndex < self.pendingPics.length){
                                var item = self.pendingPics[self.picLoadIndex];
                                if (item) self['i' + item.index + 'Cover'] = item.cover;
                                self.picLoadIndex = self.picLoadIndex + 1;
                                n++;
                            }
                            if (self.picLoadIndex >= self.pendingPics.length) self.stopPicLoader();
                        },
                        resumePicLoader () {
                            var self = this;
                            if (this._hidden || this.picTimer) return;
                            if (!this.pendingPics || this.picLoadIndex >= this.pendingPics.length) return;
                            this.picTimer = setInterval(function() {
                                if (self._hidden) return;
                                self.loadNextPics(1);
                            }, 55);
                        },
                        stopPicLoader () {
                            if (this.picTimer) {
                                clearInterval(this.picTimer);
                                this.picTimer = null;
                            }
                        },
                        loadUserMid () {
                            var self = this;
                            if (!this.cookie || this.cookie.length < 10) {
                                this.status = '未登录';
                                return;
                            }
                            _system2.default.fetch({
                                url: 'https://app.bilibili.com/x/v2/account/myinfo',
                                header: {
                                    Cookie: this.cookie,
                                    'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36'
                                },
                                responseType: 'json',
                                timeout: 15000,
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && 0 === data.code && data.data && data.data.mid) {
                                        self.mid = '' + data.data.mid;
                                        if ('fav' === self.tab) self.loadFavFolders();
                                        else self.loadHistory();
                                    } else self.loadUserMidFallback();
                                },
                                fail: function() {
                                    self.loadUserMidFallback();
                                }
                            });
                        },
                        loadUserMidFallback () {
                            var self = this;
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/nav',
                                header: {
                                    Cookie: this.cookie,
                                    'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && data.data && data.data.mid) {
                                        self.mid = '' + data.data.mid;
                                        if ('fav' === self.tab) self.loadFavFolders();
                                        else self.loadHistory();
                                    } else self.status = '登录态失效';
                                },
                                fail: function() {
                                    self.status = '获取用户信息失败';
                                }
                            });
                        },
                        switchTab (t) {
                            if (this.tab === t) return;
                            this.tab = t;
                            this.clearList();
                            if ('fav' === t) if (this.mediaId) this.loadFavList();
                            else this.loadFavFolders();
                            else this.loadHistory();
                        },
                        clearList () {
                            var i = 0;
                            for(i = 1; i <= 20; i++){
                                this['i' + i + 'Show'] = false;
                                this['i' + i + 'Title'] = '';
                                this['i' + i + 'Up'] = '';
                                this['i' + i + 'Cover'] = '';
                                this['i' + i + 'Bvid'] = '';
                            }
                        },
                        cleanImageUrl (url) {
                            if (!url) return '';
                            if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) url = 'https:' + url;
                            if (url.indexOf('@') > 0) url = url.split('@')[0];
                            return url;
                        },
                        buildCover (url) {
                            var cover = this.cleanImageUrl(url);
                            if (!cover) return '/common/images/icon.png';
                            if (cover.indexOf('hdslb.com') > 0 || cover.indexOf('biliimg.com') > 0) return cover + '@304w_162h_1e_1c.jpg';
                            return cover;
                        },
                        loadFavFolders () {
                            var self = this;
                            this.status = '正在读取收藏夹...';
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/v3/fav/folder/created/list-all?up_mid=' + this.mid + '&type=2',
                                header: {
                                    Cookie: this.cookie,
                                    'User-Agent': 'Mozilla/5.0'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    var list = data && data.data && data.data.list ? data.data.list : [];
                                    if (list.length > 0) {
                                        self.mediaId = '' + (list[0].id || list[0].media_id || '');
                                        self.loadFavList();
                                    } else self.status = '暂无可读取的收藏夹';
                                },
                                fail: function() {
                                    self.status = '收藏夹接口请求失败';
                                }
                            });
                        },
                        loadFavList () {
                            var self = this;
                            this.status = '正在加载收藏...';
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/v3/fav/resource/list?media_id=' + this.mediaId + '&pn=1&ps=20&platform=web&type=0',
                                header: {
                                    Cookie: this.cookie,
                                    'User-Agent': 'Mozilla/5.0'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    var list = data && data.data && data.data.medias ? data.data.medias : [];
                                    self.applyList(list, 'fav');
                                },
                                fail: function() {
                                    self.status = '收藏列表接口请求失败';
                                }
                            });
                        },
                        loadHistory () {
                            var self = this;
                            this.status = '正在加载历史...';
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/history/cursor?max=0&view_at=0&business=archive',
                                header: {
                                    Cookie: this.cookie,
                                    'User-Agent': 'Mozilla/5.0'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    var list = data && data.data && data.data.list ? data.data.list : [];
                                    self.applyList(list, 'history');
                                },
                                fail: function() {
                                    self.status = '历史接口请求失败';
                                }
                            });
                        },
                        applyList (list, type) {
                            this.clearList();
                            this.stopPicLoader();
                            this.pendingPics = [];
                            this.picLoadIndex = 0;
                            var count = Math.min(20, list.length);
                            var i = 0;
                            for(i = 0; i < count; i++){
                                var item = list[i];
                                var n = i + 1;
                                this['i' + n + 'Show'] = true;
                                var cover = '/common/images/icon.png';
                                if ('fav' === type) {
                                    this['i' + n + 'Title'] = item.title || '视频';
                                    this['i' + n + 'Up'] = item.upper && item.upper.name ? item.upper.name : 'UP主';
                                    cover = this.buildCover(item.cover);
                                    this['i' + n + 'Bvid'] = item.bvid || '';
                                } else {
                                    this['i' + n + 'Title'] = item.title || '视频';
                                    this['i' + n + 'Up'] = item.author_name || 'UP主';
                                    cover = this.buildCover(item.cover);
                                    this['i' + n + 'Bvid'] = item.history && item.history.bvid ? item.history.bvid : item.bvid || '';
                                }
                                this['i' + n + 'Cover'] = '/common/images/cover_loading.png';
                                this.pendingPics.push({
                                    index: n,
                                    cover: cover
                                });
                            }
                            this.startPicLoader();
                            this.status = 'fav' === type ? '收藏加载完成' : '历史加载完成';
                        },
                        playVideo (index) {
                            var bvid = this['i' + index + 'Bvid'];
                            if (!bvid) return;
                            _system.default.push({
                                uri: '/video',
                                params: {
                                    bvid: bvid,
                                    title: this['i' + index + 'Title']
                                }
                            });
                        },
                        back () {
                            this.stopPicLoader();
                            _system.default.back();
                        },
                        onDestroy () {
                            this._hidden = true;
                            this.stopPicLoader();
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
                                    value: "收藏与历史"
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "tabs"
                                ]
                            }
                        }, [
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "tab"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.switchTab("fav", evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "tab-text " + ("fav" === _vm_.tab ? "tab-active" : "");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: "收藏"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "tab"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.switchTab("history", evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "tab-text " + ("history" === _vm_.tab ? "tab-active" : "");
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: "历史"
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
                                        return _vm_.i1Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(1, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i1Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i1Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i1Up;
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
                                        return _vm_.i2Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(2, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i2Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i2Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i2Up;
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
                                        return _vm_.i3Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(3, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i3Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i3Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i3Up;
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
                                        return _vm_.i4Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(4, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i4Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i4Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i4Up;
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
                                        return _vm_.i5Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(5, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i5Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i5Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i5Up;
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
                                        return _vm_.i6Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(6, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i6Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i6Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i6Up;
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
                                        return _vm_.i7Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(7, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i7Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i7Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i7Up;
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
                                        return _vm_.i8Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(8, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i8Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i8Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i8Up;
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
                                        return _vm_.i9Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(9, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i9Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i9Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i9Up;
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
                                        return _vm_.i10Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(10, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i10Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i10Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i10Up;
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
                                        return _vm_.i11Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(11, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i11Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i11Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i11Up;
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
                                        return _vm_.i12Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(12, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i12Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i12Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i12Up;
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
                                        return _vm_.i13Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(13, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i13Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i13Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i13Up;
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
                                        return _vm_.i14Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(14, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i14Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i14Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i14Up;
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
                                        return _vm_.i15Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(15, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i15Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i15Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i15Up;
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
                                        return _vm_.i16Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(16, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i16Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i16Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i16Up;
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
                                        return _vm_.i17Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(17, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i17Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i17Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i17Up;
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
                                        return _vm_.i18Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(18, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i18Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i18Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i18Up;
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
                                        return _vm_.i19Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(19, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i19Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i19Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i19Up;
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
                                        return _vm_.i20Show;
                                    }
                                }
                            }, function() {
                                return [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-card"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.playVideo(20, evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "cover"
                                                ]
                                            }
                                        }, [
                                            aiot.__ce__("image", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "cover-img"
                                                    ],
                                                    src: function() {
                                                        return _vm_.i20Cover;
                                                    }
                                                }
                                            }, [])
                                        ]),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.i20Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "up-name"
                                                ],
                                                value: function() {
                                                    return _vm_.i20Up;
                                                }
                                            }
                                        }, [])
                                    ])
                                ];
                            })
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
