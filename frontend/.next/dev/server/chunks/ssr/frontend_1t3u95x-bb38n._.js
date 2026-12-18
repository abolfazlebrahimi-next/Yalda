(()=>{"use strict";module.exports=["[project]/frontend/app/page.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LandingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// app/page.jsx — full-screen onboarding: bento collage → headline → CTAs → nav
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/avatars.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/components/light.jsx [app-ssr] (ecmascript) <locals>");
'use client';
;
;
;
;
;
;
;
function LandingPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [me, setMe] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setMe((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])());
    }, []);
    const signedIn = Boolean(me && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isSignedIn"])(me));
    const avatar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveAvatar"])(me?.avatar, me?.playerId);
    const label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fullName"])(me) || me?.nickname || '';
    const go = (path)=>router.push(signedIn ? path : `/login?next=${path}`);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "home",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "collage collage--bleed",
                "aria-label": "حالت‌های بازی",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "tile tile--hero",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                className: "art art--boy",
                                src: "/art/hero-boy.webp",
                                alt: "",
                                width: "501",
                                height: "719"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/page.jsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "fun-pill",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        children: "★"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/page.jsx",
                                        lineNumber: 28,
                                        columnNumber: 38
                                    }, this),
                                    " بازی‌های جذاب"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/page.jsx",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/page.jsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stack",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "tile tile--friends tile--link",
                                href: "https://luko.ir",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "aria-label": "چالش با دوستان",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    className: "art art--friends",
                                    src: "/art/hero-girl-question.webp",
                                    alt: "",
                                    width: "587",
                                    height: "736"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/page.jsx",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/page.jsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "tile tile--trophy",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    className: "art art--trophy",
                                    src: "/art/hero-girl-trophy.webp",
                                    alt: "",
                                    width: "553",
                                    height: "738"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/page.jsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/page.jsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/page.jsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "home-top",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: signedIn ? '/profile' : '/login',
                                className: "home-user",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Avatar"], {
                                        avatar: avatar,
                                        size: 34
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/page.jsx",
                                        lineNumber: 49,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: signedIn ? label || 'پهلوان' : 'ورود / ثبت‌نام'
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/page.jsx",
                                                lineNumber: 51,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: signedIn ? 'پروفایل من' : 'با شمارهٔ موبایل'
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/page.jsx",
                                                lineNumber: 52,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/page.jsx",
                                        lineNumber: 50,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/page.jsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/leaderboard",
                                className: "collage-dot",
                                "aria-label": "تالار قهرمانان",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 24 24",
                                    width: "15",
                                    height: "15",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.1",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M8 4h8v5a4 4 0 0 1-8 0z"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/page.jsx",
                                            lineNumber: 57,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M8 5.5H5.5A2.5 2.5 0 0 0 8 9M16 5.5h2.5A2.5 2.5 0 0 1 16 9"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/page.jsx",
                                            lineNumber: 58,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M12 13v3.5M8.5 20h7M10 20l.5-3.5h3l.5 3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/page.jsx",
                                            lineNumber: 59,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/page.jsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/page.jsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/page.jsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/page.jsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "home-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "intro-title",
                        children: "با بازی، دانش و مهارت بساز"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/page.jsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "intro-lede",
                        children: "ده پرسش شاهنامه در هر نبرد؛ با بازیکنان آنلاین بجنگ یا یک اتاق خانوادگی بساز و رتبه‌ات را در تالار قهرمانان بالا ببر."
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/page.jsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "intro-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "lp-btn lp-btn--red lp-btn--full intro-cta",
                                onClick: ()=>go('/duel'),
                                children: "شروع بازی"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/page.jsx",
                                lineNumber: 74,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "lp-btn lp-btn--outline lp-btn--full intro-cta",
                                onClick: ()=>go('/family'),
                                children: "ساخت اتاق خانوادگی"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/page.jsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/page.jsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/page.jsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TabBar"], {
                active: "home"
            }, void 0, false, {
                fileName: "[project]/frontend/app/page.jsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/page.jsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/components/characters.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BoyReading",
    ()=>BoyReading,
    "CrownTiny",
    ()=>CrownTiny,
    "GirlLaptop",
    ()=>GirlLaptop,
    "GirlTrophy",
    ()=>GirlTrophy,
    "KidAvatar",
    ()=>KidAvatar,
    "Spark",
    ()=>Spark,
    "avatarVariant",
    ()=>avatarVariant,
    "palette",
    ()=>C
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
// components/characters.jsx — hand-drawn flat characters for the minimal red/green theme.
// Everything is inline SVG: no external assets, crisp at any size, fully themeable.
const C = {
    skin: '#F2C39D',
    skinSoft: '#E7AE85',
    hair: '#26221F',
    hairSoft: '#3E3833',
    red: '#C4303F',
    redDeep: '#96202D',
    redSoft: '#F6D2D5',
    green: '#1E7A4F',
    greenDeep: '#14603C',
    greenSoft: '#CFE6D7',
    cream: '#FFF9EF',
    paper: '#F1EDE3',
    ink: '#1A1B18',
    amber: '#E9A93C',
    amberDeep: '#C4861F',
    white: '#FFFFFF'
};
/* ---------------------------------------------------------------- helpers */ function Face({ x = 0, y = 0, happy = false, cheek = true }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
        transform: `translate(${x} ${y})`,
        children: [
            happy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M-16 -2q5 -7 10 0",
                        stroke: C.ink,
                        strokeWidth: "3.4",
                        strokeLinecap: "round",
                        fill: "none"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 -2q5 -7 10 0",
                        stroke: C.ink,
                        strokeWidth: "3.4",
                        strokeLinecap: "round",
                        fill: "none"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 30,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "-11",
                        cy: "-2",
                        r: "4",
                        fill: C.ink
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 36,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "11",
                        cy: "-2",
                        r: "4",
                        fill: C.ink
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 35,
                columnNumber: 9
            }, this),
            cheek && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                        cx: "-19",
                        cy: "9",
                        rx: "6",
                        ry: "4",
                        fill: C.redSoft,
                        opacity: "0.85"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                        cx: "19",
                        cy: "9",
                        rx: "6",
                        ry: "4",
                        fill: C.redSoft,
                        opacity: "0.85"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 41,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M-7 10q7 8 14 0",
                stroke: C.ink,
                strokeWidth: "3.2",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/characters.jsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
function BoyReading({ size = 240, className = '', style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 240 240",
        width: size,
        height: size,
        className: className,
        style: style,
        role: "img",
        "aria-label": "پهلوان در حال خواندن شاهنامه",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M58 214c0-19 28-31 62-31s62 12 62 31z",
                fill: C.green
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M120 183c-16 0-30 5-38 14h76c-8-9-22-14-38-14z",
                fill: C.greenDeep,
                opacity: "0.3"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "85",
                y: "122",
                width: "70",
                height: "62",
                rx: "26",
                fill: C.red
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M120 126v58",
                stroke: C.redDeep,
                strokeWidth: "3",
                opacity: "0.28"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "120",
                cy: "86",
                r: "37",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "82",
                cy: "88",
                r: "6.5",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "158",
                cy: "88",
                r: "6.5",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M120 48c22 0 37 16 37 37 0 5-3 6-6 2-6-10-17-15-31-15s-25 5-31 15c-3 4-6 3-6-2 0-21 15-37 37-37z",
                fill: C.hair
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Face, {
                x: 120,
                y: 92
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M98 140q-12 22-8 34",
                stroke: C.red,
                strokeWidth: "18",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M142 140q12 22 8 34",
                stroke: C.red,
                strokeWidth: "18",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M72 166q26-11 48 0v30q-22-11-48 0z",
                        fill: C.cream,
                        stroke: C.paper,
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M168 166q-26-11-48 0v30q22-11 48 0z",
                        fill: C.cream,
                        stroke: C.paper,
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M120 166v30",
                        stroke: C.redSoft,
                        strokeWidth: "3"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        stroke: C.greenSoft,
                        strokeWidth: "3",
                        strokeLinecap: "round",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M84 176h24"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/characters.jsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M84 185h16"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/characters.jsx",
                                lineNumber: 77,
                                columnNumber: 34
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M132 176h24"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/characters.jsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M140 185h16"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/characters.jsx",
                                lineNumber: 78,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "83",
                cy: "172",
                r: "9",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "157",
                cy: "172",
                r: "9",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                stroke: C.green,
                strokeWidth: "4.6",
                strokeLinecap: "round",
                fill: "none",
                opacity: "0.95",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M176 62q8-7 8-17"
                }, void 0, false, {
                    fileName: "[project]/frontend/components/characters.jsx",
                    lineNumber: 86,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "184",
                cy: "34",
                r: "4.6",
                fill: C.green
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "176",
                cy: "50",
                r: "3",
                fill: C.green,
                opacity: "0.55"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 89,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/characters.jsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
function GirlTrophy({ size = 240, className = '', style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 240 240",
        width: size,
        height: size,
        className: className,
        style: style,
        role: "img",
        "aria-label": "قهرمان با جام",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M110 170q-10 14-14 24",
                stroke: C.skin,
                strokeWidth: "16",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M130 170q10 14 14 24",
                stroke: C.skin,
                strokeWidth: "16",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                cx: "93",
                cy: "198",
                rx: "14",
                ry: "8.5",
                fill: C.green,
                transform: "rotate(-16 93 198)"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 102,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                cx: "147",
                cy: "198",
                rx: "14",
                ry: "8.5",
                fill: C.green,
                transform: "rotate(16 147 198)"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M98 148h44l10 26H88z",
                fill: C.red
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M88 172h64l2 6H86z",
                fill: C.redDeep,
                opacity: "0.5"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "97",
                y: "102",
                width: "46",
                height: "52",
                rx: "21",
                fill: C.green
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M101 112q-18-30-3-64",
                stroke: C.skin,
                strokeWidth: "15",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M139 112q18-30 3-64",
                stroke: C.skin,
                strokeWidth: "15",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M98 8h44v14a22 22 0 0 1-44 0z",
                        fill: C.amber
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M98 11h-8a10 10 0 0 0 10 12",
                        stroke: C.amberDeep,
                        strokeWidth: "4",
                        fill: "none",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M142 11h8a10 10 0 0 1-10 12",
                        stroke: C.amberDeep,
                        strokeWidth: "4",
                        fill: "none",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M120 34v9",
                        stroke: C.amberDeep,
                        strokeWidth: "5",
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "100",
                        y: "41",
                        width: "40",
                        height: "9",
                        rx: "4.5",
                        fill: C.amberDeep
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M107 14h6v13h-6z",
                        fill: C.white,
                        opacity: "0.45"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "98",
                cy: "47",
                r: "8.5",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "142",
                cy: "47",
                r: "8.5",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "120",
                cy: "86",
                r: "30",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "91",
                cy: "88",
                r: "6",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "149",
                cy: "88",
                r: "6",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M120 56c18 0 30 12 30 28 0 5-3 5-6 2-5-7-14-11-24-11s-19 4-24 11c-3 3-6 3-6-2 0-16 12-28 30-28z",
                fill: C.hair
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M148 70q15 6 12 22-2 10-11 12 6-14-3-27z",
                fill: C.hair
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Face, {
                x: 120,
                y: 90,
                happy: true
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 130,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/characters.jsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
function GirlLaptop({ size = 240, className = '', style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 240 240",
        width: size,
        height: size,
        className: className,
        style: style,
        role: "img",
        "aria-label": "دختر در حال بازی با لپ‌تاپ",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M62 216c0-24 26-38 58-38s58 14 58 38z",
                fill: C.red
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M120 178c-16 0-30 6-38 16h76c-8-10-22-16-38-16z",
                fill: C.redDeep,
                opacity: "0.35"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "80",
                y: "116",
                width: "80",
                height: "76",
                rx: "28",
                fill: C.green
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M92 138q-12 22 2 34",
                stroke: C.green,
                strokeWidth: "18",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M148 138q12 22-2 34",
                stroke: C.green,
                strokeWidth: "18",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "120",
                cy: "82",
                r: "38",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "82",
                cy: "84",
                r: "6.5",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "158",
                cy: "84",
                r: "6.5",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M120 44c22 0 38 15 38 36 0 6-2 16-6 20-2-12-4-22-10-26-8-6-36-6-44 0-6 4-8 14-10 26-4-4-6-14-6-20 0-21 16-36 38-36z",
                fill: C.hair
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 153,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Face, {
                x: 120,
                y: 86
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "74",
                        y: "176",
                        width: "92",
                        height: "26",
                        rx: "8",
                        fill: C.ink
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "82",
                        y: "166",
                        width: "76",
                        height: "8",
                        rx: "4",
                        fill: C.hairSoft
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 158,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "86",
                        y: "182",
                        width: "40",
                        height: "6",
                        rx: "3",
                        fill: C.greenSoft
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "86",
                        y: "192",
                        width: "24",
                        height: "5",
                        rx: "2.5",
                        fill: C.redSoft
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "150",
                        cy: "189",
                        r: "7",
                        fill: C.amber
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 161,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 156,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "80",
                cy: "184",
                r: "7.5",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 163,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "160",
                cy: "184",
                r: "7.5",
                fill: C.skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 164,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/characters.jsx",
        lineNumber: 139,
        columnNumber: 5
    }, this);
}
/* --------------------------------------------------------- mini avatars */ const AVATAR_SKINS = [
    '#F2C39D',
    '#E7B28C',
    '#D89B72',
    '#F6CDAE'
];
const AVATAR_HAIRS = [
    '#26221F',
    '#3E3833',
    '#4A2E22',
    '#1F1F1F'
];
const AVATAR_BG = [
    C.redSoft,
    C.greenSoft,
    '#F7E7C8',
    '#E9E4F3',
    C.redSoft,
    C.greenSoft
];
function KidAvatar({ size = 44, variant = 0, className = '', style }) {
    const v = ((variant | 0) % 6 + 6) % 6;
    const skin = AVATAR_SKINS[v % AVATAR_SKINS.length];
    const hair = AVATAR_HAIRS[v % AVATAR_HAIRS.length];
    const bg = AVATAR_BG[v];
    const headY = 34;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 64 64",
        width: size,
        height: size,
        className: className,
        style: style,
        role: "img",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "32",
                cy: "32",
                r: "32",
                fill: bg
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M10 64c0-13 10-20 22-20s22 7 22 20z",
                fill: v % 2 ? C.green : C.red
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "32",
                cy: headY,
                r: "15",
                fill: skin
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            v % 3 === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M32 17c9 0 15 6 15 14 0 2-1 2-2 1-3-4-7-6-13-6s-10 2-13 6c-1 1-2 1-2-1 0-8 6-14 15-14z",
                fill: hair
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 189,
                columnNumber: 23
            }, this),
            v % 3 === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M17 32c-1-10 6-17 15-17s16 7 15 17c0 4-1 8-3 10 1-8-2-14-12-14s-13 6-12 14c-2-2-3-6-3-10z",
                        fill: hair
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 192,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "49",
                        cy: "26",
                        r: "6",
                        fill: hair
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 193,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 191,
                columnNumber: 9
            }, this),
            v % 3 === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M32 16c10 0 16 7 16 15 0 3-1 3-2 1-2-5-6-7-14-7s-12 2-14 7c-1 2-2 2-2-1 0-8 6-15 16-15z",
                        fill: hair
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 198,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M14 24h36v4H14z",
                        fill: C.green
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/characters.jsx",
                        lineNumber: 199,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 197,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "27",
                cy: headY + 1,
                r: "2",
                fill: C.ink
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "37",
                cy: headY + 1,
                r: "2",
                fill: C.ink
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 203,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: `M29 ${headY + 7}q3 3 6 0`,
                stroke: C.ink,
                strokeWidth: "1.8",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 204,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/characters.jsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
function avatarVariant(seed = '') {
    let h = 0;
    for(let i = 0; i < String(seed).length; i++)h = (h * 31 + String(seed).charCodeAt(i)) % 9973;
    return h % 6;
}
function Spark({ size = 18, color = C.green, className = '', style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        width: size,
        height: size,
        className: className,
        style: style,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 1.5c1.3 5.4 3.1 7.2 8.5 8.5-5.4 1.3-7.2 3.1-8.5 8.5-1.3-5.4-3.1-7.2-8.5-8.5C8.9 8.7 10.7 6.9 12 1.5z",
            fill: color
        }, void 0, false, {
            fileName: "[project]/frontend/components/characters.jsx",
            lineNumber: 221,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/components/characters.jsx",
        lineNumber: 220,
        columnNumber: 5
    }, this);
}
function CrownTiny({ size = 22, className = '', style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 32 24",
        width: size,
        height: size,
        className: className,
        style: style,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3 20h26l-2-12-6 5-5-8-5 8-6-5z",
                fill: C.amber
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "16",
                cy: "4",
                r: "2.4",
                fill: C.amberDeep
            }, void 0, false, {
                fileName: "[project]/frontend/components/characters.jsx",
                lineNumber: 230,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/characters.jsx",
        lineNumber: 228,
        columnNumber: 5
    }, this);
}
;
}),"[project]/frontend/components/light.jsx [app-ssr] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "Avatar",
    ()=>Avatar,
    "Divider",
    ()=>Divider,
    "HomeIcon",
    ()=>HomeIcon,
    "LightHead",
    ()=>LightHead,
    "SectionHead",
    ()=>SectionHead,
    "SwordsIconSmall",
    ()=>SwordsIconSmall,
    "TabBar",
    ()=>TabBar,
    "TrophyIcon",
    ()=>TrophyIcon,
    "UsersIcon",
    ()=>UsersIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// components/light.jsx — shared chrome for the light, minimal red/green screens
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$characters$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/characters.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/avatars.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
function HomeIcon(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.9",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5H9v5H5.5A1.5 1.5 0 0 1 4 19z"
        }, void 0, false, {
            fileName: "[project]/frontend/components/light.jsx",
            lineNumber: 14,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
function SwordsIconSmall(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.9",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M14.5 3.5 21 3l-.5 6.5-8.7 8.7"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9.5 3.5 3 3l.5 6.5 8.7 8.7"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 21l4-4M20 21l-4-4"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
function UsersIcon(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.9",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "9",
                cy: "8",
                r: "3.2"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3 20c0-3.2 2.7-5.2 6-5.2S15 16.8 15 20"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16 5.4a3.2 3.2 0 0 1 0 6.1M17.5 14.9c2.1.6 3.5 2.3 3.5 5.1"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
function TrophyIcon(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.9",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 4h8v5a4 4 0 0 1-8 0z"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 5.5H5.5A2.5 2.5 0 0 0 8 9M16 5.5h2.5A2.5 2.5 0 0 1 16 9"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 13v3.5M8.5 20h7M10 20l.5-3.5h3l.5 3.5"
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
function LightHead({ chip = 'یلدا ۱۴۰۵' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "lm-head",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lm-brand",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "lm-mark",
                        children: "ش"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/light.jsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "lm-brand-name",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "شاهنامه‌باز"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/light.jsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "بازی. یادگیری. رشد"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/light.jsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/components/light.jsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "lm-chip",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/frontend/components/light.jsx",
                        lineNumber: 62,
                        columnNumber: 33
                    }, this),
                    chip
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 62,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
const TABS = [
    {
        href: '/',
        label: 'خانه',
        Icon: HomeIcon,
        key: 'home'
    },
    {
        href: '/duel',
        label: 'نبرد',
        Icon: SwordsIconSmall,
        key: 'duel'
    },
    {
        href: '/family',
        label: 'خانواده',
        Icon: UsersIcon,
        key: 'family'
    },
    {
        href: '/leaderboard',
        label: 'تالار',
        Icon: TrophyIcon,
        key: 'board'
    },
    {
        href: '/profile',
        label: 'پروفایل',
        key: 'profile',
        avatar: true
    }
];
function Avatar({ avatar, size = 40, className = '', style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `av ${className}`,
        style: {
            width: size,
            height: size,
            background: avatar?.bg || '#F6F3EC',
            '--av-ring': avatar?.ring || 'var(--line-strong)',
            ...style
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: avatar?.face || avatar?.src || '/art/hero-boy.webp',
            alt: "",
            width: size,
            height: size
        }, void 0, false, {
            fileName: "[project]/frontend/components/light.jsx",
            lineNumber: 82,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
function TabBar({ active = 'home' }) {
    const [me, setMe] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pill, setPill] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        w: 0,
        on: false
    });
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const avatar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveAvatar"])(me?.avatar, me?.playerId);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setMe((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])());
    }, []);
    // slide the active pill under the current tab (measured, so it also survives resize / RTL)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const measure = ()=>{
            const wrap = wrapRef.current;
            if (!wrap) return;
            const el = wrap.querySelector(`[data-tab="${active}"]`);
            if (!el) return;
            const a = el.getBoundingClientRect();
            const b = wrap.getBoundingClientRect();
            setPill({
                x: a.left - b.left,
                w: a.width,
                on: true
            });
        };
        measure();
        const t = setTimeout(measure, 260) // after fonts/paint settle
        ;
        window.addEventListener('resize', measure);
        return ()=>{
            clearTimeout(t);
            window.removeEventListener('resize', measure);
        };
    }, [
        active,
        avatar.id
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "lp-tabs",
        "aria-label": "ناوبری اصلی",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lp-tabs-inner lp-tabs-inner--5",
            ref: wrapRef,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "lp-tabs-pill",
                    style: {
                        transform: `translateX(${pill.x}px)`,
                        width: pill.w ? `${pill.w}px` : 0,
                        opacity: pill.on ? 1 : 0
                    }
                }, void 0, false, {
                    fileName: "[project]/frontend/components/light.jsx",
                    lineNumber: 115,
                    columnNumber: 9
                }, this),
                TABS.map(({ href, label, Icon, key, avatar: isAvatar })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: href,
                        "data-tab": key,
                        className: `lp-tab ${active === key ? 'lp-tab--active' : ''}`,
                        children: [
                            isAvatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Avatar, {
                                avatar: avatar,
                                size: 22,
                                className: "av--nav"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/light.jsx",
                                lineNumber: 130,
                                columnNumber: 25
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {}, void 0, false, {
                                fileName: "[project]/frontend/components/light.jsx",
                                lineNumber: 130,
                                columnNumber: 84
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/light.jsx",
                                lineNumber: 131,
                                columnNumber: 13
                            }, this)
                        ]
                    }, key, true, {
                        fileName: "[project]/frontend/components/light.jsx",
                        lineNumber: 124,
                        columnNumber: 11
                    }, this))
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/components/light.jsx",
            lineNumber: 114,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 113,
        columnNumber: 5
    }, this);
}
function Divider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lp-divider",
        children: children
    }, void 0, false, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 141,
        columnNumber: 10
    }, this);
}
function SectionHead({ title, action, actionHref }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lp-section-head",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: title
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            action ? actionHref ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: actionHref,
                children: action
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 148,
                columnNumber: 31
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: action
            }, void 0, false, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 148,
                columnNumber: 73
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/light.jsx",
        lineNumber: 146,
        columnNumber: 5
    }, this);
}
;
}),"[project]/frontend/lib/api.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "adminCreateQuestion",
    ()=>adminCreateQuestion,
    "adminDeleteQuestion",
    ()=>adminDeleteQuestion,
    "adminGetQuestions",
    ()=>adminGetQuestions,
    "adminGetStats",
    ()=>adminGetStats,
    "adminUpdateQuestion",
    ()=>adminUpdateQuestion,
    "getLeaderboard",
    ()=>getLeaderboard,
    "getMeta",
    ()=>getMeta,
    "getRoomInfo",
    ()=>getRoomInfo,
    "isOffline",
    ()=>isOffline,
    "saveNickname",
    ()=>saveNickname,
    "submitLead",
    ()=>submitLead
]);
// lib/api.js — thin REST client (all realtime actions go through Socket.IO)
//
// By default every call goes to the same origin and Next.js rewrites /api/* to
// the backend (see next.config.mjs). Set NEXT_PUBLIC_API_URL only when the
// backend is served from a different, publicly reachable origin.
//
// Design-preview mode: when the backend is unreachable (or NEXT_PUBLIC_DEMO=1)
// every read falls back to lib/demo.js so the whole UI can be reviewed offline.
// `isOffline()` tells the screens to show the "حالت نمایش" banner.
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/demo.js [app-ssr] (ecmascript)");
'use client';
;
;
const API_BASE = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '');
const apiUrl = (path)=>`${API_BASE}${path}`;
let offline = false;
const isOffline = ()=>offline || __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO"];
function markOnline() {
    offline = false;
}
function markOffline() {
    offline = true;
}
async function request(path, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers || {}
    };
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
    if (id.playerId) headers['x-player-id'] = id.playerId;
    let res;
    try {
        res = await fetch(apiUrl(path), {
            ...options,
            headers
        });
    } catch (e) {
        markOffline();
        throw e;
    }
    markOnline();
    const data = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(data.error || 'خطای غیرمنتظره در ارتباط با سرور');
    return data;
}
/* ------------------------------------------------------------------ demo helpers */ const withMe = (data)=>{
    if (data?.me) return data;
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
    return {
        ...data,
        me: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoMe"])(id.playerId, id.nickname || 'پهلوانِ تازه')
    };
};
const demoQuestionBank = ()=>({
        ok: true,
        questions: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO_QUESTIONS"].map((q, i)=>({
                id: 'demo-' + i,
                question: q.question,
                options: q.options,
                correctAnswer: q.correctIndex,
                explanation: q.explanation,
                category: q.category,
                difficulty: q.difficulty,
                active: 1
            }))
    });
