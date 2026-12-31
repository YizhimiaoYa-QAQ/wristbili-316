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
                                backgroundImage: "linear-gradient(160deg,#050507 0%,#0c0c12 40%,#000000 100%)",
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
                                alignItems: "center",
                                borderRadius: "17px",
                                backgroundColor: "rgba(255, 255, 255, 0.03)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)"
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
                                color: "rgba(255, 255, 255, 0.8)",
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
                                color: "rgba(255, 255, 255, 0.9)",
                                fontSize: "18px",
                                fontWeight: "bold",
                                marginLeft: "8px"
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
                                width: "318px",
                                height: "76px",
                                marginTop: "6px",
                                borderRadius: "20px",
                                backgroundColor: "rgba(255, 255, 255, 0.03)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.05)",
                                borderRightColor: "rgba(255,255,255,0.05)",
                                borderBottomColor: "rgba(255,255,255,0.05)",
                                borderLeftColor: "rgba(255,255,255,0.05)",
                                flexDirection: "row",
                                alignItems: "center",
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
                                width: "96px",
                                height: "64px",
                                borderRadius: "14px",
                                objectFit: "cover",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)"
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
                                width: "198px",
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
                                color: "rgba(255, 255, 255, 0.9)",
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
                                    "up-name"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.4)",
                                fontSize: "10px",
                                marginTop: "5px",
                                lines: 1,
                                textOverflow: "ellipsis"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-row"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "40px",
                                marginTop: "8px",
                                flexDirection: "row",
                                justifyContent: "center"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "wide-btn"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "38px",
                                borderRadius: "20px",
                                backgroundColor: "rgba(255, 255, 255, 0.03)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.06)",
                                borderRightColor: "rgba(255,255,255,0.06)",
                                borderBottomColor: "rgba(255,255,255,0.06)",
                                borderLeftColor: "rgba(255,255,255,0.06)",
                                justifyContent: "center",
                                alignItems: "center"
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
                                backgroundColor: "rgba(251, 114, 153, 0.85)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.1)",
                                borderRightColor: "rgba(255,255,255,0.1)",
                                borderBottomColor: "rgba(255,255,255,0.1)",
                                borderLeftColor: "rgba(255,255,255,0.1)"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "btn-text"
                                ]
                            ],
                            {
                                color: "#ffffff",
                                fontSize: "13px",
                                fontWeight: "bold"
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
                                    "summary-card"
                                ]
                            ],
                            {
                                width: "318px",
                                height: "210px",
                                marginTop: "8px",
                                borderRadius: "22px",
                                backgroundColor: "rgba(255, 255, 255, 0.03)",
                                borderTopWidth: "1px",
                                borderRightWidth: "1px",
                                borderBottomWidth: "1px",
                                borderLeftWidth: "1px",
                                borderTopColor: "rgba(255,255,255,0.05)",
                                borderRightColor: "rgba(255,255,255,0.05)",
                                borderBottomColor: "rgba(255,255,255,0.05)",
                                borderLeftColor: "rgba(255,255,255,0.05)",
                                flexDirection: "column",
                                paddingTop: "12px",
                                paddingRight: "12px",
                                paddingBottom: "12px",
                                paddingLeft: "12px"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "summary-title"
                                ]
                            ],
                            {
                                color: "rgba(251, 114, 153, 0.85)",
                                fontSize: "14px",
                                fontWeight: "bold"
                            }
                        ],
                        [
                            [
                                [
                                    0,
                                    "summary-text"
                                ]
                            ],
                            {
                                color: "rgba(255, 255, 255, 0.75)",
                                fontSize: "13px",
                                marginTop: "8px",
                                lines: 10,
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
                                cid: '',
                                upMid: '',
                                upName: 'UP主',
                                title: 'B站视频',
                                pic: '/common/images/icon.png',
                                cover: '/common/images/icon.png',
                                sourceName: '总结结果',
                                summaryText: '点击获取总结',
                                desc: ''
                            },
                            onInit () {
                                this.cover = this.buildCover(this.pic);
                                this.loadSummary();
                            },
                            onShow () {},
                            cleanImageUrl (url) {
                                if (!url) return '';
                                if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) url = 'https:' + url;
                                if (url.indexOf('@') > 0) url = url.split('@')[0];
                                return url;
                            },
                            buildCover (url) {
                                var cover = this.cleanImageUrl(url);
                                if (!cover) return '/common/images/icon.png';
                                if (cover.indexOf('hdslb.com') > 0 || cover.indexOf('biliimg.com') > 0) return cover + '@96w_64h_1e_1c.jpg';
                                return cover;
                            },
                            loadSummary () {
                                var self = this;
                                if (!this.bvid) {
                                    this.sourceName = '无法获取';
                                    this.summaryText = '缺少视频信息，请从视频页进入';
                                    return;
                                }
                                this.sourceName = '正在获取...';
                                this.summaryText = '正在请求AI总结';
                                _system2.default.get({
                                    key: 'bili_cookie',
                                    success: function(cookie) {
                                        self.fetchConclusion(cookie || '');
                                    },
                                    fail: function() {
                                        self.fetchConclusion('');
                                    }
                                });
                            },
                            fetchConclusion (cookie) {
                                var self = this;
                                var url = 'https://api.bilibili.com/x/web-interface/view/conclusion/get?bvid=' + this.bvid;
                                if (this.cid) url = url + '&cid=' + this.cid;
                                if (this.upMid) url = url + '&up_mid=' + this.upMid;
                                var header = {
                                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                                    Referer: 'https://www.bilibili.com/video/' + this.bvid
                                };
                                if (cookie && cookie.length > 10) header['Cookie'] = cookie;
                                _fetchbridge.default.fetch({
                                    url: url,
                                    header: header,
                                    responseType: 'json',
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                self.sourceName = '解析失败';
                                                self.summaryText = '返回数据格式异常';
                                                return;
                                            }
                                        }
                                        var summary = self.parseConclusion(data);
                                        self.callChatAnywhere(summary || '');
                                    },
                                    fail: function() {
                                        self.callChatAnywhere('');
                                    }
                                });
                            },
                            callChatAnywhere (context) {
                                var self = this;
                                var prompt = '视频标题：' + (this.title || '') + '\nUP主：' + (this.upName || '') + '\n视频简介：' + (this.desc || '无') + '\nB站已有总结：' + (context || '无') + '\n请用中文总结这个视频的主要内容，200字以内，直接输出总结，不要分点。';
                                var payload = JSON.stringify({
                                    model: 'gpt-4o-mini',
                                    messages: [
                                        {
                                            role: 'user',
                                            content: prompt
                                        }
                                    ],
                                    temperature: 0.3,
                                    max_tokens: 600
                                });
                                _fetchbridge.default.fetch({
                                    url: 'https://api.chatanywhere.tech/v1/chat/completions',
                                    method: 'POST',
                                    header: {
                                        'Content-Type': 'application/json',
                                        Authorization: 'Bearer sk-3PlvI9ItnnFSTBFYXZgGw8V3aGaKwZjuzDN6VLxEh3fzU0cE'
                                    },
                                    data: payload,
                                    responseType: 'json',
                                    timeout: 30000,
                                    success: function(res) {
                                        var data = res.data;
                                        if ('string' == typeof data) {
                                            try {
                                                data = JSON.parse(data);
                                            } catch (e) {
                                                data = null;
                                            }
                                        }
                                        var content = '';
                                        if (data && data.choices && data.choices.length > 0 && data.choices[0].message) content = data.choices[0].message.content || '';
                                        if (content) {
                                            content = content.replace(/\n+/g, ' ');
                                            if (content.length > 220) content = content.substring(0, 220) + '...';
                                            self.sourceName = 'AI总结';
                                            self.summaryText = content;
                                        } else {
                                            self.sourceName = '总结失败';
                                            self.summaryText = 'AI 接口未返回内容';
                                        }
                                    },
                                    fail: function() {
                                        self.sourceName = '请求失败';
                                        self.summaryText = '无法连接 AI 接口，请检查网桥';
                                    }
                                });
                            },
                            parseConclusion (data) {
                                if (!data) return '';
                                if (data.data && data.data.model_result && data.data.model_result.summary) return data.data.model_result.summary;
                                if (data.data && data.data.summary) return data.data.summary;
                                if (data.model_result && data.model_result.summary) return data.model_result.summary;
                                if (data.summary) return data.summary;
                                return '';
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
                                        value: "AI视频总结"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "video-card"
                                    ]
                                }
                            }, [
                                aiot.__ce__("image", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "cover"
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
                                                return _vm_.title;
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
                                                return "UP：" + _vm_.upName;
                                            }
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "btn-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "wide-btn",
                                            "pink"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.loadSummary(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "btn-text",
                                                "white"
                                            ],
                                            value: "获取总结"
                                        }
                                    }, [])
                                ])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "summary-card"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "summary-title"
                                        ],
                                        value: function() {
                                            return _vm_.sourceName;
                                        }
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "summary-text"
                                        ],
                                        value: function() {
                                            return _vm_.summaryText;
                                        }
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
            })();
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
