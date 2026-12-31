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
                                backgroundImage: "/common/images/bg_comment.png",
                                backgroundSize: "120%",
                                backgroundPosition: "center -1px",
                                backgroundRepeat: "no-repeat",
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
                                    "header"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "30px",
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
                                width: "30px",
                                height: "30px",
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
                                fontSize: "26px"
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
                                marginLeft: "6px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "comment-list"
                                ]
                            ],
                            {
                                width: "320px",
                                height: "440px",
                                flexDirection: "column"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "comment-item"
                                ]
                            ],
                            {
                                width: "320px",
                                height: "80px",
                                marginTop: "4px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "comment-card"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "76px",
                                borderRadius: "12px",
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.12)",
                                borderRightColor: "rgba(255,255,255,0.12)",
                                borderBottomColor: "rgba(255,255,255,0.12)",
                                borderLeftColor: "rgba(255,255,255,0.12)",
                                flexDirection: "column",
                                paddingTop: "5px",
                                paddingRight: "10px",
                                paddingBottom: "5px",
                                paddingLeft: "10px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "card-header"
                                ]
                            ],
                            {
                                flexDirection: "row",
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
                                width: "18px",
                                height: "18px",
                                borderRadius: "9px",
                                backgroundColor: "#1a1a1a",
                                objectFit: "cover"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "user"
                                ]
                            ],
                            {
                                flex: 1,
                                color: "#fb7299",
                                fontSize: "11px",
                                fontWeight: "bold",
                                marginLeft: "5px",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "like-count"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.4)",
                                fontSize: "10px"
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
                                marginTop: "3px",
                                width: "298px",
                                lines: 2,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "reply-info"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.35)",
                                fontSize: "9px",
                                marginTop: "1px"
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
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            private: {
                                bvid: '',
                                aid: '',
                                commentList: []
                            },
                            onInit () {
                                this.loadAid();
                            },
                            onShow () {},
                            loadAid () {
                                var self = this;
                                if (!this.bvid) return;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/view?bvid=' + this.bvid,
                                    responseType: 'json',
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
                                        if (data && data.data && data.data.aid) {
                                            self.aid = '' + data.data.aid;
                                            self.loadComments();
                                        }
                                    },
                                    fail: function() {}
                                });
                            },
                            loadComments () {
                                var self = this;
                                if (!this.aid) return;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/v2/reply?type=1&oid=' + this.aid + '&sort=1&ps=20&pn=1',
                                    responseType: 'json',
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
                                        var replyList = [];
                                        if (data && data.data && data.data.replies) replyList = data.data.replies;
                                        else if (data && data.replies) replyList = data.replies;
                                        var result = [];
                                        if (replyList && replyList.length > 0) {
                                            var i = 0;
                                            for(i = 0; i < replyList.length && i < 20; i++){
                                                var item = replyList[i];
                                                var member = item.member || {};
                                                var content = item.content || {};
                                                var uname = member.uname || '用户';
                                                var avatar = member.avatar || '';
                                                if (0 === avatar.indexOf('//')) avatar = 'https:' + avatar;
                                                if (avatar.indexOf('@') > 0) avatar = avatar.split('@')[0] + '@48w_48h_1e_1c.jpg';
                                                var text = content.message || '';
                                                if (text.length > 80) text = text.substring(0, 80) + '...';
                                                result.push({
                                                    user: uname,
                                                    avatar: avatar || '/common/images/icon.png',
                                                    text: text,
                                                    like: self.formatCount(item.like || 0),
                                                    rcount: item.rcount || 0
                                                });
                                            }
                                        }
                                        self.commentList = result;
                                    },
                                    fail: function() {}
                                });
                            },
                            formatCount (num) {
                                if (!num) return '0';
                                if (num > 10000) return (num / 10000).toFixed(1) + '万';
                                return '' + num;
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
                                        value: "评论区"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("list", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "comment-list"
                                    ]
                                }
                            }, [
                                aiot.__cf__({
                                    __vm__: _vm_,
                                    __opts__: {
                                        exp: function() {
                                            return _vm_.commentList;
                                        },
                                        key: "$idx",
                                        value: "$item"
                                    }
                                }, function($idx, $item) {
                                    return [
                                        aiot.__ce__("list-item", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "comment-item"
                                                ],
                                                type: "comment"
                                            }
                                        }, [
                                            aiot.__ce__("div", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "comment-card"
                                                    ]
                                                }
                                            }, [
                                                aiot.__ce__("div", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "card-header"
                                                        ]
                                                    }
                                                }, [
                                                    aiot.__ce__("image", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "avatar"
                                                            ],
                                                            src: function() {
                                                                return $item.avatar;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "user"
                                                            ],
                                                            value: function() {
                                                                return $item.user;
                                                            }
                                                        }
                                                    }, []),
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "like-count"
                                                            ],
                                                            value: function() {
                                                                return "♥ " + $item.like;
                                                            }
                                                        }
                                                    }, [])
                                                ]),
                                                aiot.__ce__("text", {
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        classList: [
                                                            "content"
                                                        ],
                                                        value: function() {
                                                            return $item.text;
                                                        }
                                                    }
                                                }, []),
                                                aiot.__ci__({
                                                    __vm__: _vm_,
                                                    __opts__: {
                                                        shown: function() {
                                                            return $item.rcount > 0;
                                                        }
                                                    }
                                                }, function() {
                                                    return [
                                                        aiot.__ce__("text", {
                                                            __vm__: _vm_,
                                                            __opts__: {
                                                                classList: [
                                                                    "reply-info"
                                                                ],
                                                                value: function() {
                                                                    return $item.rcount + "条回复";
                                                                }
                                                            }
                                                        }, [])
                                                    ];
                                                })
                                            ])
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
            })();
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