function saveNickname(playerId, nickname) {
    return fetch(apiUrl('/api/session'), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            playerId,
            nickname
        })
    }).then((r)=>r.json()).catch(()=>({}));
}
async function getLeaderboard(page = 1, size = 20) {
    try {
        const data = await request(`/api/leaderboard?page=${page}&size=${size}`);
        if (Array.isArray(data?.entries) && data.entries.length > 0) return data;
        return withMe((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoLeaderboard"])(page, size)) // empty server → show the demo table
        ;
    } catch  {
        return withMe((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoLeaderboard"])(page, size)) // no backend at all
        ;
    }
}
async function getRoomInfo(code) {
    try {
        return await request(`/api/room/${encodeURIComponent(code)}`);
    } catch  {
        return {
            ok: true,
            exists: true,
            open: true,
            participants: 3,
            demo: true
        };
    }
}
async function getMeta() {
    try {
        return await request('/api/meta');
    } catch  {
        return {
            ok: true,
            demo: true,
            players: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoLeaderboard"])(1, 1).total
        };
    }
}
async function submitLead(payload) {
    try {
        return await request('/api/leads', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
    } catch  {
        return {
            ok: true,
            demo: true
        };
    }
}
async function adminGetQuestions(token) {
    try {
        return await request('/api/admin/questions', {
            headers: {
                'x-admin-token': token
            }
        });
    } catch  {
        return demoQuestionBank();
    }
}
async function adminGetStats(token) {
    try {
        return await request('/api/admin/stats', {
            headers: {
                'x-admin-token': token
            }
        });
    } catch  {
        return {
            ok: true,
            demo: true,
            players: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoLeaderboard"])(1, 1).total,
            matches: 34,
            questions: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO_QUESTIONS"].length,
            activeQuestions: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO_QUESTIONS"].length
        };
    }
}
async function adminUpdateQuestion(token, id, patch) {
    try {
        return await request(`/api/admin/questions/${id}`, {
            method: 'PUT',
            headers: {
                'x-admin-token': token
            },
            body: JSON.stringify(patch)
        });
    } catch  {
        return {
            ok: true,
            demo: true
        };
    }
}
async function adminCreateQuestion(token, q) {
    try {
        return await request('/api/admin/questions', {
            method: 'POST',
            headers: {
                'x-admin-token': token
            },
            body: JSON.stringify(q)
        });
    } catch  {
        return {
            ok: true,
            demo: true
        };
    }
}
async function adminDeleteQuestion(token, id) {
    try {
        return await request(`/api/admin/questions/${id}`, {
            method: 'DELETE',
            headers: {
                'x-admin-token': token
            }
        });
    } catch  {
        return {
            ok: true,
            demo: true
        };
    }
}
}),"[project]/frontend/lib/avatars.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_AVATAR",
    ()=>DEFAULT_AVATAR,
    "PRESET_AVATARS",
    ()=>PRESET_AVATARS,
    "avatarById",
    ()=>avatarById,
    "avatarForPlayer",
    ()=>avatarForPlayer,
    "resolveAvatar",
    ()=>resolveAvatar
]);
'use client';
const PRESET_AVATARS = [
    {
        id: 'thinker',
        face: '/art/av-thinker.webp',
        name: 'پهلوانِ پرسش',
        motto: 'هفت‌خوان دانش؟',
        src: '/art/hero-boy.webp',
        bg: '#FBE9EA',
        ring: '#C4303F',
        ink: '#8E2230'
    },
    {
        id: 'friend',
        face: '/art/av-friend.webp',
        name: 'کتاب‌خوانِ کوچک',
        motto: 'هر ورق، یک میدان',
        src: '/art/hero-girl-question.webp',
        bg: '#E4F1E9',
        ring: '#1E7A4F',
        ink: '#155C3B'
    },
    {
        id: 'champion',
        face: '/art/av-champion.webp',
        name: 'خانوادهٔ یلدا',
        motto: 'با هم می‌بریم',
        src: '/art/hero-girl-trophy.webp',
        bg: '#FBF1DF',
        ring: '#E9A93C',
        ink: '#8A5B14'
    },
    {
        id: 'scholar',
        face: '/art/av-scholar.webp',
        name: 'بانوی دانش',
        motto: 'دانش، تاجِ سر است',
        src: '/art/hero-boy-book.webp',
        bg: '#EAF0FB',
        ring: '#3B5B9A',
        ink: '#2A4374'
    },
    {
        id: 'gamer',
        face: '/art/av-gamer.webp',
        name: 'شاهِ پیروز',
        motto: 'تاج از آنِ ماست',
        src: '/art/hero-girl-gamer.webp',
        bg: '#F2E9FB',
        ring: '#6E4AA8',
        ink: '#4E3280'
    },
    {
        id: 'yalda',
        face: '/art/av-yalda.webp',
        name: 'آهنگرِ پهلوان',
        motto: 'با دست‌های خودم می‌سازم',
        src: '/art/hero-boy-lantern.webp',
        bg: '#FDEDE6',
        ring: '#C4303F',
        ink: '#8E2230'
    }
];
const DEFAULT_AVATAR = 'thinker';
const avatarById = (id)=>PRESET_AVATARS.find((a)=>a.id === id) || PRESET_AVATARS[0];
function avatarForPlayer(playerId = '') {
    if (!playerId) return PRESET_AVATARS[0];
    let h = 0;
    for(let i = 0; i < playerId.length; i++)h = (h * 31 + playerId.charCodeAt(i)) % 9973;
    return PRESET_AVATARS[h % PRESET_AVATARS.length];
}
const resolveAvatar = (id, playerId)=>id ? avatarById(id) : avatarForPlayer(playerId);
}),"[project]/frontend/lib/demo.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEMO",
    ()=>DEMO,
    "DEMO_PLAYERS",
    ()=>DEMO_PLAYERS,
    "DEMO_QUESTIONS",
    ()=>DEMO_QUESTIONS,
    "createDemoBattle",
    ()=>createDemoBattle,
    "createDemoRoom",
    ()=>createDemoRoom,
    "demoLeaderboard",
    ()=>demoLeaderboard,
    "demoMe",
    ()=>demoMe
]);
'use client';
const DEMO = process.env.NEXT_PUBLIC_DEMO === '1' || process.env.NEXT_PUBLIC_DEMO === 'true';
/* ------------------------------------------------------------------ players */ const raw = [
    [
        'demo1',
        'سهرابِ نیم‌روز',
        1120,
        9,
        2,
        11
    ],
    [
        'demo2',
        'رستم دستان',
        1108,
        8,
        3,
        11
    ],
    [
        'demo3',
        'گردآفرید',
        1088,
        7,
        3,
        11
    ],
    [
        'demo4',
        'تهمینه',
        1074,
        6,
        2,
        8
    ],
    [
        'demo5',
        'سیاوش',
        1042,
        5,
        3,
        8
    ],
    [
        'demo6',
        'فرنگیس',
        1016,
        5,
        4,
        9
    ],
    [
        'demo7',
        'اسفندیار',
        998,
        4,
        3,
        7
    ],
    [
        'demo8',
        'زالِ سپیدمو',
        972,
        4,
        4,
        8
    ],
    [
        'demo9',
        'رودابه',
        940,
        3,
        3,
        6
    ],
    [
        'demo10',
        'کاووس',
        902,
        3,
        5,
        8
    ],
    [
        'demo11',
        'بهرام',
        864,
        2,
        4,
        6
    ],
    [
        'demo12',
        'منیژه',
        830,
        1,
        5,
        6
    ]
];
const DEMO_PLAYERS = raw.map(([id, nickname, elo, wins, losses, matches])=>({
        id,
        nickname,
        elo,
        wins,
        losses,
        draws: 0,
        matches,
        totalPoints: Math.round(elo * 1.9),
        winRate: Math.round(100 * wins / matches),
        correctAnswers: Math.round(elo / 12)
    }));
