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
                            width: "316px",
                            height: "50px",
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
                            width: "40px",
                            height: "40px",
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
                            fontSize: "38px"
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
                            fontSize: "24px",
                            fontWeight: "bold",
                            marginLeft: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "profile-card"
                            ]
                        ],
                        {
                            width: "306px",
                            height: "168px",
                            marginTop: "8px",
                            borderRadius: "24px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
                            alignItems: "center",
                            justifyContent: "center",
                            flexDirection: "column"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "qr-card"
                            ]
                        ],
                        {
                            width: "300px",
                            height: "300px",
                            marginTop: "8px",
                            borderRadius: "24px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
                            alignItems: "center",
                            justifyContent: "center",
                            flexDirection: "column"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "qr-img"
                            ]
                        ],
                        {
                            width: "208px",
                            height: "208px",
                            borderRadius: "10px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "qr-title"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "18px",
                            fontWeight: "bold",
                            marginTop: "8px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "qr-sub"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.58)",
                            fontSize: "13px",
                            marginTop: "5px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "login-row"
                            ]
                        ],
                        {
                            width: "300px",
                            height: "42px",
                            marginTop: "8px",
                            flexDirection: "row",
                            justifyContent: "space-between"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "mini-btn"
                            ]
                        ],
                        {
                            width: "144px",
                            height: "40px",
                            borderRadius: "20px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "login-wide"
                            ]
                        ],
                        {
                            width: "300px",
                            height: "38px",
                            marginTop: "6px",
                            borderRadius: "19px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "mini-text"
                            ]
                        ],
                        {
                            color: "#ffffff",
                            fontSize: "15px"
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
                                "avatar"
                            ]
                        ],
                        {
                            width: "64px",
                            height: "64px",
                            borderRadius: "32px",
                            objectFit: "cover"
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
                            fontSize: "24px",
                            fontWeight: "bold",
                            marginTop: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "sub"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.55)",
                            fontSize: "14px",
                            marginTop: "5px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "stat-row"
                            ]
                        ],
                        {
                            width: "220px",
                            height: "28px",
                            marginTop: "5px",
                            flexDirection: "row",
                            justifyContent: "space-between"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "stat-item"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "15px",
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
                            width: "306px",
                            height: "148px",
                            marginTop: "8px",
                            borderRadius: "20px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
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
                                "account-row"
                            ]
                        ],
                        {
                            width: "316px",
                            height: "56px",
                            marginTop: "6px",
                            flexDirection: "row",
                            justifyContent: "space-between"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "account-btn"
                            ]
                        ],
                        {
                            width: "152px",
                            height: "52px",
                            borderRadius: "26px",
                            backgroundColor: "rgba(255, 255, 255, 0.12)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
                            flexDirection: "row",
                            justifyContent: "center",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "account-icon"
                            ]
                        ],
                        {
                            width: "22px",
                            height: "22px",
                            marginRight: "6px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "account-text"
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
                                "row"
                            ]
                        ],
                        {
                            width: "286px",
                            height: "36px",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "label"
                            ]
                        ],
                        {
                            color: "rgba(255, 255, 255, 0.72)",
                            fontSize: "17px"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "value"
                            ]
                        ],
                        {
                            color: "#fb7299",
                            fontSize: "17px",
                            fontWeight: "bold"
                        }
                    ],
                    [
                        [
                            [
                                0,
                                "level-img"
                            ]
                        ],
                        {
                            width: "92px",
                            height: "36px",
                            objectFit: "contain"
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
                            width: "220px",
                            height: "44px",
                            marginTop: "8px",
                            borderRadius: "22px",
                            backgroundColor: "rgba(251, 114, 153, 0.5)",
                            borderTopWidth: "1px",
                            borderRightWidth: "1px",
                            borderBottomWidth: "1px",
                            borderLeftWidth: "1px",
                            borderTopColor: "rgba(255,255,255,0.1)",
                            borderRightColor: "rgba(255,255,255,0.1)",
                            borderBottomColor: "rgba(255,255,255,0.1)",
                            borderLeftColor: "rgba(255,255,255,0.1)",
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
                                "tip"
                            ]
                        ],
                        {
                            width: "300px",
                            color: "rgba(255, 255, 255, 0.42)",
                            fontSize: "12px",
                            textAlign: "center",
                            marginTop: "8px"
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
                            avatar: '/common/images/icon.png',
                            uname: '未登录',
                            status: '等待读取账号数据',
                            loginStatus: '正在生成二维码...',
                            qrUrl: '',
                            qrImg: '/common/images/icon.png',
                            authCode: '',
                            qrSource: 0,
                            timer: null,
                            qrRetryTimer: null,
                            profileLoaded: false,
                            qrLoading: false,
                            cookie: '',
                            showLogin: true,
                            showProfile: false,
                            mainBtnText: '刷新个人数据',
                            tip: 'TV端官方接口登录，Cookie直接从响应体获取。',
                            mid: '-',
                            money: '-',
                            level: '-',
                            levelImg: '/common/images/level_bili_0.png',
                            mode: '热门',
                            following: '-',
                            follower: '-',
                            appkey: '4409e2ce8ffd12b8',
                            appsec: '59b43e04ad6965f34319062b478f83dd'
                        },
                        onInit () {
                            var self = this;
                            this._hidden = false;
                            _system3.default.get({
                                key: 'bili_avatar_cached',
                                success: function(pic) {
                                    if (pic && pic.length > 10) self.avatar = pic;
                                },
                                fail: function() {}
                            });
                            this.loadProfile();
                        },
                        onShow () {
                            this._hidden = false;
                            if (!this.profileLoaded || !this.showLogin) return;
                            if (this.authCode) {
                                if (!this.timer) this.startPoll();
                            } else if (!this.qrUrl) this.createQr();
                        },
                        onHide () {
                            this._hidden = true;
                            this.clearQrTimers();
                        },
                        scheduleQrRetry (fn, delay) {
                            var self = this;
                            if (this.qrRetryTimer) clearTimeout(this.qrRetryTimer);
                            this.qrRetryTimer = setTimeout(function() {
                                self.qrRetryTimer = null;
                                if (self._hidden || !self.showLogin) return;
                                fn();
                            }, delay || 2000);
                        },
                        clearQrTimers () {
                            if (this.timer) {
                                clearInterval(this.timer);
                                this.timer = null;
                            }
                            if (this.qrRetryTimer) {
                                clearTimeout(this.qrRetryTimer);
                                this.qrRetryTimer = null;
                            }
                        },
                        md5 (str) {
                            function safeAdd(x, y) {
                                var lsw = (0xffff & x) + (0xffff & y);
                                var msw = (x >> 16) + (y >> 16) + (lsw >> 16);
                                return msw << 16 | 0xffff & lsw;
                            }
                            function bitRol(num, cnt) {
                                return num << cnt | num >>> 32 - cnt;
                            }
                            function cmn(q, a, b, x, s, t) {
                                return safeAdd(bitRol(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b);
                            }
                            function ff(a, b, c, d, x, s, t) {
                                return cmn(b & c | ~b & d, a, b, x, s, t);
                            }
                            function gg(a, b, c, d, x, s, t) {
                                return cmn(b & d | c & ~d, a, b, x, s, t);
                            }
                            function hh(a, b, c, d, x, s, t) {
                                return cmn(b ^ c ^ d, a, b, x, s, t);
                            }
                            function ii(a, b, c, d, x, s, t) {
                                return cmn(c ^ (b | ~d), a, b, x, s, t);
                            }
                            function binlMD5(x, len) {
                                x[len >> 5] |= 0x80 << len % 32;
                                x[(len + 64 >>> 9 << 4) + 14] = len;
                                var i, olda, oldb, oldc, oldd, a = 1732584193, b = -271733879, c = -1732584194, d = 271733878;
                                for(i = 0; i < x.length; i += 16){
                                    olda = a;
                                    oldb = b;
                                    oldc = c;
                                    oldd = d;
                                    a = ff(a, b, c, d, x[i], 7, -680876936);
                                    d = ff(d, a, b, c, x[i + 1], 12, -389564586);
                                    c = ff(c, d, a, b, x[i + 2], 17, 606105819);
                                    b = ff(b, c, d, a, x[i + 3], 22, -1044525330);
                                    a = ff(a, b, c, d, x[i + 4], 7, -176418897);
                                    d = ff(d, a, b, c, x[i + 5], 12, 1200080426);
                                    c = ff(c, d, a, b, x[i + 6], 17, -1473231341);
                                    b = ff(b, c, d, a, x[i + 7], 22, -45705983);
                                    a = ff(a, b, c, d, x[i + 8], 7, 1770035416);
                                    d = ff(d, a, b, c, x[i + 9], 12, -1958414417);
                                    c = ff(c, d, a, b, x[i + 10], 17, -42063);
                                    b = ff(b, c, d, a, x[i + 11], 22, -1990404162);
                                    a = ff(a, b, c, d, x[i + 12], 7, 1804603682);
                                    d = ff(d, a, b, c, x[i + 13], 12, -40341101);
                                    c = ff(c, d, a, b, x[i + 14], 17, -1502002290);
                                    b = ff(b, c, d, a, x[i + 15], 22, 1236535329);
                                    a = gg(a, b, c, d, x[i + 1], 5, -165796510);
                                    d = gg(d, a, b, c, x[i + 6], 9, -1069501632);
                                    c = gg(c, d, a, b, x[i + 11], 14, 643717713);
                                    b = gg(b, c, d, a, x[i], 20, -373897302);
                                    a = gg(a, b, c, d, x[i + 5], 5, -701558691);
                                    d = gg(d, a, b, c, x[i + 10], 9, 38016083);
                                    c = gg(c, d, a, b, x[i + 15], 14, -660478335);
                                    b = gg(b, c, d, a, x[i + 4], 20, -405537848);
                                    a = gg(a, b, c, d, x[i + 9], 5, 568446438);
                                    d = gg(d, a, b, c, x[i + 14], 9, -1019803690);
                                    c = gg(c, d, a, b, x[i + 3], 14, -187363961);
                                    b = gg(b, c, d, a, x[i + 8], 20, 1163531501);
                                    a = gg(a, b, c, d, x[i + 13], 5, -1444681467);
                                    d = gg(d, a, b, c, x[i + 2], 9, -51403784);
                                    c = gg(c, d, a, b, x[i + 7], 14, 1735328473);
                                    b = gg(b, c, d, a, x[i + 12], 20, -1926607734);
                                    a = hh(a, b, c, d, x[i + 5], 4, -378558);
                                    d = hh(d, a, b, c, x[i + 8], 11, -2022574463);
                                    c = hh(c, d, a, b, x[i + 11], 16, 1839030562);
                                    b = hh(b, c, d, a, x[i + 14], 23, -35309556);
                                    a = hh(a, b, c, d, x[i + 1], 4, -1530992060);
                                    d = hh(d, a, b, c, x[i + 4], 11, 1272893353);
                                    c = hh(c, d, a, b, x[i + 7], 16, -155497632);
                                    b = hh(b, c, d, a, x[i + 10], 23, -1094730640);
                                    a = hh(a, b, c, d, x[i + 13], 4, 681279174);
                                    d = hh(d, a, b, c, x[i], 11, -358537222);
                                    c = hh(c, d, a, b, x[i + 3], 16, -722521979);
                                    b = hh(b, c, d, a, x[i + 6], 23, 76029189);
                                    a = hh(a, b, c, d, x[i + 9], 4, -640364487);
                                    d = hh(d, a, b, c, x[i + 12], 11, -421815835);
                                    c = hh(c, d, a, b, x[i + 15], 16, 530742520);
                                    b = hh(b, c, d, a, x[i + 2], 23, -995338651);
                                    a = ii(a, b, c, d, x[i], 6, -198630844);
                                    d = ii(d, a, b, c, x[i + 7], 10, 1126891415);
                                    c = ii(c, d, a, b, x[i + 14], 15, -1416354905);
                                    b = ii(b, c, d, a, x[i + 5], 21, -57434055);
                                    a = ii(a, b, c, d, x[i + 12], 6, 1700485571);
                                    d = ii(d, a, b, c, x[i + 3], 10, -1894986606);
                                    c = ii(c, d, a, b, x[i + 10], 15, -1051523);
                                    b = ii(b, c, d, a, x[i + 1], 21, -2054922799);
                                    a = ii(a, b, c, d, x[i + 8], 6, 1873313359);
                                    d = ii(d, a, b, c, x[i + 15], 10, -30611744);
                                    c = ii(c, d, a, b, x[i + 6], 15, -1560198380);
                                    b = ii(b, c, d, a, x[i + 13], 21, 1309151649);
                                    a = ii(a, b, c, d, x[i + 4], 6, -145523070);
                                    d = ii(d, a, b, c, x[i + 11], 10, -1120210379);
                                    c = ii(c, d, a, b, x[i + 2], 15, 718787259);
                                    b = ii(b, c, d, a, x[i + 9], 21, -343485551);
                                    a = safeAdd(a, olda);
                                    b = safeAdd(b, oldb);
                                    c = safeAdd(c, oldc);
                                    d = safeAdd(d, oldd);
                                }
                                return [
                                    a,
                                    b,
                                    c,
                                    d
                                ];
                            }
                            function binl2hex(binarray) {
                                var hexTab = '0123456789abcdef', str = '', i;
                                for(i = 0; i < 4 * binarray.length; i++)str += hexTab.charAt(binarray[i >> 2] >> i % 4 * 8 + 4 & 0xf) + hexTab.charAt(binarray[i >> 2] >> i % 4 * 8 & 0xf);
                                return str;
                            }
                            function str2binl(str) {
                                var bin = [], mask = 255, i;
                                for(i = 0; i < 8 * str.length; i += 8)bin[i >> 5] |= (str.charCodeAt(i / 8) & mask) << i % 32;
                                return bin;
                            }
                            var s = str;
                            var utf8 = '';
                            for(var i = 0; i < s.length; i++){
                                var c = s.charCodeAt(i);
                                if (c < 128) utf8 += s.charAt(i);
                                else if (c < 2048) utf8 += String.fromCharCode(c >> 6 | 192, 63 & c | 128);
                                else utf8 += String.fromCharCode(c >> 12 | 224, c >> 6 & 63 | 128, 63 & c | 128);
                            }
                            return binl2hex(binlMD5(str2binl(utf8), 8 * utf8.length));
                        },
                        signParams (params) {
                            return this.md5(params + this.appsec);
                        },
                        createQr () {
                            var self = this;
                            if (this._hidden || this.qrLoading) return;
                            this.qrLoading = true;
                            this.loginStatus = '正在请求 TV端二维码...';
                            var ts = Math.floor(new Date().getTime() / 1000).toString();
                            var params = 'appkey=' + this.appkey + '&local_id=0&ts=' + ts;
                            var sign = this.signParams(params);
                            var body = params + '&sign=' + sign;
                            _system2.default.fetch({
                                url: 'https://passport.bilibili.com/x/passport-tv-login/qrcode/auth_code',
                                method: 'POST',
                                data: body,
                                responseType: 'json',
                                timeout: 15000,
                                header: {
                                    'Content-Type': 'application/x-www-form-urlencoded',
                                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:129.0) Gecko/20100101 Firefox/129.0'
                                },
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) {
                                        try {
                                            data = JSON.parse(data);
                                        } catch (e) {
                                            self.qrLoading = false;
                                            self.loginStatus = '数据解析异常，重试中...';
                                            self.scheduleQrRetry(function() {
                                                self.createQr();
                                            }, 2000);
                                            return;
                                        }
                                    }
                                    self.qrLoading = false;
                                    if (data && 0 === data.code && data.data && data.data.url) {
                                        self.qrUrl = data.data.url;
                                        self.authCode = data.data.auth_code;
                                        self.updateQrImage();
                                        self.loginStatus = '请用 B站 客户端扫码';
                                        self.startPoll();
                                    } else {
                                        self.loginStatus = '二维码接口错误: ' + (data ? data.code : 'null');
                                        self.scheduleQrRetry(function() {
                                            self.createQr();
                                        }, 2000);
                                    }
                                },
                                fail: function() {
                                    self.qrLoading = false;
                                    self.loginStatus = '二维码生成失败，自动重试...';
                                    self.scheduleQrRetry(function() {
                                        self.createQr();
                                    }, 2000);
                                }
                            });
                        },
                        updateQrImage () {
                            var encoded = encodeURIComponent(this.qrUrl);
                            if (0 === this.qrSource) this.qrImg = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encoded;
                            else if (1 === this.qrSource) this.qrImg = 'https://quickchart.io/qr?size=220&margin=1&text=' + encoded;
                            else this.qrImg = 'https://chart.googleapis.com/chart?cht=qr&chs=220x220&chl=' + encoded;
                        },
                        switchQrSource () {
                            if (!this.qrUrl) return void this.createQr();
                            this.qrSource = this.qrSource + 1;
                            if (this.qrSource > 2) this.qrSource = 0;
                            this.updateQrImage();
                            this.loginStatus = '已切换二维码源 ' + (this.qrSource + 1);
                        },
                        startPoll () {
                            var self = this;
                            if (this.timer) clearInterval(this.timer);
                            this.timer = null;
                            if (this._hidden || !this.showLogin) return;
                            this.timer = setInterval(function() {
                                self.checkLoginNow();
                            }, 2000);
                        },
                        checkLoginNow () {
                            var self = this;
                            if (!this.authCode) {
                                this.loginStatus = '请先刷新二维码';
                                return;
                            }
                            var ts = Math.floor(new Date().getTime() / 1000).toString();
                            var params = 'appkey=' + this.appkey + '&auth_code=' + this.authCode + '&local_id=0&ts=' + ts;
                            var sign = this.signParams(params);
                            var body = params + '&sign=' + sign;
                            _system2.default.fetch({
                                url: 'https://passport.bilibili.com/x/passport-tv-login/qrcode/poll',
                                method: 'POST',
                                data: body,
                                responseType: 'json',
                                timeout: 10000,
                                header: {
                                    'Content-Type': 'application/x-www-form-urlencoded',
                                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:129.0) Gecko/20100101 Firefox/129.0'
                                },
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) {
                                        try {
                                            data = JSON.parse(data);
                                        } catch (e) {
                                            self.loginStatus = '数据解析异常，等待重试...';
                                            return;
                                        }
                                    }
                                    if (!data) {
                                        self.loginStatus = '等待扫码...';
                                        return;
                                    }
                                    if (0 === data.code && data.data) {
                                        if (self.timer) {
                                            clearInterval(self.timer);
                                            self.timer = null;
                                        }
                                        self.loginStatus = '登录成功，正在提取Cookie...';
                                        var cookie = self.extractCookiesFromBody(data.data);
                                        if (cookie) {
                                            self.cookie = cookie;
                                            _system3.default.set({
                                                key: 'bili_cookie',
                                                value: cookie
                                            });
                                            _system3.default.set({
                                                key: 'bili_login_ok',
                                                value: '1'
                                            });
                                            if (data.data.access_token) _system3.default.set({
                                                key: 'bili_access_token',
                                                value: data.data.access_token
                                            });
                                            if (data.data.refresh_token) _system3.default.set({
                                                key: 'bili_refresh_token',
                                                value: data.data.refresh_token
                                            });
                                            if (data.data.mid) _system3.default.set({
                                                key: 'bili_mid',
                                                value: '' + data.data.mid
                                            });
                                            self.loginStatus = '登录成功，加载个人数据...';
                                            self.showLogin = false;
                                            self.showProfile = true;
                                            self.mainBtnText = '刷新个人数据';
                                            self.fetchNav();
                                        } else {
                                            self.loginStatus = 'Cookie提取失败，请重新扫码';
                                            self.authCode = '';
                                            self.scheduleQrRetry(function() {
                                                self.createQr();
                                            }, 1500);
                                        }
                                    } else if (86038 === data.code) {
                                        self.loginStatus = '二维码过期，自动刷新中...';
                                        self.authCode = '';
                                        self.createQr();
                                    } else if (86090 === data.code) self.loginStatus = '已扫码，请在手机确认';
                                    else data.code, self.loginStatus = '等待扫码...';
                                },
                                fail: function() {
                                    self.loginStatus = '网络检查中...';
                                }
                            });
                        },
                        extractCookiesFromBody (dataObj) {
                            var parts = [];
                            if (dataObj.cookie_info && dataObj.cookie_info.cookies) {
                                var cookies = dataObj.cookie_info.cookies;
                                for(var i = 0; i < cookies.length; i++){
                                    var c = cookies[i];
                                    if (c.name && c.value) parts.push(c.name + '=' + c.value);
                                }
                            }
                            if (parts.length > 0) return parts.join('; ');
                            return '';
                        },
                        useSavedCookie () {
                            var self = this;
                            _system3.default.get({
                                key: 'bili_cookie',
                                success: function(data) {
                                    if (data && data.length > 10) {
                                        if (self.timer) {
                                            clearInterval(self.timer);
                                            self.timer = null;
                                        }
                                        self.cookie = data;
                                        self.showLogin = false;
                                        self.showProfile = true;
                                        self.mainBtnText = '刷新个人数据';
                                        self.profileLoaded = true;
                                        self.fetchNav();
                                    } else {
                                        self.loginStatus = '还没有导入 Cookie';
                                        self.tip = '请使用B站客户端扫描二维码登录。';
                                    }
                                },
                                fail: function() {
                                    self.loginStatus = '还没有导入 Cookie';
                                }
                            });
                        },
                        loadProfile () {
                            var self = this;
                            _system3.default.get({
                                key: 'bili_cookie',
                                success: function(data) {
                                    if (data && data.length > 10) {
                                        self.cookie = data;
                                        self.mode = '个性化';
                                        self.showLogin = false;
                                        self.showProfile = true;
                                        self.mainBtnText = '刷新个人数据';
                                        self.profileLoaded = true;
                                        self.fetchNav();
                                    } else {
                                        self.status = '未登录';
                                        self.mode = '热门';
                                        self.showLogin = true;
                                        self.showProfile = false;
                                        self.mainBtnText = '生成登录二维码';
                                        self.profileLoaded = true;
                                        self.createQr();
                                    }
                                },
                                fail: function() {
                                    self.status = '未登录';
                                    self.mode = '热门';
                                    self.showLogin = true;
                                    self.showProfile = false;
                                    self.mainBtnText = '生成登录二维码';
                                    self.profileLoaded = true;
                                    self.createQr();
                                }
                            });
                        },
                        fetchNav () {
                            var self = this;
                            this.status = '正在请求个人数据(V2)...';
                            _system2.default.fetch({
                                url: 'https://app.bilibili.com/x/v2/account/myinfo',
                                header: {
                                    Cookie: this.cookie,
                                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:129.0) Gecko/20100101 Firefox/129.0',
                                    Referer: 'https://www.bilibili.com/'
                                },
                                responseType: 'json',
                                timeout: 15000,
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && 0 === data.code && data.data) {
                                        var d = data.data;
                                        self.uname = d.name || 'B站用户';
                                        self.mid = d.mid ? '' + d.mid : '-';
                                        self.money = d.coins ? '' + d.coins : '0';
                                        var currentLevel = d.level || 0;
                                        self.level = 'LV' + currentLevel;
                                        self.levelImg = self.buildLevelImg(currentLevel);
                                        self.avatar = self.buildAvatarUrl(d.face || '/common/images/icon.png');
                                        _system3.default.set({
                                            key: 'bili_avatar_cached',
                                            value: self.avatar
                                        });
                                        _system3.default.set({
                                            key: 'bili_uname_cached',
                                            value: self.uname
                                        });
                                        self.status = '已登录';
                                        self.tip = 'TV端登录成功，Cookie已从响应体直接获取。';
                                        self.fetchRelationStat();
                                    } else self.fetchNavFallback();
                                },
                                fail: function() {
                                    self.fetchNavFallback();
                                }
                            });
                        },
                        fetchNavFallback () {
                            var self = this;
                            this.status = '正在请求个人数据(Web)...';
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/web-interface/nav',
                                header: {
                                    Cookie: this.cookie,
                                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:129.0) Gecko/20100101 Firefox/129.0',
                                    Referer: 'https://www.bilibili.com/'
                                },
                                responseType: 'json',
                                success: function(res) {
                                    var data = res.data;
                                    if ('string' == typeof data) data = JSON.parse(data);
                                    if (data && data.data && data.data.isLogin) {
                                        self.uname = data.data.uname || 'B站用户';
                                        self.mid = data.data.mid ? '' + data.data.mid : '-';
                                        self.money = data.data.money ? '' + data.data.money : '0';
                                        var currentLevel = data.data.level_info && data.data.level_info.current_level ? data.data.level_info.current_level : 0;
                                        self.level = 'LV' + currentLevel;
                                        self.levelImg = self.buildLevelImg(currentLevel);
                                        self.avatar = self.buildAvatarUrl(data.data.face || '/common/images/icon.png');
                                        _system3.default.set({
                                            key: 'bili_avatar_cached',
                                            value: self.avatar
                                        });
                                        _system3.default.set({
                                            key: 'bili_uname_cached',
                                            value: self.uname
                                        });
                                        self.status = '已登录';
                                        self.tip = 'TV端登录成功，首页会优先尝试个性化推荐。';
                                        self.fetchRelationStat();
                                    } else {
                                        self.status = '登录态不可用，请重新扫码';
                                        self.uname = '未登录';
                                        self.showLogin = true;
                                        self.showProfile = false;
                                        _system3.default.set({
                                            key: 'bili_login_ok',
                                            value: '0'
                                        });
                                        _system3.default.set({
                                            key: 'bili_cookie',
                                            value: ''
                                        });
                                        self.createQr();
                                    }
                                },
                                fail: function() {
                                    self.status = '个人数据接口请求失败';
                                }
                            });
                        },
                        cleanImageUrl (url) {
                            if (!url) return '';
                            if (0 !== url.indexOf('http') && 0 === url.indexOf('//')) url = 'https:' + url;
                            if (url.indexOf('@') > 0) url = url.split('@')[0];
                            return url;
                        },
                        buildAvatarUrl (url) {
                            var pic = this.cleanImageUrl(url);
                            if (!pic) return '/common/images/icon.png';
                            if (pic.indexOf('hdslb.com') > 0 || pic.indexOf('biliimg.com') > 0) pic += '@56w_56h_1e_1c.jpg';
                            return pic;
                        },
                        buildLevelImg (level) {
                            var lv = parseInt(level);
                            if (isNaN(lv) || lv < 0) lv = 0;
                            if (lv > 6) lv = 6;
                            return '/common/images/level_bili_' + lv + '.png';
                        },
                        formatNum (num) {
                            if (!num) return '0';
                            if (num > 10000) return (num / 10000).toFixed(1) + '万';
                            return '' + num;
                        },
                        fetchRelationStat () {
                            var self = this;
                            if (!this.mid || '-' === this.mid) return;
                            _system2.default.fetch({
                                url: 'https://api.bilibili.com/x/relation/stat?vmid=' + this.mid,
                                header: {
                                    Cookie: this.cookie,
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
                        openFavorites () {
                            _system.default.push({
                                uri: '/favhistory',
                                params: {
                                    tab: 'fav'
                                }
                            });
                        },
                        openHistory () {
                            _system.default.push({
                                uri: '/favhistory',
                                params: {
                                    tab: 'history'
                                }
                            });
                        },
                        openWatchLater () {
                            _system.default.push({
                                uri: '/watchlater'
                            });
                        },
                        goSettings () {
                            _system.default.push({
                                uri: '/settings'
                            });
                        },
                        back () {
                            _system.default.back();
                        },
                        goDynamic () {
                            _system.default.push({
                                uri: '/dynamic'
                            });
                        },
                        goMessages () {
                            _system.default.push({
                                uri: '/messages'
                            });
                        },
                        goManga () {
                            _system.default.push({
                                uri: '/manga'
                            });
                        },
                        onDestroy () {
                            this._hidden = true;
                            this.clearQrTimers();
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
                                    value: "账号"
                                }
                            }, [])
                        ]),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.showProfile;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "profile-card"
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
                                                return _vm_.avatar;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "name"
                                            ],
                                            value: function() {
                                                return _vm_.uname;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "sub"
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
                                                "stat-row"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "stat-item"
                                                ],
                                                value: function() {
                                                    return "关注 " + _vm_.following;
                                                }
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "stat-item"
                                                ],
                                                value: function() {
                                                    return "粉丝 " + _vm_.follower;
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
                                    return _vm_.showLogin;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "qr-card"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("image", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "qr-img"
                                            ],
                                            src: function() {
                                                return _vm_.qrImg;
                                            }
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "qr-title"
                                            ],
                                            value: "用 B站 客户端扫码"
                                        }
                                    }, []),
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "qr-sub"
                                            ],
                                            value: function() {
                                                return _vm_.loginStatus;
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
                                    return _vm_.showLogin;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "login-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mini-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.createQr(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mini-text"
                                                ],
                                                value: "刷新二维码"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mini-btn",
                                                "pink"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.checkLoginNow(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "mini-text",
                                                    "white"
                                                ],
                                                value: "检查登录"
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
                                    return _vm_.showLogin;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "login-wide"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.switchQrSource(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mini-text"
                                            ],
                                            value: "二维码不显示？切换二维码源"
                                        }
                                    }, [])
                                ])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.showLogin;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "login-wide"
                                        ],
                                        events: {
                                            click: function(evt) {
                                                return _vm_.useSavedCookie(evt);
                                            }
                                        }
                                    }
                                }, [
                                    aiot.__ce__("text", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "mini-text"
                                            ],
                                            value: "已导入 Cookie？点这里登录"
                                        }
                                    }, [])
                                ])
                            ];
                        }),
                        aiot.__ci__({
                            __vm__: _vm_,
                            __opts__: {
                                shown: function() {
                                    return _vm_.showProfile;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "info-card"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "row"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "label"
                                                ],
                                                value: "UID"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "value"
                                                ],
                                                value: function() {
                                                    return _vm_.mid;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "row"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "label"
                                                ],
                                                value: "硬币"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "value"
                                                ],
                                                value: function() {
                                                    return _vm_.money;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "row"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "label"
                                                ],
                                                value: "等级"
                                            }
                                        }, []),
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "level-img"
                                                ],
                                                src: function() {
                                                    return _vm_.levelImg;
                                                }
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "row"
                                            ]
                                        }
                                    }, [
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "label"
                                                ],
                                                value: "推荐模式"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "value"
                                                ],
                                                value: function() {
                                                    return _vm_.mode;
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
                                    return _vm_.showProfile;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "account-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.goDynamic(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-icon"
                                                ],
                                                src: "/common/images/icon_dynamic.png"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-text"
                                                ],
                                                value: "动态"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-btn",
                                                "pink"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.goMessages(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-icon"
                                                ],
                                                src: "/common/images/icon_message.png"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-text",
                                                    "white"
                                                ],
                                                value: "私信"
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
                                    return _vm_.showProfile;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "account-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openFavorites(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-icon"
                                                ],
                                                src: "/common/images/icon_favorite.png"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-text"
                                                ],
                                                value: "收藏"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openHistory(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-icon"
                                                ],
                                                src: "/common/images/icon_history.png"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-text"
                                                ],
                                                value: "观看历史"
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
                                    return _vm_.showProfile;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "account-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.openWatchLater(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-icon"
                                                ],
                                                src: "/common/images/icon_watchlater.png"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-text"
                                                ],
                                                value: "稍后再看"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-btn"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.goManga(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-icon"
                                                ],
                                                src: "/common/images/icon_manga.png"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-text"
                                                ],
                                                value: "漫画"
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
                                    return _vm_.showProfile;
                                }
                            }
                        }, function() {
                            return [
                                aiot.__ce__("div", {
                                    __vm__: _vm_,
                                    __opts__: {
                                        classList: [
                                            "account-row"
                                        ]
                                    }
                                }, [
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-btn",
                                                "pink"
                                            ],
                                            events: {
                                                click: function(evt) {
                                                    return _vm_.goSettings(evt);
                                                }
                                            }
                                        }
                                    }, [
                                        aiot.__ce__("image", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-icon"
                                                ],
                                                src: "/common/images/icon_settings.png"
                                            }
                                        }, []),
                                        aiot.__ce__("text", {
                                            __vm__: _vm_,
                                            __opts__: {
                                                classList: [
                                                    "account-text",
                                                    "white"
                                                ],
                                                value: "设置"
                                            }
                                        }, [])
                                    ]),
                                    aiot.__ce__("div", {
                                        __vm__: _vm_,
                                        __opts__: {
                                            classList: [
                                                "account-btn"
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
                                                    "account-text"
                                                ],
                                                value: "返回"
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
                                    "btn"
                                ],
                                events: {
                                    click: function(evt) {
                                        return _vm_.loadProfile(evt);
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
                                    value: function() {
                                        return _vm_.mainBtnText;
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
                                value: function() {
                                    return _vm_.tip;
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
        };
        return createPageHandler();
    })(global, globalThis, window, $app_exports$, $app_evaluate$);
}
