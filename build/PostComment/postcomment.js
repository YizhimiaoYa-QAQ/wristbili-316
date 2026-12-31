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
                    "./src/common/scripts/fetchbridge.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/common/scripts/fetchbridge.js"](module, exports, __webpack_require__);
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
                                fontSize: "18px",
                                fontWeight: "bold",
                                marginLeft: "8px"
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
                                height: "52px",
                                marginTop: "6px",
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
                                    "input-text"
                                ]
                            ],
                            {
                                flex: 1,
                                color: "#ffffff",
                                fontSize: "14px",
                                lines: 2,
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
                                    "reply-actions"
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
                                    "reply-btn"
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
                                    "reply-btn-text"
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
                        var _fetchbridge = _interopRequireDefault(__webpack_require__("./src/common/scripts/fetchbridge.js"));
                        var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                        function _interopRequireDefault(e) {
                            return e && e.__esModule ? e : {
                                default: e
                            };
                        }
                        var _default = exports.default = {
                            private: {
                                bvid: '',
                                aid: '',
                                commentText: '',
                                showCursor: true,
                                cursorTimer: null,
                                keyboardShow: true
                            },
                            onInit () {
                                this.startCursorTimer();
                                this.loadAid();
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
                            loadAid () {
                                var self = this;
                                if (!this.bvid) return;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/web-interface/view?bvid=' + this.bvid,
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) data = JSON.parse(data);
                                        if (data && data.data && data.data.aid) self.aid = '' + data.data.aid;
                                    },
                                    fail: function() {}
                                });
                            },
                            onInputComplete (evt) {
                                var content = evt.detail.content || '';
                                this.commentText = this.commentText + content;
                            },
                            onInputDelete () {
                                if (this.commentText.length > 0) this.commentText = this.commentText.substring(0, this.commentText.length - 1);
                            },
                            showKeyboard () {
                                this.keyboardShow = true;
                            },
                            doClear () {
                                this.commentText = '';
                            },
                            doSubmit () {
                                var self = this;
                                if (!this.commentText || 0 === this.commentText.trim().length) return;
                                if (!this.aid) return;
                                var msg = this.commentText.trim();
                                _system2.default.get({
                                    key: 'bili_cookie',
                                    success: function(data) {
                                        var cookie = data || '';
                                        var csrf = self.getCsrf(cookie);
                                        if (!cookie || cookie.length < 10 || !csrf) return;
                                        self.sendComment(cookie, csrf, msg);
                                    },
                                    fail: function() {}
                                });
                            },
                            sendComment (cookie, csrf, msg) {
                                var self = this;
                                var body = 'type=1&oid=' + this.aid + '&message=' + encodeURIComponent(msg) + '&plat=1&csrf=' + csrf;
                                _fetchbridge.default.fetch({
                                    url: 'https://api.bilibili.com/x/v2/reply/add',
                                    method: 'POST',
                                    data: body,
                                    header: {
                                        'Content-Type': 'application/x-www-form-urlencoded',
                                        Cookie: cookie,
                                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                                        Referer: 'https://www.bilibili.com/video/' + this.bvid
                                    },
                                    responseType: 'json',
                                    success: function(res) {
                                        var r = res.data;
                                        if ('string' == typeof r) r = JSON.parse(r);
                                        if (r && 0 === r.code) self.commentText = '';
                                    },
                                    fail: function() {}
                                });
                            },
                            getCsrf (cookie) {
                                var parts = cookie.split(';');
                                var i = 0;
                                for(i = 0; i < parts.length; i++){
                                    var p = parts[i].trim();
                                    if (0 === p.indexOf('bili_jct=')) return p.substring(9);
                                }
                                return '';
                            },
                            back () {
                                this.stopCursorTimer();
                                _system.default.back();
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
                                        value: "发评论"
                                    }
                                }, [])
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
                                            return _vm_.commentText;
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
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "reply-actions"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "reply-btn"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.doClear(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "reply-btn-text"
                                            ],
                                            value: "清空"
                                        }
                                    }, [])
                                ]),
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "reply-btn",
                                            "pink"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.doSubmit(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "reply-btn-text",
                                                "white"
                                            ],
                                            value: "发送"
                                        }
                                    }, [])
                                ])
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