function demoLeaderboard(page = 1, size = 20) {
    const start = (page - 1) * size;
    return {
        ok: true,
        entries: DEMO_PLAYERS.slice(start, start + size),
        total: DEMO_PLAYERS.length,
        page,
        pageSize: size,
        me: null,
        demo: true
    };
}
function demoMe(playerId, nickname) {
    if (!playerId) return null;
    const idx = DEMO_PLAYERS.findIndex((p)=>p.id === playerId);
    if (idx >= 0) return {
        ...DEMO_PLAYERS[idx],
        rank: idx + 1,
        id: playerId
    };
    // a fresh device: sit the player right above the middle of the table
    const rank = 6;
    return {
        id: playerId,
        nickname: nickname || 'پهلوانِ تازه',
        elo: DEMO_PLAYERS[rank - 2].elo + 4,
        wins: 3,
        losses: 2,
        draws: 0,
        matches: 5,
        totalPoints: 1040,
        winRate: 60,
        correctAnswers: 38,
        rank
    };
}
/* ------------------------------------------------------------------ questions */ const Q = (category, difficulty, question, options, correctIndex, explanation)=>({
        category,
        difficulty,
        question,
        options,
        correctIndex,
        explanation
    });
const DEMO_QUESTIONS = [
    Q('شاهنامه', 'easy', 'رستم در کدام کوه بزرگ شد؟', [
        'البرز',
        'الوند',
        'دماوند',
        'تفتان'
    ], 0, 'زال را سیمرغ در کوه البرز پرورش داد و رستم نیز همان‌جا بالید.'),
    Q('شاهنامه', 'easy', 'چه کسی رستم را در نبرد با دیو سپید یاری کرد؟', [
        'رخش',
        'سیمرغ',
        'زال',
        'بهرام'
    ], 0, 'رخش، اسب رستم، در همهٔ نبردها همراه او بود.'),
    Q('شاهنامه', 'medium', 'پدر سهراب که بود؟', [
        'رستم',
        'سیاوش',
        'اسفندیار',
        'کاووس'
    ], 0, 'سهراب پسر رستم و تهمینه بود.'),
    Q('شاهنامه', 'medium', 'کی‌کاووس برای نجات از بند دیوان، رستم را به کدام سفر فرستاد؟', [
        'هفت‌خوان',
        'هفت‌گنبد',
        'هفت‌شهر',
        'هفت‌دریا'
    ], 0, 'رستم در راه نجات کاووس، هفت‌خوان را پشت سر گذاشت.'),
    Q('شاهنامه', 'easy', 'نام اسب رستم چه بود؟', [
        'رخش',
        'شبدیز',
        'گل‌رنگ',
        'سپید'
    ], 0, 'رخش، اسب افسانه‌ای رستم، همرنگ گل سرخ و سپید بود.'),
    Q('شاهنامه', 'medium', 'سیاوش از کدام سرزمین بود؟', [
        'ایران',
        'توران',
        'هند',
        'روم'
    ], 0, 'سیاوش شاهزادهٔ ایرانی بود که به توران رفت.'),
    Q('شاهنامه', 'hard', 'در داستان سیاوش، سودابه همسر کدام شاه بود؟', [
        'کاووس',
        'کیخسرو',
        'گشتاسپ',
        'جمشید'
    ], 0, 'سودابه همسر کی‌کاووس و نامادری سیاوش بود.'),
    Q('شاهنامه', 'medium', 'کیخسرو پسر که بود؟', [
        'سیاوش',
        'رستم',
        'تهمینه',
        'افراسیاب'
    ], 0, 'کیخسرو فرزند سیاوش و فرنگیس بود.'),
    Q('شاهنامه', 'hard', 'کدام پهلوان برای یافتن کیخسرو به توران رفت؟', [
        'گیو',
        'گودرز',
        'بیژن',
        'طوس'
    ], 0, 'گیو، پهلوان ایرانی، در جست‌وجوی کیخسرو به توران رفت.'),
    Q('شاهنامه', 'easy', 'شاهنامه اثر کیست؟', [
        'فردوسی',
        'نظامی',
        'سعدی',
        'حافظ'
    ], 0, 'حکیم ابوالقاسم فردوسی، شاعر توس، سرایندهٔ شاهنامه است.'),
    Q('شاهنامه', 'medium', 'اسفندیار با چه شرطی حاضر به نبرد شد؟', [
        'پذیرش پادشاهی',
        'دریافت گنج',
        'آزادی برادران',
        'ازدواج با خواهر شاه'
    ], 0, 'اسفندیار می‌خواست پادشاهی به او سپرده شود.'),
    Q('شاهنامه', 'hard', 'زال چه ویژگی ظاهری داشت؟', [
        'موی سپید',
        'چشمان سبز',
        'قد بلند',
        'زخم صورت'
    ], 0, 'زال با موی سپید به دنیا آمد و از همین رو «زال زر» خوانده شد.')
];
const shuffle = (arr)=>{
    const a = arr.slice();
    for(let i = a.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [
            a[j],
            a[i]
        ];
    }
    return a;
};
/** shuffle options so the right answer isn't always first */ function prepare(q) {
    const correct = q.options[q.correctIndex];
    const options = shuffle(q.options);
    return {
        ...q,
        id: q.question.slice(0, 12),
        options,
        correctIndex: options.indexOf(correct)
    };
}
/* ------------------------------------------------------------------ battle engine */ const QUESTION_MS = 15000;
const REVEAL_MS = 1700;
function createDemoBattle({ me, opponent, questionCount = 8, onState, onFinish }) {
    const questions = shuffle(DEMO_QUESTIONS).slice(0, questionCount).map(prepare);
    const startAt = Date.now();
    const state = {
        kind: 'duel',
        matchId: 'demo-' + startAt,
        phase: 'intro',
        index: 0,
        totalQuestions: questions.length,
        phaseEndsAt: startAt + 1700,
        question: null,
        myOption: null,
        myPoints: 0,
        opponentPoints: 0,
        me: {
            playerId: me.id,
            nickname: me.nickname,
            score: 0,
            correct: 0,
            answered: 0,
            connected: true,
            abandoned: false
        },
        opponent: {
            playerId: opponent.id,
            nickname: opponent.nickname,
            score: 0,
            correct: 0,
            answered: 0,
            connected: true,
            abandoned: false
        }
    };
    let timers = [];
    let stopped = false;
    const later = (fn, ms)=>{
        const t = setTimeout(fn, ms);
        timers.push(t);
        return t;
    };
    const emit = ()=>{
        if (!stopped) onState({
            ...state
        });
    };
    const finish = ()=>{
        state.phase = 'finished';
        stopped = true;
        timers.forEach(clearTimeout);
        const mine = state.me.score;
        const theirs = state.opponent.score;
        const myResult = mine > theirs ? 'win' : mine < theirs ? 'loss' : 'draw';
        onFinish({
            matchId: state.matchId,
            myResult,
            durationMs: Date.now() - startAt,
            me: {
                playerId: me.id,
                nickname: me.nickname,
                score: mine,
                correct: state.me.correct,
                wrong: state.me.answered - state.me.correct,
                unanswered: questions.length - state.me.answered,
                elo: me.elo || 1000,
                eloDelta: myResult === 'win' ? 12 : myResult === 'loss' ? -9 : 0,
                result: myResult
            },
            opponent: {
                playerId: opponent.id,
                nickname: opponent.nickname,
                score: theirs,
                correct: state.opponent.correct
            },
            newLeaderboardRank: Math.max(1, (me.rank || 7) - (myResult === 'win' ? 1 : 0)),
            demo: true
        });
    };
    const reveal = ()=>{
        if (stopped) return;
        applyBot();
        state.phase = 'reveal';
        state.phaseEndsAt = Date.now() + REVEAL_MS;
        emit();
        later(()=>{
            state.index += 1;
            if (state.index >= questions.length) return finish();
            nextQuestion();
        }, REVEAL_MS);
    };
    // the rival's answer is decided up-front so it counts even when you answer fast
    let botApplied = true;
    let botPlan = {
        correct: false,
        delay: 0
    };
    const applyBot = ()=>{
        if (botApplied) return;
        botApplied = true;
        if (!botPlan.correct) {
            state.opponent.answered += 1;
            emit();
            return;
        }
        const speedBonus = Math.round(Math.max(0, 1 - botPlan.delay / QUESTION_MS) * 30);
        state.opponentPoints = 100 + speedBonus;
        state.opponent.score += state.opponentPoints;
        state.opponent.correct += 1;
        state.opponent.answered += 1;
        emit();
    };
    const askOpponent = ()=>{
        const q = questions[state.index];
        const accuracy = q.difficulty === 'hard' ? 0.5 : q.difficulty === 'medium' ? 0.62 : 0.74;
        const delay = 3000 + Math.random() * Math.max(2000, state.phaseEndsAt - Date.now() - 3500);
        botPlan = {
            correct: Math.random() < accuracy,
            delay
        };
        botApplied = false;
        later(applyBot, delay);
    };
    function nextQuestion() {
        if (stopped) return;
        const q = questions[state.index];
        state.question = q;
        state.phase = 'question';
        state.myOption = null;
        state.myPoints = 0;
        state.opponentPoints = 0;
        state.phaseEndsAt = Date.now() + QUESTION_MS;
        emit();
        askOpponent();
        later(()=>{
            if (state.phase === 'question') {
                state.myOption = state.myOption ?? null;
                reveal();
            }
        }, QUESTION_MS + 60);
    }
    const engine = {
        start () {
            emit();
            later(()=>nextQuestion(), 1700);
        },
        answer (option) {
            if (state.phase !== 'question' || state.myOption !== null) return false;
            const q = questions[state.index];
            state.myOption = option;
            state.me.answered += 1;
            if (option === q.correctIndex) {
                const left = Math.max(0, state.phaseEndsAt - Date.now());
                const speedBonus = Math.round(left / QUESTION_MS * 30);
                state.myPoints = 100 + speedBonus;
                state.me.score += state.myPoints;
                state.me.correct += 1;
            }
            emit();
            // short beat, then reveal (the user shouldn't wait the full timer)
            later(()=>{
                if (state.phase === 'question') reveal();
            }, 600);
            return true;
        },
        stop () {
            stopped = true;
            timers.forEach(clearTimeout);
            timers = [];
        }
    };
    return engine;
}
function createDemoRoom({ me, members, questionCount = 8, onState, onFinish }) {
    const bots = members.map((m, i)=>({
            id: m.id || `fam${i}`,
            nickname: m.nickname,
            score: 0,
            correct: 0,
            answered: 0,
            accuracy: m.accuracy || 0.6
        }));
    const questions = shuffle(DEMO_QUESTIONS).slice(0, questionCount).map(prepare);
    const state = {
        code: 'DEMO24',
        phase: 'lobby',
        index: 0,
        totalQuestions: questions.length,
        phaseEndsAt: 0,
        question: null,
        myOption: null,
        myPoints: 0,
        me: {
            playerId: me.id,
            nickname: me.nickname,
            score: 0,
            correct: 0,
            answered: 0,
            connected: true
        },
        participants: [
            {
                playerId: me.id,
                nickname: me.nickname,
                score: 0,
                connected: true,
                isHost: true,
                me: true
            },
            ...bots.map((b)=>({
                    playerId: b.id,
                    nickname: b.nickname,
                    score: 0,
                    connected: true
                }))
        ]
    };
    let timers = [];
    let stopped = false;
    const later = (fn, ms)=>{
        const t = setTimeout(fn, ms);
        timers.push(t);
        return t;
    };
    const emit = ()=>{
        if (!stopped) onState({
            ...state,
            participants: state.participants.map((p)=>({
                    ...p
                }))
        });
    };
    const syncParticipants = ()=>{
        state.participants = [
            {
                playerId: me.id,
                nickname: me.nickname,
                score: state.me.score,
                connected: true,
                isHost: true,
                me: true
            },
            ...bots.map((b)=>({
                    playerId: b.id,
                    nickname: b.nickname,
                    score: b.score,
                    connected: true
                }))
        ];
    };
    const finish = ()=>{
        stopped = true;
        timers.forEach(clearTimeout);
        syncParticipants();
        const ranking = state.participants.map((p)=>({
                ...p,
                correct: p.me ? state.me.correct : bots.find((b)=>b.id === p.playerId)?.correct || 0
            })).sort((a, b)=>b.score - a.score).map((p, i)=>({
                ...p,
                rank: i + 1
            }));
        state.phase = 'finished';
        emit();
        onFinish({
            code: state.code,
            ranking
        });
    };
    const reveal = ()=>{
        if (stopped) return;
        settleBots();
        state.phase = 'reveal';
        state.phaseEndsAt = Date.now() + REVEAL_MS;
        emit();
        later(()=>{
            state.index += 1;
            if (state.index >= questions.length) return finish();
            ask();
        }, REVEAL_MS);
    };
    let pending = [];
    const settleBots = ()=>{
        if (!pending.length) return;
        const list = pending;
        pending = [];
        list.forEach(({ bot, correct, delay })=>{
            if (!correct) {
                bot.answered += 1;
                return;
            }
            const bonus = Math.round(Math.max(0, 1 - delay / QUESTION_MS) * 30);
            bot.score += 100 + bonus;
            bot.correct += 1;
            bot.answered += 1;
        });
        syncParticipants();
        emit();
    };
    function ask() {
        if (stopped) return;
        const q = questions[state.index];
        state.question = q;
        state.phase = 'question';
        state.myOption = null;
        state.myPoints = 0;
        state.phaseEndsAt = Date.now() + QUESTION_MS;
        emit();
        pending = bots.map((b)=>({
                bot: b,
                correct: Math.random() <= b.accuracy,
                delay: 3000 + Math.random() * Math.max(2000, QUESTION_MS - 4000)
            }));
        pending.forEach((p, i)=>later(()=>{
                if (stopped) return;
                // settle everyone whose time has come, keep the rest for the reveal
                const due = pending.filter((x)=>x.delay <= p.delay);
                pending = pending.filter((x)=>x.delay > p.delay);
                const list = due;
                due.forEach(({ bot, correct, delay })=>{
                    if (!correct) {
                        bot.answered += 1;
                        return;
                    }
                    const bonus = Math.round(Math.max(0, 1 - delay / QUESTION_MS) * 30);
                    bot.score += 100 + bonus;
                    bot.correct += 1;
                    bot.answered += 1;
                });
                if (list.length) {
                    syncParticipants();
                    emit();
                }
            }, p.delay));
        later(()=>{
            if (state.phase === 'question') reveal();
        }, QUESTION_MS + 60);
    }
    return {
        start () {
            state.phase = 'question';
            state.index = 0;
            ask();
        },
        answer (option) {
            if (state.phase !== 'question' || state.myOption !== null) return false;
            const q = questions[state.index];
            state.myOption = option;
            state.me.answered += 1;
            if (option === q.correctIndex) {
                const left = Math.max(0, state.phaseEndsAt - Date.now());
                state.myPoints = 100 + Math.round(left / QUESTION_MS * 30);
                state.me.score += state.myPoints;
                state.me.correct += 1;
            }
            syncParticipants();
            emit();
            later(()=>{
                if (state.phase === 'question') reveal();
            }, 600);
            return true;
        },
        stop () {
            stopped = true;
            timers.forEach(clearTimeout);
            timers = [];
        }
    };
}
}),"[project]/frontend/lib/identity.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "clearIdentity",
    ()=>clearIdentity,
    "fullName",
    ()=>fullName,
    "getIdentity",
    ()=>getIdentity,
    "isSignedIn",
    ()=>isSignedIn,
    "maskPhone",
    ()=>maskPhone,
    "saveNickname",
    ()=>saveNickname,
    "saveProfile",
    ()=>saveProfile,
    "signOut",
    ()=>signOut
]);
// lib/identity.js — persistent lightweight identity + onboarding profile
//
// Everything the player owns (device id, phone, name, avatar) lives in
// localStorage. The id is what the server uses as a key, so signing out must
// never throw it away — otherwise the Elo history of the device is lost.
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/api.js [app-ssr] (ecmascript)");
'use client';
;
const KEY = 'shahnameh-baz.identity.v1';
const EMPTY = {
    playerId: '',
    nickname: '',
    firstName: '',
    lastName: '',
    phone: '',
    avatar: '',
    joinedAt: 0
};
function makeId() {
    const hex = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '') : Math.random().toString(36).slice(2) + Date.now().toString(36);
    return ('p' + hex).slice(0, 32);
}
function write(id) {
    try {
        window.localStorage.setItem(KEY, JSON.stringify(id));
    } catch  {}
    return id;
}
function getIdentity() {
    if ("TURBOPACK compile-time truthy", 1) return {
        ...EMPTY
    };
    //TURBOPACK unreachable
    ;
    let id;
}
function saveProfile(patch = {}) {
    const next = {
        ...getIdentity(),
        ...patch
    };
    if (patch.firstName || patch.nickname) {
        next.nickname = String(patch.nickname || patch.firstName || next.nickname || '').trim().slice(0, 24);
    }
    if (!next.joinedAt) next.joinedAt = Date.now();
    write(next);
    if (next.nickname) (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveNickname"])(next.playerId, next.nickname).catch(()=>{});
    return next;
}
function saveNickname(nickname) {
    return saveProfile({
        nickname
    });
}
const fullName = (id)=>[
        id?.firstName,
        id?.lastName
    ].filter(Boolean).join(' ').trim();
function isSignedIn(id = getIdentity()) {
    return Boolean(id.phone && id.firstName);
}
function signOut() {
    const id = getIdentity();
    write({
        ...id,
        firstName: '',
        lastName: '',
        phone: '',
        nickname: '',
        avatar: '',
        signedOutAt: Date.now()
    });
}
function clearIdentity() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
}
const maskPhone = (phone)=>{
    const p = String(phone || '');
    return p.length >= 11 ? `${p.slice(0, 4)}•••${p.slice(-3)}` : p;
};
})];})()

//# sourceMappingURL=frontend_1t3u95x-bb38n._.js.map