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
                            alignItems: "center",
                            flexShrink: 0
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
                            textAlign: "center",
                            flexShrink: 0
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
                            width: "318px",
                            flexDirection: "column",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "msg-card"
                            ]
                        ],
                        {
                            width: "310px",
                            height: "54px",
                            marginTop: "8px",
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
                                "avatar"
                            ]
                        ],
                        {
                            width: "40px",
                            height: "40px",
                            borderRadius: "20px",
                            marginRight: "8px",
                            objectFit: "cover",
                            flexShrink: 0
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "msg-info"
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
                                "msg"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.7)",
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
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.15)",
                            borderRightColor: "rgba(255,255,255,0.15)",
                            borderBottomColor: "rgba(255,255,255,0.15)",
                            borderLeftColor: "rgba(255,255,255,0.15)",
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
                            status: '正在加载私信会话...',
                            listShow: true,
                            sessions: [],
                            m1Show: false,
                            m1Name: '',
                            m1Text: '',
                            m1Face: '/common/images/icon.png',
                            m1Uid: '',
                            m2Show: false,
                            m2Name: '',
                            m2Text: '',
                            m2Face: '/common/images/icon.png',
                            m2Uid: '',
                            m3Show: false,
                            m3Name: '',
                            m3Text: '',
                            m3Face: '/common/images/icon.png',
                            m3Uid: '',
                            m4Show: false,
                            m4Name: '',
                            m4Text: '',
                            m4Face: '/common/images/icon.png',
                            m4Uid: '',
                            m5Show: false,
                            m5Name: '',
                            m5Text: '',
                            m5Face: '/common/images/icon.png',
                            m5Uid: '',
                            m6Show: false,
                            m6Name: '',
                            m6Text: '',
                            m6Face: '/common/images/icon.png',
                            m6Uid: '',
                            m7Show: false,
                            m7Name: '',
                            m7Text: '',
                            m7Face: '/common/images/icon.png',
                            m7Uid: '',
                            m8Show: false,
                            m8Name: '',
                            m8Text: '',
                            m8Face: '/common/images/icon.png',
                            m8Uid: ''
                        },
                        onInit () {
                            this.loadMessages();
                        },
                        onShow () {},
                        loadMessages () {
                            var self = this;
                            this.status = '正在加载私信会话...';
                            _system3.default.get({
                                key: 'bili_cookie',
                                success: function(cookie) {
                                    if (!cookie || cookie.length < 10) {
                                        self.status = '未登录，无法读取私信';
                                        return;
                                    }
                                    _system2.default.fetch({
                                        url: 'https://api.vc.bilibili.com/session_svr/v1/session_svr/get_sessions?session_type=1&group_fold=1&unfollow_fold=0&sort_rule=2&page_size=10',
                                        header: {
                                            Cookie: cookie,
                                            'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36',
                                            Referer: 'https://message.bilibili.com/',
                                            Origin: 'https://message.bilibili.com'
                                        },
                                        responseType: 'json',
                                        timeout: 15000,
                                        success: function(res) {
                                            var data = res.data;
                                            if ('string' == typeof data) data = JSON.parse(data);
                                            if (data && 0 === data.code) {
                                                var list = [];
                                                if (data.data && data.data.session_list) list = data.data.session_list;
                                                else if (data.data && data.data.sessions) list = data.data.sessions;
                                                if (list && list.length > 0) self.applyList(list);
                                                else self.status = '暂无私信会话';
                                            } else self.status = '私信接口返回异常';
                                        },
                                        fail: function() {
                                            self.status = '私信接口请求失败';
                                        }
                                    });
                                },
                                fail: function() {
                                    self.status = '未登录，无法读取私信';
                                }
                            });
                        },
                        parseLastMsg (lastMsg) {
                            if (!lastMsg) return '暂无消息内容';
                            if ('string' == typeof lastMsg) {
                                try {
                                    var obj = JSON.parse(lastMsg);
                                    return obj.content || obj.text || lastMsg;
                                } catch (e) {
                                    return lastMsg;
                                }
                            }
                            if ('object' == typeof lastMsg) {
                                if (lastMsg.content) return lastMsg.content;
                                if (lastMsg.text) return lastMsg.text;
                            }
                            return '暂无消息内容';
                        },
                        parseText (raw) {
                            var text = this.parseLastMsg(raw);
                            if (text.length > 36) text = text.substring(0, 36);
                            return text;
                        },
                        cleanImageUrl (url) {
                            if (!url || 'string' != typeof url) return '/common/images/icon.png';
                            if (0 === url.indexOf('//')) url = 'https:' + url;
                            if (url.indexOf('@') > 0) url = url.split('@')[0];
                            if (url.indexOf('hdslb.com') > 0 || url.indexOf('biliimg.com') > 0) url += '@360w_360h_1e_1c.jpg';
                            return url;
                        },
                        getTalkerId (item) {
                            return '' + (item.talker_id || item.receiver_id || item.uid || item.mid || '');
                        },
                        getSessionTs (item) {
                            var ts = 0;
                            if (item.msg_time) ts = item.msg_time;
                            else if (item.last_msg_ts) ts = item.last_msg_ts;
                            else if (item.timestamp) ts = item.timestamp;
                            else if (item.ts) ts = item.ts;
                            return parseInt(ts) || 0;
                        },
                        isPinned (item) {
                            return 1 === item.top || 1 === item.is_top || true === item.is_top;
                        },
                        sortSessions (list) {
                            var arr = [];
                            var i = 0;
                            for(i = 0; i < list.length; i++)arr.push(list[i]);
                            var self = this;
                            arr.sort(function(a, b) {
                                var pa = self.isPinned(a) ? 1 : 0;
                                var pb = self.isPinned(b) ? 1 : 0;
                                if (pa !== pb) return pb - pa;
                                return self.getSessionTs(b) - self.getSessionTs(a);
                            });
                            return arr;
                        },
                        getFace (item) {
                            var face = '';
                            if (item.account_info && item.account_info.face) face = item.account_info.face;
                            else if (item.talker_face) face = item.talker_face;
                            else if (item.face) face = item.face;
                            else if (item.avatar) face = item.avatar;
                            return this.cleanImageUrl(face);
                        },
                        getName (item) {
                            var name = '';
                            if (item.account_info && item.account_info.name) name = item.account_info.name;
                            else if (item.talker_uname) name = item.talker_uname;
                            else if (item.uname) name = item.uname;
                            else if (item.name) name = item.name;
                            else if (item.nickname) name = item.nickname;
                            return name || '私信用户';
                        },
                        fetchUserInfo (mid, n) {
                            var self = this;
                            if (!mid) return;
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/card?mid=' + mid,
                                header: {
                                    'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36'
                                },
                                responseType: 'json',
                                timeout: 12000,
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && 0 === data.code && data.data && data.data.card) {
                                        var face = data.data.card.face || '';
                                        var name = data.data.card.name || '';
                                        if (face) self['m' + n + 'Face'] = self.cleanImageUrl(face);
                                        if (name) self['m' + n + 'Name'] = name;
                                    }
                                },
                                fail: function() {
                                    self.fetchUserInfoFallback(mid, n);
                                }
                            });
                        },
                        fetchUserInfoFallback (mid, n) {
                            var self = this;
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/search/type?search_type=bili_user&keyword=' + mid,
                                header: {
                                    'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36',
                                    Referer: 'https://www.bilibili.com/'
                                },
                                responseType: 'json',
                                timeout: 12000,
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && 0 === data.code && data.data && data.data.result && data.data.result.length > 0) {
                                        var user = data.data.result[0];
                                        var face = user.upic || '';
                                        var name = user.uname || '';
                                        if (face) {
                                            if (0 === face.indexOf('//')) face = 'https:' + face;
                                            self['m' + n + 'Face'] = self.cleanImageUrl(face);
                                        }
                                        if (name) self['m' + n + 'Name'] = name;
                                    }
                                },
                                fail: function() {}
                            });
                        },
                        applyList (list) {
                            var i = 0;
                            list = this.sortSessions(list);
                            this.sessions = list;
                            this.listShow = true;
                            for(i = 1; i <= 8; i++){
                                this['m' + i + 'Show'] = false;
                                this['m' + i + 'Face'] = '/common/images/icon.png';
                            }
                            for(i = 0; i < list.length && i < 8; i++){
                                var item = list[i];
                                var n = i + 1;
                                var talkerMid = this.getTalkerId(item);
                                var face = this.getFace(item);
                                var name = this.getName(item);
                                this['m' + n + 'Show'] = true;
                                this['m' + n + 'Name'] = name;
                                this['m' + n + 'Text'] = this.parseText(item.last_msg);
                                this['m' + n + 'Face'] = face;
                                this['m' + n + 'Uid'] = talkerMid;
                                if (!face || '/common/images/icon.png' === face || !name || '私信用户' === name) this.fetchUserInfo(talkerMid, n);
                            }
                            this.status = '已加载 ' + (list.length > 8 ? 8 : list.length) + ' 个会话';
                        },
                        openItem (n) {
                            var item = this.sessions[n - 1];
                            if (!item) return;
                            var name = this['m' + n + 'Name'] || this.getName(item);
                            var face = this['m' + n + 'Face'] || this.getFace(item);
                            var uid = this['m' + n + 'Uid'] || this.getTalkerId(item);
                            _system.default.push({
                                uri: '/chatdetail',
                                params: {
                                    targetName: name,
                                    targetFace: face,
                                    targetUid: uid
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
                        open7 () {
                            this.openItem(7);
                        },
                        open8 () {
                            this.openItem(8);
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
                                    value: "私信"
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
                                    return _vm_.listShow;
                                }
                            }
                        }, function() {
                            return [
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
                                                        "msg-card"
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
                                                            "avatar"
                                                        ],
                                                        src: function() {
                                                            return _vm_.m1Face;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "msg-info"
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
                                                                return _vm_.m1Name;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "msg"
                                                            ],
                                                            value: function() {
                                                                return _vm_.m1Text;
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
                                                        "msg-card"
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
                                                            "avatar"
                                                        ],
                                                        src: function() {
                                                            return _vm_.m2Face;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "msg-info"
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
                                                                return _vm_.m2Name;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "msg"
                                                            ],
                                                            value: function() {
                                                                return _vm_.m2Text;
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
                                                        "msg-card"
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
                                                            "avatar"
                                                        ],
                                                        src: function() {
                                                            return _vm_.m3Face;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "msg-info"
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
                                                                return _vm_.m3Name;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "msg"
                                                            ],
                                                            value: function() {
                                                                return _vm_.m3Text;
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
                                                        "msg-card"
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
                                                            "avatar"
                                                        ],
                                                        src: function() {
                                                            return _vm_.m4Face;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "msg-info"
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
                                                                return _vm_.m4Name;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "msg"
                                                            ],
                                                            value: function() {
                                                                return _vm_.m4Text;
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
                                                return _vm_.m5Show;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "msg-card"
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
                                                            "avatar"
                                                        ],
                                                        src: function() {
                                                            return _vm_.m5Face;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "msg-info"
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
                                                                return _vm_.m5Name;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "msg"
                                                            ],
                                                            value: function() {
                                                                return _vm_.m5Text;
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
                                                return _vm_.m6Show;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "msg-card"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.open6(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("image", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "avatar"
                                                        ],
                                                        src: function() {
                                                            return _vm_.m6Face;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "msg-info"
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
                                                                return _vm_.m6Name;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "msg"
                                                            ],
                                                            value: function() {
                                                                return _vm_.m6Text;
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
                                                return _vm_.m7Show;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "msg-card"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.open7(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("image", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "avatar"
                                                        ],
                                                        src: function() {
                                                            return _vm_.m7Face;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "msg-info"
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
                                                                return _vm_.m7Name;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "msg"
                                                            ],
                                                            value: function() {
                                                                return _vm_.m7Text;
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
                                                return _vm_.m8Show;
                                            }
                                        }
                                    }, function() {
                                        return [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "msg-card"
                                                    ],
                                                    events: {
                                                        click: function(evt) {
                                                            return _vm_.open8(evt);
                                                        }
                                                    }
                                                }
                                            }, [
                                                aiot.__ce__("image", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "avatar"
                                                        ],
                                                        src: function() {
                                                            return _vm_.m8Face;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "msg-info"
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
                                                                return _vm_.m8Name;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "msg"
                                                            ],
                                                            value: function() {
                                                                return _vm_.m8Text;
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
                                                    return _vm_.loadMessages(evt);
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
                                                value: "刷新私信"
                                            }
                                        }, [])
                                    ])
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
