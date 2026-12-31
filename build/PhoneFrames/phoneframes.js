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
                            backgroundColor: "#fff3f8",
                            backgroundImage: "linear-gradient(to bottom,#ffffff,#ffe3ef)",
                            paddingTop: "10px",
                            paddingRight: "10px",
                            paddingBottom: "10px",
                            paddingLeft: "10px"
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
                            width: "316px",
                            height: "40px",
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
                            color: "#3a1728",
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
                            color: "#3a1728",
                            fontSize: "20px",
                            fontWeight: "bold",
                            marginLeft: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "player"
                            ]
                        ],
                        {
                            width: "312px",
                            height: "210px",
                            borderRadius: "22px",
                            backgroundColor: "rgba(0, 0, 0, 0.06)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
                            marginTop: "8px",
                            justifyContent: "flex-end",
                            flexDirection: "column",
                            overflow: "hidden"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "frame-img"
                            ]
                        ],
                        {
                            position: "absolute",
                            left: "0px",
                            top: "0px",
                            width: "312px",
                            height: "210px",
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "player-tip"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "12px",
                            marginTop: "8px",
                            backgroundColor: "rgba(0, 0, 0, 0.42)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
                            borderRadius: "10px",
                            paddingTop: "3px",
                            paddingRight: "8px",
                            paddingBottom: "3px",
                            paddingLeft: "8px"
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
                            width: "304px",
                            height: "38px",
                            marginTop: "10px",
                            flexDirection: "row",
                            justifyContent: "space-between"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "btn"
                            ]
                        ],
                        {
                            width: "146px",
                            height: "34px",
                            borderRadius: "17px",
                            backgroundColor: "rgba(255, 255, 255, 0.86)",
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
                                "btn-text"
                            ]
                        ],
                        {
                            color: "#3a1728",
                            fontSize: "13px"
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
                            color: "#ffffff",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "info-card"
                            ]
                        ],
                        {
                            width: "304px",
                            height: "108px",
                            marginTop: "10px",
                            borderRadius: "16px",
                            backgroundColor: "rgba(255, 255, 255, 0.78)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.12)",
                            borderRightColor: "rgba(255,255,255,0.12)",
                            borderBottomColor: "rgba(255,255,255,0.12)",
                            borderLeftColor: "rgba(255,255,255,0.12)",
                            flexDirection: "column",
                            paddingTop: "10px",
                            paddingRight: "10px",
                            paddingBottom: "10px",
                            paddingLeft: "10px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "info-title"
                            ]
                        ],
                        {
                            color: "#3a1728",
                            fontSize: "14px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "info-line"
                            ]
                        ],
                        {
                            color: "rgba(58, 23, 40, 0.58)",
                            fontSize: "11px",
                            marginTop: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "tip"
                            ]
                        ],
                        {
                            width: "300px",
                            color: "rgba(58, 23, 40, 0.42)",
                            fontSize: "10px",
                            textAlign: "center",
                            marginTop: "10px"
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
                    var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            frames: [],
                            currentFrame: '/common/images/icon.png',
                            frameIndex: 0,
                            frameCount: '0',
                            frameText: '-',
                            sourceText: '等待手机工具导入',
                            status: '准备播放手机帧',
                            timer: null
                        },
                        onInit () {
                            this.loadFrames();
                        },
                        onShow () {
                            if (this._wasPlaying) {
                                this._wasPlaying = false;
                                this.startPlay();
                            }
                        },
                        onHide () {
                            if (this.timer) {
                                this._wasPlaying = true;
                                clearInterval(this.timer);
                                this.timer = null;
                            }
                        },
                        loadFrames () {
                            var self = this;
                            _system2.default.get({
                                key: 'phone_frame_manifest',
                                success: function(data) {
                                    if (data && data.length > 10) self.applyManifest(data);
                                    else self.loadLegacyFrames();
                                },
                                fail: function() {
                                    self.loadLegacyFrames();
                                }
                            });
                        },
                        loadLegacyFrames () {
                            var self = this;
                            _system2.default.get({
                                key: 'phone_frame_urls',
                                success: function(data) {
                                    if (data && data.length > 5) self.applyFrames(data);
                                    else self.useDemoFrames();
                                },
                                fail: function() {
                                    self.useDemoFrames();
                                }
                            });
                        },
                        applyManifest (jsonText) {
                            var manifest = null;
                            try {
                                manifest = JSON.parse(jsonText);
                            } catch (e) {
                                this.useDemoFrames();
                                return;
                            }
                            if (!manifest || !manifest.frames || 0 === manifest.frames.length) return void this.useDemoFrames();
                            var frames = [];
                            var i = 0;
                            for(i = 0; i < manifest.frames.length; i++){
                                var item = manifest.frames[i];
                                var url = item.url || item.name || '';
                                if (url) if (0 === url.indexOf('http')) frames.push(url);
                                else if (0 === url.indexOf('/')) frames.push(url);
                                else frames.push('/common/images/frames/' + url);
                            }
                            if (0 === frames.length) return void this.useDemoFrames();
                            this.frames = frames;
                            this.frameCount = '' + frames.length;
                            this.sourceText = '手机导入 (' + (manifest.width || '-') + 'x' + (manifest.height || '-') + ')';
                            this.currentFrame = frames[0];
                            this.frameText = '1 / ' + frames.length;
                        },
                        applyFrames (text) {
                            var list = text.split('|');
                            var frames = [];
                            var i = 0;
                            for(i = 0; i < list.length; i++)if (list[i] && 0 === list[i].indexOf('http')) frames.push(list[i]);
                            if (0 === frames.length) return void this.useDemoFrames();
                            this.frames = frames;
                            this.frameCount = '' + frames.length;
                            this.sourceText = '手机导入';
                            this.currentFrame = frames[0];
                            this.frameText = '1 / ' + frames.length;
                        },
                        useDemoFrames () {
                            this.frames = [
                                '/common/images/icon.png',
                                '/common/images/icon.png',
                                '/common/images/icon.png'
                            ];
                            this.frameCount = '3';
                            this.sourceText = '示例';
                            this.currentFrame = this.frames[0];
                            this.frameText = '1 / 3';
                        },
                        startPlay () {
                            var self = this;
                            if (!this.frames || 0 === this.frames.length) {
                                this.status = '没有可播放帧';
                                return;
                            }
                            if (this.timer) clearInterval(this.timer);
                            this.status = '手机帧播放中';
                            this.timer = setInterval(function() {
                                self.frameIndex = self.frameIndex + 1;
                                if (self.frameIndex >= self.frames.length) self.frameIndex = 0;
                                self.currentFrame = self.frames[self.frameIndex];
                                self.frameText = self.frameIndex + 1 + ' / ' + self.frames.length;
                            }, 125);
                        },
                        stopPlay () {
                            this._wasPlaying = false;
                            if (this.timer) {
                                clearInterval(this.timer);
                                this.timer = null;
                            }
                            this.status = '已停止';
                        },
                        back () {
                            this.stopPlay();
                            _system.default.back();
                        },
                        onDestroy () {
                            this.stopPlay();
                            this.frames = [];
                            this.currentFrame = '/common/images/icon.png';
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
                                    value: "手机帧"
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "player"
                                ]
                            }
                        }, [
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "frame-img"
                                    ],
                                    src: function() {
                                        return _vm_.currentFrame;
                                    }
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "player-tip"
                                    ],
                                    value: function() {
                                        return _vm_.status;
                                    }
                                }
                            }, [])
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
                                        "btn"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.startPlay(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "btn-text"
                                        ],
                                        value: "播放"
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "btn",
                                        "pink"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.stopPlay(evt);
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
                                        value: "停止"
                                    }
                                }, [])
                            ])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "info-card"
                                ]
                            }
                        }, [
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "info-title"
                                    ],
                                    value: "手机上传视频帧"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "info-line"
                                    ],
                                    value: function() {
                                        return "帧数：" + _vm_.frameCount;
                                    }
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "info-line"
                                    ],
                                    value: function() {
                                        return "当前：" + _vm_.frameText;
                                    }
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "info-line"
                                    ],
                                    value: function() {
                                        return "来源：" + _vm_.sourceText;
                                    }
                                }
                            }, [])
                        ]),
                        aiot.__ce__("text", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "tip"
                                ],
                                value: "手机工具会把视频转换为图片帧。手环端只负责按顺序播放图片 URL。"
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
