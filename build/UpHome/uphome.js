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
                                "up-card"
                            ]
                        ],
                        {
                            width: "318px",
                            height: "72px",
                            borderRadius: "18px",
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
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
                                "face"
                            ]
                        ],
                        {
                            width: "52px",
                            height: "52px",
                            borderRadius: "26px",
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "up-info"
                            ]
                        ],
                        {
                            width: "174px",
                            marginLeft: "10px",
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
                                "stat"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "12px",
                            marginTop: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "follow-btn"
                            ]
                        ],
                        {
                            width: "64px",
                            height: "30px",
                            borderRadius: "15px",
                            backgroundColor: "#fb7299",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "follow-text"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "12px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "intro-card"
                            ]
                        ],
                        {
                            width: "318px",
                            height: "54px",
                            marginTop: "5px",
                            borderRadius: "14px",
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
                            flexDirection: "column",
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
                                "intro-title"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "11px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "intro-text"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.75)",
                            fontSize: "10px",
                            marginTop: "3px",
                            lines: 2,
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
                            color: "rgba(255, 255, 255, 0.4)",
                            fontSize: "10px",
                            textAlign: "center",
                            marginTop: "5px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-item"
                            ]
                        ],
                        {
                            width: "318px",
                            height: "54px",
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
                            flexDirection: "row",
                            alignItems: "center",
                            paddingTop: "4px",
                            paddingRight: "4px",
                            paddingBottom: "4px",
                            paddingLeft: "4px"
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
                            width: "72px",
                            height: "48px",
                            borderRadius: "8px",
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-info"
                            ]
                        ],
                        {
                            width: "230px",
                            marginLeft: "8px",
                            flexDirection: "column"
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
                            color: "#ffffff",
                            fontSize: "12px",
                            fontWeight: "bold",
                            lines: 2,
                            textOverflow: "ellipsis"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "video-stat"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.5)",
                            fontSize: "10px",
                            marginTop: "3px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "no-video"
                            ]
                        ],
                        {
                            width: "318px",
                            height: "54px",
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
                                "no-video-text"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.45)",
                            fontSize: "13px"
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
                            mid: '',
                            name: 'UP主',
                            face: '/common/images/icon.png',
                            following: '-',
                            follower: '-',
                            sign: '正在读取个人介绍...',
                            followText: '关注',
                            status: '正在加载UP主页...',
                            noVideoShow: false,
                            videos: [],
                            v1Show: false,
                            v1Title: '',
                            v1Bvid: '',
                            v1Pic: '/common/images/icon.png',
                            v1Stat: '',
                            v2Show: false,
                            v2Title: '',
                            v2Bvid: '',
                            v2Pic: '/common/images/icon.png',
                            v2Stat: '',
                            v3Show: false,
                            v3Title: '',
                            v3Bvid: '',
                            v3Pic: '/common/images/icon.png',
                            v3Stat: '',
                            v4Show: false,
                            v4Title: '',
                            v4Bvid: '',
                            v4Pic: '/common/images/icon.png',
                            v4Stat: '',
                            v5Show: false,
                            v5Title: '',
                            v5Bvid: '',
                            v5Pic: '/common/images/icon.png',
                            v5Stat: ''
                        },
                        onInit () {
                            if (!this.mid) {
                                this.status = '缺少UP主ID';
                                return;
                            }
                            this.loadProfile();
                            this.loadVideos();
                        },
                        onShow () {},
                        formatNum (num) {
                            if (!num) return '0';
                            if (num > 10000) return (num / 10000).toFixed(1) + '万';
                            return '' + num;
                        },
                        cleanImageUrl (url) {
                            if (!url) return '';
                            if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) url = 'https:' + url;
                            if (url.indexOf('@') > 0) url = url.split('@')[0];
                            return url;
                        },
                        buildCover (url) {
                            var pic = this.cleanImageUrl(url);
                            if (!pic) return '/common/images/icon.png';
                            if (pic.indexOf('hdslb.com') > 0 || pic.indexOf('biliimg.com') > 0) pic += '@96w_64h_1e_1c.jpg';
                            return pic;
                        },
                        buildAvatar (url) {
                            var pic = this.cleanImageUrl(url);
                            if (!pic) return '/common/images/icon.png';
                            if (pic.indexOf('hdslb.com') > 0 || pic.indexOf('biliimg.com') > 0) pic += '@48w_48h_1e_1c.jpg';
                            return pic;
                        },
                        getCookie (done) {
                            _system3.default.get({
                                key: 'bili_cookie',
                                success: function(cookie) {
                                    done(cookie || '');
                                },
                                fail: function() {
                                    done('');
                                }
                            });
                        },
                        loadProfile () {
                            var self = this;
                            this.getCookie(function(cookie) {
                                _system2.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/card?mid=' + self.mid,
                                    header: {
                                        Cookie: cookie,
                                        'User-Agent': 'Mozilla/5.0',
                                        Referer: 'https://space.bilibili.com/' + self.mid
                                    },
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && data.data && data.data.card) {
                                            var card = data.data.card;
                                            self.name = card.name || self.name;
                                            self.face = self.buildAvatar(card.face || self.face);
                                            self.sign = card.sign || '这个UP主还没有填写个人介绍';
                                            if (void 0 !== card.attention) self.following = self.formatNum(card.attention);
                                            if (void 0 !== card.fans) self.follower = self.formatNum(card.fans);
                                        }
                                        self.loadRelationStat(cookie);
                                    },
                                    fail: function() {
                                        self.loadRelationStat(cookie);
                                    }
                                });
                            });
                        },
                        loadRelationStat (cookie) {
                            var self = this;
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/relation/stat?vmid=' + this.mid,
                                header: {
                                    Cookie: cookie,
                                    'User-Agent': 'Mozilla/5.0'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && data.data) {
                                        self.following = self.formatNum(data.data.following || 0);
                                        self.follower = self.formatNum(data.data.follower || 0);
                                    }
                                },
                                fail: function() {}
                            });
                        },
                        getCookieValue (cookie, key) {
                            var parts = cookie.split(';');
                            var i = 0;
                            for(i = 0; i < parts.length; i++){
                                var p = parts[i].trim();
                                if (0 === p.indexOf(key + '=')) return p.substring(key.length + 1);
                            }
                            return '';
                        },
                        toggleFollow () {
                            var self = this;
                            this.getCookie(function(cookie) {
                                var csrf = self.getCookieValue(cookie, 'bili_jct');
                                if (!cookie || !csrf) {
                                    self.status = '未登录，无法关注';
                                    return;
                                }
                                self.status = '正在关注UP主...';
                                _system2.default.fetch({
                                    url: 'https://api.bilibili.com/x/relation/modify',
                                    method: 'POST',
                                    data: 'fid=' + self.mid + '&act=1&re_src=11&csrf=' + csrf,
                                    header: {
                                        'Content-Type': 'application/x-www-form-urlencoded',
                                        Cookie: cookie,
                                        'User-Agent': 'Mozilla/5.0',
                                        Referer: 'https://space.bilibili.com/' + self.mid
                                    },
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && 0 === data.code) {
                                            self.followText = '已关注';
                                            self.status = '关注成功';
                                        } else self.status = '关注失败：' + (data && data.message ? data.message : '接口错误');
                                    },
                                    fail: function() {
                                        self.status = '关注接口请求失败';
                                    }
                                });
                            });
                        },
                        loadVideos () {
                            this.loadVideosByApi(0);
                        },
                        buildVideoUrl (index) {
                            if (0 === index) return 'https://api.bilibili.com/x/space/arc/search?mid=' + this.mid + '&pn=1&ps=5&tid=0&keyword=&order=pubdate&jsonp=jsonp&platform=web';
                            if (1 === index) return 'https://app.bilibili.com/x/v2/space/archive/cursor?vmid=' + this.mid + '&ps=5&pn=1&order=pubdate&mobi_app=android&platform=android';
                            return 'https://api.bilibili.com/x/polymer/web-space/seasons_archives_list?mid=' + this.mid + '&page_num=1&page_size=5';
                        },
                        extractVideoList (data) {
                            if (data && data.data && data.data.list && data.data.list.vlist) return data.data.list.vlist;
                            if (data && data.data && data.data.list && data.data.list.archives) return data.data.list.archives;
                            if (data && data.data && data.data.archives) return data.data.archives;
                            if (data && data.data && data.data.item) return data.data.item;
                            if (data && data.data && data.data.items) return data.data.items;
                            if (data && data.data && data.data.archives_list && data.data.archives_list.archives) return data.data.archives_list.archives;
                            if (data && data.data && data.data.aids && data.data.aids.length > 0) return data.data.aids;
                            return [];
                        },
                        loadVideosByApi (index) {
                            var self = this;
                            var tips = [
                                '正在加载前5个视频...',
                                '主接口无结果，尝试移动端接口...',
                                '移动端无结果，尝试合集接口...'
                            ];
                            this.status = tips[index] || '正在尝试备用接口...';
                            this.getCookie(function(cookie) {
                                _system2.default.fetch({
                                    url: self.buildVideoUrl(index),
                                    header: {
                                        Cookie: cookie,
                                        'User-Agent': 1 === index ? 'Mozilla/5.0 BiliDroid/7.0.0' : 'Mozilla/5.0',
                                        Referer: 'https://space.bilibili.com/' + self.mid
                                    },
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        var list = self.extractVideoList(data);
                                        if ((!list || 0 === list.length) && index < 2) return void self.loadVideosByApi(index + 1);
                                        self.applyVideos(list);
                                    },
                                    fail: function() {
                                        if (index < 2) self.loadVideosByApi(index + 1);
                                        else {
                                            self.status = 'UP视频接口请求失败';
                                            self.applyVideos([]);
                                        }
                                    }
                                });
                            });
                        },
                        applyVideos (list) {
                            var i = 0;
                            this.videos = list || [];
                            for(i = 1; i <= 5; i++)this['v' + i + 'Show'] = false;
                            this.noVideoShow = false;
                            for(i = 0; i < this.videos.length && i < 5; i++){
                                var item = this.videos[i];
                                var n = i + 1;
                                this['v' + n + 'Show'] = true;
                                this['v' + n + 'Title'] = item.title || item.name || 'UP视频';
                                this['v' + n + 'Bvid'] = item.bvid || item.bvid_str || item.bv_id || '';
                                this['v' + n + 'Pic'] = this.buildCover(item.pic || item.cover || item.cover_url);
                                this['v' + n + 'Stat'] = this.formatNum(item.play || item.view || item.stat && item.stat.view || 0) + '播放';
                            }
                            if (0 === this.videos.length) {
                                this.noVideoShow = true;
                                this.status = '暂无公开视频';
                            } else this.status = '已加载前5个视频';
                        },
                        openVideo (n) {
                            if (!this['v' + n + 'Bvid']) return;
                            _system.default.push({
                                uri: '/video',
                                params: {
                                    bvid: this['v' + n + 'Bvid'],
                                    title: this['v' + n + 'Title'],
                                    pic: this['v' + n + 'Pic']
                                }
                            });
                        },
                        open1 () {
                            this.openVideo(1);
                        },
                        open2 () {
                            this.openVideo(2);
                        },
                        open3 () {
                            this.openVideo(3);
                        },
                        open4 () {
                            this.openVideo(4);
                        },
                        open5 () {
                            this.openVideo(5);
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
                                    value: "UP主主页"
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "up-card"
                                ]
                            }
                        }, [
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "face"
                                    ],
                                    src: function() {
                                        return _vm_.face;
                                    }
                                }
                            }, []),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "up-info"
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
                                            return _vm_.name;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "stat"
                                        ],
                                        value: function() {
                                            return "关注 " + _vm_.following + " · 粉丝 " + _vm_.follower;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "follow-btn"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.toggleFollow(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "follow-text"
                                        ],
                                        value: function() {
                                            return _vm_.followText;
                                        }
                                    }
                                }, [])
                            ])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "intro-card"
                                ]
                            }
                        }, [
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "intro-title"
                                    ],
                                    value: "个人介绍"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "intro-text"
                                    ],
                                    value: function() {
                                        return _vm_.sign;
                                    }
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
                                    return _vm_.v1Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "video-item"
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
                                                "cover"
                                            ],
                                            src: function() {
                                                return _vm_.v1Pic;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v1Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-stat"
                                                ],
                                                value: function() {
                                                    return _vm_.v1Stat;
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
                                    return _vm_.v2Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "video-item"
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
                                                "cover"
                                            ],
                                            src: function() {
                                                return _vm_.v2Pic;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v2Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-stat"
                                                ],
                                                value: function() {
                                                    return _vm_.v2Stat;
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
                                    return _vm_.v3Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "video-item"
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
                                                "cover"
                                            ],
                                            src: function() {
                                                return _vm_.v3Pic;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v3Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-stat"
                                                ],
                                                value: function() {
                                                    return _vm_.v3Stat;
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
                                    return _vm_.v4Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "video-item"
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
                                                "cover"
                                            ],
                                            src: function() {
                                                return _vm_.v4Pic;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v4Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-stat"
                                                ],
                                                value: function() {
                                                    return _vm_.v4Stat;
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
                                    return _vm_.v5Show;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "video-item"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.open5(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "cover"
                                            ],
                                            src: function() {
                                                return _vm_.v5Pic;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "video-info"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-title"
                                                ],
                                                value: function() {
                                                    return _vm_.v5Title;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "video-stat"
                                                ],
                                                value: function() {
                                                    return _vm_.v5Stat;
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
                                    return _vm_.noVideoShow;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "no-video"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "no-video-text"
                                            ],
                                            value: "暂无公开视频"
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
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
