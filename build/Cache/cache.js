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
                    "./src/common/scripts/cachestore.js" (module, exports, __webpack_require__) {
                        var __wbShared = (__webpack_require__.g || globalThis || global).__wbSharedModules;
                        __wbShared["./src/common/scripts/cachestore.js"](module, exports, __webpack_require__);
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
                            height: "42px",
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
                                "cache-card"
                            ]
                        ],
                        {
                            width: "316px",
                            height: "120px",
                            marginTop: "16px",
                            borderRadius: "24px",
                            backgroundImage: "linear-gradient(135deg,#e91e63,#9c27b0)",
                            alignItems: "center",
                            justifyContent: "center",
                            flexDirection: "column"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "cache-icon"
                            ]
                        ],
                        {
                            width: "36px",
                            height: "36px",
                            borderRadius: "18px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "cache-label"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.75)",
                            fontSize: "13px",
                            marginTop: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "cache-size"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "28px",
                            fontWeight: "bold",
                            marginTop: "4px"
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
                            width: "316px",
                            marginTop: "12px",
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
                            flexDirection: "column",
                            paddingTop: "10px",
                            paddingRight: "16px",
                            paddingBottom: "10px",
                            paddingLeft: "16px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-row"
                            ]
                        ],
                        {
                            width: "284px",
                            height: "32px",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-label"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.6)",
                            fontSize: "13px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "detail-value"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "13px",
                            fontWeight: "bold"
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
                            width: "316px",
                            height: "48px",
                            marginTop: "16px",
                            borderRadius: "24px",
                            backgroundColor: "#fb7299",
                            justifyContent: "center",
                            alignItems: "center"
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
                            fontSize: "17px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "result"
                            ]
                        ],
                        {
                            width: "292px",
                            fontSize: "16px",
                            fontWeight: "bold",
                            marginTop: "12px",
                            textAlign: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "success"
                            ]
                        ],
                        {
                            color: "#4caf50"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "fail"
                            ]
                        ],
                        {
                            color: "#f44336"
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
                            width: "292px",
                            color: "rgba(255, 255, 255, 0.35)",
                            fontSize: "11px",
                            marginTop: "8px",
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
                    var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    var _cachestore = _interopRequireDefault(__webpack_require__("./src/common/scripts/cachestore.js"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            cacheSizeText: '0.00 MB',
                            frameSizeText: '0.00 KB',
                            watchlaterSizeText: '0.00 KB',
                            avatarSizeText: '0.00 KB',
                            loginSizeText: '0.00 KB',
                            resultText: '',
                            resultType: '',
                            calcTimer: null
                        },
                        onShow () {
                            this._hidden = false;
                            if (this._calcPending) {
                                this._calcPending = false;
                                this.calculateCacheSize();
                            }
                        },
                        onHide () {
                            this._hidden = true;
                            if (this.calcTimer) this._calcPending = true;
                            this.clearCalcTimer();
                        },
                        clearCalcTimer () {
                            if (this.calcTimer) {
                                clearTimeout(this.calcTimer);
                                this.calcTimer = null;
                            }
                        },
                        onDestroy () {
                            this._hidden = true;
                            this.clearCalcTimer();
                        },
                        onInit () {
                            this.calculateCacheSize();
                        },
                        getByteSize (str) {
                            if (!str) return 0;
                            var size = 0;
                            var i = 0;
                            for(i = 0; i < str.length; i++){
                                var charCode = str.charCodeAt(i);
                                if (charCode < 128) size += 1;
                                else if (charCode < 2048) size += 2;
                                else size += 3;
                            }
                            return size;
                        },
                        formatSize (bytes) {
                            if (bytes < 1024) return bytes.toFixed(0) + ' B';
                            if (bytes < 1048576) return (bytes / 1024).toFixed(2) + ' KB';
                            return (bytes / 1048576).toFixed(2) + ' MB';
                        },
                        calculateCacheSize () {
                            var self = this;
                            var frameSize = 0;
                            var watchlaterSize = 0;
                            var avatarSize = 0;
                            var loginSize = 0;
                            var pending = 5;
                            function done() {
                                pending--;
                                if (pending <= 0) {
                                    var total = frameSize + watchlaterSize + avatarSize + loginSize;
                                    self.cacheSizeText = self.formatSize(total);
                                    self.frameSizeText = self.formatSize(frameSize);
                                    self.watchlaterSizeText = self.formatSize(watchlaterSize);
                                    self.avatarSizeText = self.formatSize(avatarSize);
                                    self.loginSizeText = self.formatSize(loginSize);
                                }
                            }
                            _system2.default.get({
                                key: 'phone_frame_urls',
                                success: function(data) {
                                    frameSize += self.getByteSize(data);
                                    done();
                                },
                                fail: function() {
                                    done();
                                }
                            });
                            _system2.default.get({
                                key: 'phone_frame_manifest',
                                success: function(data) {
                                    frameSize += self.getByteSize(data);
                                    done();
                                },
                                fail: function() {
                                    done();
                                }
                            });
                            _system2.default.get({
                                key: 'bili_watchlater',
                                success: function(data) {
                                    watchlaterSize = self.getByteSize(data);
                                    done();
                                },
                                fail: function() {
                                    done();
                                }
                            });
                            _system2.default.get({
                                key: 'bili_avatar_cached',
                                success: function(data) {
                                    avatarSize = self.getByteSize(data);
                                    done();
                                },
                                fail: function() {
                                    done();
                                }
                            });
                            _system2.default.get({
                                key: 'bili_login_url',
                                success: function(data) {
                                    loginSize = self.getByteSize(data);
                                    done();
                                },
                                fail: function() {
                                    done();
                                }
                            });
                        },
                        doClearCache () {
                            var self = this;
                            _cachestore.default.clearAll();
                            var failed = 0;
                            var pending = 4;
                            function checkResult() {
                                pending--;
                                if (pending <= 0) {
                                    if (0 === failed) {
                                        self.resultText = '清理成功';
                                        self.resultType = 'success';
                                    } else {
                                        self.resultText = '清理失败';
                                        self.resultType = 'fail';
                                    }
                                    if (self.calcTimer) clearTimeout(self.calcTimer);
                                    self.calcTimer = setTimeout(function() {
                                        self.calcTimer = null;
                                        self.calculateCacheSize();
                                    }, 300);
                                }
                            }
                            _system2.default.set({
                                key: 'phone_frame_urls',
                                value: '',
                                success: function() {
                                    checkResult();
                                },
                                fail: function() {
                                    failed++;
                                    checkResult();
                                }
                            });
                            _system2.default.set({
                                key: 'phone_frame_manifest',
                                value: '',
                                success: function() {
                                    checkResult();
                                },
                                fail: function() {
                                    failed++;
                                    checkResult();
                                }
                            });
                            _system2.default.set({
                                key: 'bili_watchlater',
                                value: '[]',
                                success: function() {
                                    checkResult();
                                },
                                fail: function() {
                                    failed++;
                                    checkResult();
                                }
                            });
                            _system2.default.delete({
                                key: 'bili_avatar_cached',
                                success: function() {
                                    checkResult();
                                },
                                fail: function() {
                                    failed++;
                                    checkResult();
                                }
                            });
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
                                    value: "清除缓存"
                                }
                            }, [])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "cache-card"
                                ]
                            }
                        }, [
                            aiot.__ce__("image", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "cache-icon"
                                    ],
                                    src: "/common/images/settings_removetmp.png"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "cache-label"
                                    ],
                                    value: "当前缓存大小"
                                }
                            }, []),
                            aiot.__ce__("text", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "cache-size"
                                    ],
                                    value: function() {
                                        return _vm_.cacheSizeText;
                                    }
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
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "detail-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-label"
                                        ],
                                        value: "视频帧缓存"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-value"
                                        ],
                                        value: function() {
                                            return _vm_.frameSizeText;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "detail-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-label"
                                        ],
                                        value: "稍后再看"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-value"
                                        ],
                                        value: function() {
                                            return _vm_.watchlaterSizeText;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "detail-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-label"
                                        ],
                                        value: "头像缓存"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-value"
                                        ],
                                        value: function() {
                                            return _vm_.avatarSizeText;
                                        }
                                    }
                                }, [])
                            ]),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "detail-row"
                                    ]
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-label"
                                        ],
                                        value: "登录数据"
                                    }
                                }, []),
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "detail-value"
                                        ],
                                        value: function() {
                                            return _vm_.loginSizeText;
                                        }
                                    }
                                }, [])
                            ])
                        ]),
                        aiot.__ce__("div", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "btn"
                                ],
                                events: {
                                    click: function(evt) {
                                        return _vm_.doClearCache(evt);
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
                                    value: "清除缓存"
                                }
                            }, [])
                        ]),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.resultText;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: function() {
                                            const $classValue$ = "result " + _vm_.resultType;
                                            if ('string' == typeof $classValue$) return $classValue$.split(' ').map((item)=>item.trim()).filter(Boolean);
                                            return $classValue$;
                                        },
                                        value: function() {
                                            return _vm_.resultText;
                                        }
                                    }
                                }, [])
                            ];
                        }),
                        aiot.__ce__("text", {
                            __vm__: _vm_,
                            __opts__: {
                                classList: [
                                    "tip"
                                ],
                                value: "清除缓存不会影响登录状态和设置项"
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
