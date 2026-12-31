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
                            backgroundImage: "/common/images/bg_watchlater.png",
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
                            width: "320px",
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
                            flex: 1,
                            color: "#ffffff",
                            fontSize: "18px",
                            fontWeight: "bold",
                            marginLeft: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "clear-all"
                            ]
                        ],
                        {
                            width: "48px",
                            height: "28px",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "clear-text"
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
                                "status"
                            ]
                        ],
                        {
                            width: "320px",
                            color: "rgba(255, 255, 255, 0.55)",
                            fontSize: "11px",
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
                                "del-btn"
                            ]
                        ],
                        {
                            position: "absolute",
                            right: "6px",
                            top: "6px",
                            width: "36px",
                            height: "36px",
                            borderRadius: "18px",
                            backgroundColor: "rgba(0, 0, 0, 0.5)",
                            justifyContent: "center",
                            alignItems: "center",
                            zIndex: 10
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "del-text"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "26px",
                            fontWeight: "bold"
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
                            width: "300px",
                            height: "162px",
                            borderRadius: "12px",
                            backgroundColor: "#fb7299",
                            justifyContent: "flex-end",
                            alignItems: "flex-start",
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
                            width: "300px",
                            height: "162px",
                            borderRadius: "12px",
                            objectFit: "cover"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "cover-tag"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "13px",
                            backgroundColor: "rgba(0, 0, 0, 0.48)",
                            borderRadius: "8px",
                            paddingTop: "2px",
                            paddingRight: "8px",
                            paddingBottom: "2px",
                            paddingLeft: "8px"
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
                            width: "296px",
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
                            width: "296px",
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
                    var _system2 = _interopRequireDefault($app_require$1("@app-module/system.storage"));
                    function _interopRequireDefault(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        };
                    }
                    var _default = exports.default = {
                        private: {
                            status: '正在加载...',
                            list: [],
                            i1Show: false,
                            i1Title: '',
                            i1Pic: '',
                            i1Bvid: '',
                            i1UpName: '',
                            i1UpFace: '',
                            i1UpMid: '',
                            i1Cached: false,
                            i2Show: false,
                            i2Title: '',
                            i2Pic: '',
                            i2Bvid: '',
                            i2UpName: '',
                            i2UpFace: '',
                            i2UpMid: '',
                            i2Cached: false,
                            i3Show: false,
                            i3Title: '',
                            i3Pic: '',
                            i3Bvid: '',
                            i3UpName: '',
                            i3UpFace: '',
                            i3UpMid: '',
                            i3Cached: false,
                            i4Show: false,
                            i4Title: '',
                            i4Pic: '',
                            i4Bvid: '',
                            i4UpName: '',
                            i4UpFace: '',
                            i4UpMid: '',
                            i4Cached: false,
                            i5Show: false,
                            i5Title: '',
                            i5Pic: '',
                            i5Bvid: '',
                            i5UpName: '',
                            i5UpFace: '',
                            i5UpMid: '',
                            i5Cached: false,
                            i6Show: false,
                            i6Title: '',
                            i6Pic: '',
                            i6Bvid: '',
                            i6UpName: '',
                            i6UpFace: '',
                            i6UpMid: '',
                            i6Cached: false,
                            i7Show: false,
                            i7Title: '',
                            i7Pic: '',
                            i7Bvid: '',
                            i7UpName: '',
                            i7UpFace: '',
                            i7UpMid: '',
                            i7Cached: false,
                            i8Show: false,
                            i8Title: '',
                            i8Pic: '',
                            i8Bvid: '',
                            i8UpName: '',
                            i8UpFace: '',
                            i8UpMid: '',
                            i8Cached: false
                        },
                        onInit () {
                            this.loadList();
                        },
                        onShow () {
                            this.loadList();
                        },
                        loadList () {
                            var self = this;
                            _system2.default.get({
                                key: 'bili_watchlater',
                                success: function(data) {
                                    var list = [];
                                    try {
                                        list = JSON.parse(data || '[]');
                                    } catch (e) {
                                        list = [];
                                    }
                                    if (!Array.isArray(list)) list = [];
                                    self.list = list;
                                    self.renderList();
                                },
                                fail: function() {
                                    self.status = '暂无稍后再看视频';
                                }
                            });
                        },
                        renderList () {
                            var self = this;
                            var i = 0;
                            for(i = 1; i <= 8; i++){
                                this['i' + i + 'Show'] = false;
                                this['i' + i + 'Cached'] = false;
                            }
                            var count = Math.min(this.list.length, 8);
                            if (0 === count) {
                                this.status = '暂无稍后再看视频';
                                return;
                            }
                            this.status = '共 ' + this.list.length + ' 个视频';
                            for(i = 0; i < count; i++){
                                var n = i + 1;
                                var item = this.list[i];
                                this['i' + n + 'Show'] = true;
                                this['i' + n + 'Title'] = item.title || 'B站视频';
                                this['i' + n + 'Bvid'] = item.bvid || '';
                                this['i' + n + 'UpName'] = item.upName || 'UP主';
                                this['i' + n + 'UpFace'] = item.upFace || '/common/images/icon.png';
                                this['i' + n + 'UpMid'] = item.upMid || '';
                                var pic = item.pic || '/common/images/icon.png';
                                if (0 === pic.indexOf('//')) pic = 'https:' + pic;
                                if (pic.indexOf('hdslb.com') > 0 || pic.indexOf('biliimg.com') > 0) {
                                    if (pic.indexOf('@') > 0) pic = pic.split('@')[0];
                                    pic += '@336w_210h_1e_1c.jpg';
                                }
                                this['i' + n + 'Pic'] = pic;
                            }
                            for(i = 0; i < count; i++)self.checkOfflineCache(i + 1, self.list[i].bvid);
                        },
                        checkOfflineCache (slot, bvid) {
                            var self = this;
                            if (!bvid) return;
                            _system2.default.get({
                                key: 'bili_offline_' + bvid,
                                success: function(data) {
                                    if (data && data.length > 10) self['i' + slot + 'Cached'] = true;
                                },
                                fail: function() {}
                            });
                        },
                        play (n) {
                            var item = this.list[n - 1];
                            if (!item || !item.bvid) return;
                            var isCached = this['i' + n + 'Cached'];
                            _system.default.push({
                                uri: '/video',
                                params: {
                                    title: item.title || 'B站视频',
                                    bvid: item.bvid,
                                    cid: '',
                                    stat: '稍后再看',
                                    pic: item.pic || '/common/images/icon.png',
                                    offline: isCached ? 'true' : 'false'
                                }
                            });
                        },
                        play1 () {
                            this.play(1);
                        },
                        play2 () {
                            this.play(2);
                        },
                        play3 () {
                            this.play(3);
                        },
                        play4 () {
                            this.play(4);
                        },
                        play5 () {
                            this.play(5);
                        },
                        play6 () {
                            this.play(6);
                        },
                        play7 () {
                            this.play(7);
                        },
                        play8 () {
                            this.play(8);
                        },
                        deleteItem (n) {
                            if (n < 1 || n > this.list.length) return;
                            var bvid = this.list[n - 1].bvid;
                            var newList = [];
                            var i = 0;
                            for(i = 0; i < this.list.length; i++)if (i !== n - 1) newList.push(this.list[i]);
                            this.list = newList;
                            _system2.default.set({
                                key: 'bili_watchlater',
                                value: JSON.stringify(newList)
                            });
                            if (bvid) _system2.default.delete({
                                key: 'bili_offline_' + bvid
                            });
                            this.renderList();
                        },
                        del1 () {
                            this.deleteItem(1);
                        },
                        del2 () {
                            this.deleteItem(2);
                        },
                        del3 () {
                            this.deleteItem(3);
                        },
                        del4 () {
                            this.deleteItem(4);
                        },
                        del5 () {
                            this.deleteItem(5);
                        },
                        del6 () {
                            this.deleteItem(6);
                        },
                        del7 () {
                            this.deleteItem(7);
                        },
                        del8 () {
                            this.deleteItem(8);
                        },
                        clearAll () {
                            var i = 0;
                            for(i = 0; i < this.list.length; i++)if (this.list[i] && this.list[i].bvid) _system2.default.delete({
                                key: 'bili_offline_' + this.list[i].bvid
                            });
                            this.list = [];
                            _system2.default.set({
                                key: 'bili_watchlater',
                                value: '[]'
                            });
                            this.renderList();
                            this.status = '已清空稍后再看';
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
                                    value: "稍后再看"
                                }
                            }, []),
                            aiot.__ce__("div", {
                                __vm__: _vm_,
                                __opts__: {
                                    classList: [
                                        "clear-all"
                                    ],
                                    events: {
                                        click: function(evt) {
                                            return _vm_.clearAll(evt);
                                        }
                                    }
                                }
                            }, [
                                aiot.__ce__("text", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "clear-text"
                                        ],
                                        value: "清空"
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
                                                    return _vm_.play1(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "del-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.del1(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "del-text"
                                                    ],
                                                    value: "×"
                                                }
                                            }, [])
                                        ]),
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
                                                        return _vm_.i1Pic;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.i1Cached;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cover-tag"
                                                            ],
                                                            value: "已下载"
                                                        }
                                                    }, [])
                                                ];
                                            })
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
                                                    return _vm_.i1UpName;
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
                                                    return _vm_.play2(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "del-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.del2(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "del-text"
                                                    ],
                                                    value: "×"
                                                }
                                            }, [])
                                        ]),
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
                                                        return _vm_.i2Pic;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.i2Cached;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cover-tag"
                                                            ],
                                                            value: "已下载"
                                                        }
                                                    }, [])
                                                ];
                                            })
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
                                                    return _vm_.i2UpName;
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
                                                    return _vm_.play3(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "del-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.del3(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "del-text"
                                                    ],
                                                    value: "×"
                                                }
                                            }, [])
                                        ]),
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
                                                        return _vm_.i3Pic;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.i3Cached;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cover-tag"
                                                            ],
                                                            value: "已下载"
                                                        }
                                                    }, [])
                                                ];
                                            })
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
                                                    return _vm_.i3UpName;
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
                                                    return _vm_.play4(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "del-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.del4(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "del-text"
                                                    ],
                                                    value: "×"
                                                }
                                            }, [])
                                        ]),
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
                                                        return _vm_.i4Pic;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.i4Cached;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cover-tag"
                                                            ],
                                                            value: "已下载"
                                                        }
                                                    }, [])
                                                ];
                                            })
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
                                                    return _vm_.i4UpName;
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
                                                    return _vm_.play5(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "del-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.del5(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "del-text"
                                                    ],
                                                    value: "×"
                                                }
                                            }, [])
                                        ]),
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
                                                        return _vm_.i5Pic;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.i5Cached;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cover-tag"
                                                            ],
                                                            value: "已下载"
                                                        }
                                                    }, [])
                                                ];
                                            })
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
                                                    return _vm_.i5UpName;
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
                                                    return _vm_.play6(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "del-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.del6(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "del-text"
                                                    ],
                                                    value: "×"
                                                }
                                            }, [])
                                        ]),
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
                                                        return _vm_.i6Pic;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.i6Cached;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cover-tag"
                                                            ],
                                                            value: "已下载"
                                                        }
                                                    }, [])
                                                ];
                                            })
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
                                                    return _vm_.i6UpName;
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
                                                    return _vm_.play7(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "del-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.del7(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "del-text"
                                                    ],
                                                    value: "×"
                                                }
                                            }, [])
                                        ]),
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
                                                        return _vm_.i7Pic;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.i7Cached;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cover-tag"
                                                            ],
                                                            value: "已下载"
                                                        }
                                                    }, [])
                                                ];
                                            })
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
                                                    return _vm_.i7UpName;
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
                                                    return _vm_.play8(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("div", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "del-btn"
                                                ],
                                                events: {
                                                    click: function(evt) {
                                                        return _vm_.del8(evt);
                                                    }
                                                }
                                            }
                                        }, [
                                            aiot.__ce__("text", {
                                                __vm__: _vm_,
                                                __opts__: {
                                                    classList: [
                                                        "del-text"
                                                    ],
                                                    value: "×"
                                                }
                                            }, [])
                                        ]),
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
                                                        return _vm_.i8Pic;
                                                    }
                                                }
                                            }, []),
                                            aiot.__ci__({
                                                __vm__: _vm_,
                                                __opts__: {
                                                    shown: function() {
                                                        return _vm_.i8Cached;
                                                    }
                                                }
                                            }, function() {
                                                return [
                                                    aiot.__ce__("text", {
                                                        __vm__: _vm_,
                                                        __opts__: {
                                                            classList: [
                                                                "cover-tag"
                                                            ],
                                                            value: "已下载"
                                                        }
                                                    }, [])
                                                ];
                                            })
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
                                                    return _vm_.i8UpName;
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
