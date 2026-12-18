module.exports=[(()=>{"use strict";return["[project]/frontend/app/family/page.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FamilyPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// app/family/page.jsx — رقابت خانوادگی: create a room or join with a 6-char code
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/socket.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/ui.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/art.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/api.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/fa.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
function FamilyPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TopBar"], {}, void 0, false, {
                    fileName: "[project]/frontend/app/family/page.jsx",
                    lineNumber: 15,
                    columnNumber: 48
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "subtitle center-text mt-20",
                    children: "در حال بارگذاری…"
                }, void 0, false, {
                    fileName: "[project]/frontend/app/family/page.jsx",
                    lineNumber: 15,
                    columnNumber: 58
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/family/page.jsx",
            lineNumber: 15,
            columnNumber: 25
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FamilyPageInner, {}, void 0, false, {
            fileName: "[project]/frontend/app/family/page.jsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/app/family/page.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
function FamilyPageInner() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const { emit, connected, resume, replaced } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSession"])();
    const [nickname, setNickname] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [code, setCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [info, setInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null) // room preview from ?code=
    ;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
        if (id.nickname) setNickname(id.nickname);
    }, []);
    // invite link support: /family?code=XXXXXX -> preview the room
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeFaCode"])(params.get('code') || '');
        if (!c) return;
        setCode(c);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getRoomInfo"])(c).then((r)=>{
            if (r.ok) setInfo(r);
        }).catch(()=>{});
    }, [
        params
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // if already in a room (refresh), jump straight into it
        if (resume.roomCode) router.replace(`/family/${resume.roomCode}`);
    }, [
        resume.roomCode
    ]);
    const createRoom = ()=>{
        setBusy(true);
        setError('');
        emit('room:create', null, (ack)=>{
            setBusy(false);
            if (ack?.ok) router.push(`/family/${ack.code}`);
            else setError(ack?.message || 'ساخت اتاق ممکن نشد.');
        });
    };
    const joinRoom = (raw)=>{
        const c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeFaCode"])(raw ?? code);
        if (c.length !== 6) {
            setError('کد اتاق ۶ نویسه است؛ آن را کامل وارد کن.');
            return;
        }
        setBusy(true);
        setError('');
        emit('room:join', {
            code: c
        }, (ack)=>{
            setBusy(false);
            if (ack?.ok) router.push(`/family/${c}`);
            else setError(ack?.message || 'پیوستن ممکن نشد.');
        });
    };
    if (replaced) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TopBar"], {}, void 0, false, {
                    fileName: "[project]/frontend/app/family/page.jsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card ornate center-text mt-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "h-display h-gold",
                            style: {
                                fontSize: 20
                            },
                            children: "از دستگاه یا تب دیگری وارد شده‌ای"
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/family/page.jsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "subtitle",
                            children: "هر قهرمان فقط در یک میدان می‌تواند باشد."
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/family/page.jsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/family/page.jsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/family/page.jsx",
            lineNumber: 71,
            columnNumber: 7
        }, this);
    }
    if (!nickname) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TopBar"], {}, void 0, false, {
                    fileName: "[project]/frontend/app/family/page.jsx",
                    lineNumber: 84,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NicknameGuard"], {
                    title: "رقابت خانوادگی یلدا",
                    description: "اول لقب قهرمانی‌ات را انتخاب کن تا در اتاق خانواده دیده شوی.",
                    onDone: (v)=>setNickname(v),
                    confirmLabel: "ادامه"
                }, void 0, false, {
                    fileName: "[project]/frontend/app/family/page.jsx",
                    lineNumber: 85,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/family/page.jsx",
            lineNumber: 83,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TopBar"], {}, void 0, false, {
                fileName: "[project]/frontend/app/family/page.jsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row center",
                style: {
                    gap: 6,
                    marginTop: 4
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lantern"], {
                        size: 30
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "h-display h-gold",
                        style: {
                            fontSize: 24
                        },
                        children: "رقابت خانوادگی"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lantern"], {
                        size: 30
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/page.jsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "subtitle",
                children: "زیر چراغ یلدا، خانواده را به نبردِ دانایی دعوت کن. یک اتاق بساز یا با کد دعوت وارد شو."
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/page.jsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            info && info.exists && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ornate mt-16 fade-up",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "field-label center-text",
                        children: "دعوت‌نامه فعال"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "center-text",
                        style: {
                            fontSize: 26,
                            fontWeight: 900,
                            letterSpacing: '0.25em',
                            direction: 'ltr',
                            color: 'var(--gold)'
                        },
                        children: info.exists ? code : ''
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 109,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "hint center-text",
                        children: info.open ? `${info.participants} نفر تا الان در اتاق هستند؛ هنوز بازی شروع نشده.` : 'بازی این اتاق آغاز شده و امکان ورود نیست.'
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 110,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-gold btn-block mt-12",
                        onClick: ()=>joinRoom(code),
                        disabled: busy || !info.open,
                        children: "پیوستن به اتاق خانواده"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 113,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/page.jsx",
                lineNumber: 107,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ornate mt-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "section-title",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SwordsIcon"], {
                                size: 26
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/page.jsx",
                                lineNumber: 120,
                                columnNumber: 40
                            }, this),
                            " ساخت اتاق تازه"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "hint",
                        children: "یک کد دعوت ۶ حرفی ساخته می‌شود؛ لینک و کد را برای خانواده بفرست. تا ۱۰ نفر می‌توانند بازی کنند."
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-gold btn-block mt-12",
                        onClick: createRoom,
                        disabled: busy || !connected,
                        children: connected ? 'ساخت اتاق خانوادگی' : 'در حال اتصال…'
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/page.jsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ornate mt-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "section-title",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DivanBook"], {
                                size: 26
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/page.jsx",
                                lineNumber: 128,
                                columnNumber: 40
                            }, this),
                            " پیوستن با کد دعوت"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: "input center",
                        placeholder: "کد ۶ نویسه‌ای اتاق",
                        dir: "ltr",
                        maxLength: 6,
                        value: code,
                        onChange: (e)=>setCode((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeFaCode"])(e.target.value).slice(0, 6)),
                        onKeyDown: (e)=>e.key === 'Enter' && joinRoom()
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-red btn-block mt-12",
                        onClick: ()=>joinRoom(),
                        disabled: busy || !connected,
                        children: "پیوستن به اتاق"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/page.jsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/page.jsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "error-text",
                children: error
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/page.jsx",
                lineNumber: 143,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                className: "small muted row center mt-16",
                children: "بازگشت به خانه"
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/page.jsx",
                lineNumber: 144,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/family/page.jsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/components/ui.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BackHomeLink",
    ()=>BackHomeLink,
    "Confetti",
    ()=>Confetti,
    "CountdownRing",
    ()=>CountdownRing,
    "ErrorNote",
    ()=>ErrorNote,
    "NicknameGuard",
    ()=>NicknameGuard,
    "OrnamentDivider",
    ()=>OrnamentDivider,
    "TopBar",
    ()=>TopBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// components/ui.jsx — shared UI pieces: header, countdown ring, confetti, live board
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/fa.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/art.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function TopBar({ wide = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "topbar",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "/",
                className: "row",
                style: {
                    gap: 10
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YaldaLogo"], {
                        size: 40
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col",
                        style: {
                            gap: 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                style: {
                                    fontSize: 15.5,
                                    fontWeight: 900,
                                    color: 'var(--gold-soft)'
                                },
                                children: "شاهنامه‌باز"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/ui.jsx",
                                lineNumber: 14,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "small muted",
                                style: {
                                    fontSize: 10.5
                                },
                                children: "نبرد قهرمانان"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/ui.jsx",
                                lineNumber: 15,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "brand-chip",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "luko",
                        children: "لوکو"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            opacity: 0.75
                        },
                        children: "بازی. یادگیری. رشد"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
function CountdownRing({ phaseEndsAt, offsetRef, totalMs = 15000, size = 58 }) {
    const [remaining, setRemaining] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!phaseEndsAt) {
            setRemaining(0);
            return;
        }
        let raf;
        const tick = ()=>{
            const off = offsetRef?.current || 0;
            const rem = Math.max(0, phaseEndsAt - (Date.now() + off));
            setRemaining(rem);
            raf = requestAnimationFrame(tick);
        };
        tick();
        return ()=>cancelAnimationFrame(raf);
    }, [
        phaseEndsAt
    ]);
    const seconds = Math.ceil(remaining / 1000);
    const ratio = totalMs > 0 ? remaining / totalMs : 0;
    const R = 24;
    const CIRC = 2 * Math.PI * R;
    const urgent = seconds <= 5;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `timer-wrap ${urgent ? 'urgent' : ''}`,
        style: {
            width: size,
            height: size
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: size,
                height: size,
                viewBox: "0 0 58 58",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "29",
                        cy: "29",
                        r: R,
                        fill: "rgba(43,9,17,0.6)",
                        stroke: "rgba(231,184,91,0.25)",
                        strokeWidth: "5"
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "29",
                        cy: "29",
                        r: R,
                        fill: "none",
                        stroke: urgent ? '#ff5a70' : 'var(--gold)',
                        strokeWidth: "5",
                        strokeLinecap: "round",
                        strokeDasharray: CIRC,
                        strokeDashoffset: CIRC * (1 - Math.max(0, Math.min(1, ratio))),
                        style: {
                            transition: 'stroke-dashoffset 0.25s linear'
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "timer-num",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(seconds)
            }, void 0, false, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 61,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
function Confetti({ duration = 2600 }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = window.innerWidth, h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.scale(dpr, dpr);
        const colors = [
            '#D62842',
            '#E7B85B',
            '#F5D9A0',
            '#37C06D',
            '#FFF3DE'
        ];
        const parts = Array.from({
            length: 90
        }, ()=>({
                x: w / 2 + (Math.random() - 0.5) * w * 0.5,
                y: h * 0.28 + (Math.random() - 0.5) * 80,
                vx: (Math.random() - 0.5) * 9,
                vy: -5 - Math.random() * 7,
                size: 5 + Math.random() * 7,
                color: colors[Math.floor(Math.random() * colors.length)],
                rot: Math.random() * Math.PI,
                vr: (Math.random() - 0.5) * 0.3,
                shape: Math.random() > 0.5 ? 'rect' : 'circle'
            }));
        let stop = false;
        const t0 = performance.now();
        function frame(t) {
            if (stop) return;
            ctx.clearRect(0, 0, w, h);
            const dt = 1;
            for (const p of parts){
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.vy += 0.28;
                p.rot += p.vr;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size / 1.6);
                else {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }
            if (t - t0 < duration) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
        return ()=>{
            stop = true;
        };
    }, [
        duration
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        className: "confetti-canvas",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 108,
        columnNumber: 10
    }, this);
}
function NicknameGuard({ title, description, onDone, confirmLabel = 'ادامه' }) {
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [shake, setShake] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const submit = ()=>{
        const v = value.trim();
        if (v.length < 2) {
            setShake(true);
            setTimeout(()=>setShake(false), 450);
            return;
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveNickname"])(v);
        onDone(v);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card ornate mt-16 fade-up",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "h-display h-gold",
                style: {
                    fontSize: 22
                },
                children: title
            }, void 0, false, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "subtitle",
                style: {
                    fontSize: 14
                },
                children: description
            }, void 0, false, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "col mt-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: `input ${shake ? 'shake-input' : ''}`,
                        placeholder: "نام یا لقب قهرمانی تو...",
                        maxLength: 24,
                        value: value,
                        onChange: (e)=>setValue(e.target.value),
                        onKeyDown: (e)=>e.key === 'Enter' && submit(),
                        autoFocus: true
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-gold btn-block",
                        onClick: submit,
                        children: confirmLabel
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 124,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
function OrnamentDivider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "divider-orn",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Star8"], {
                size: 14
            }, void 0, false, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Star8"], {
                size: 14
            }, void 0, false, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 145,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 142,
        columnNumber: 5
    }, this);
}
function BackHomeLink() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: "/",
        className: "small muted row center",
        style: {
            padding: '8px 0'
        },
        children: "بازگشت به خانه"
    }, void 0, false, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 152,
        columnNumber: 5
    }, this);
}
function ErrorNote({ children }) {
    if (!children) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "error-text",
        children: children
    }, void 0, false, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 160,
        columnNumber: 10
    }, this);
}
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
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
'use client';
;
const API_BASE = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '');
const apiUrl = (path)=>`${API_BASE}${path}`;
async function request(path, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers || {}
    };
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
    if (id.playerId) headers['x-player-id'] = id.playerId;
    const res = await fetch(apiUrl(path), {
        ...options,
        headers
    });
    const data = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(data.error || 'خطای غیرمنتظره در ارتباط با سرور');
    return data;
}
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
    }).then((r)=>r.json()).catch(()=>{});
}
const getLeaderboard = (page = 1, size = 20)=>request(`/api/leaderboard?page=${page}&size=${size}`);
const getRoomInfo = (code)=>request(`/api/room/${encodeURIComponent(code)}`);
const getMeta = ()=>request('/api/meta');
const submitLead = (payload)=>request('/api/leads', {
        method: 'POST',
        body: JSON.stringify(payload)
    });
const adminGetQuestions = (token)=>request('/api/admin/questions', {
        headers: {
            'x-admin-token': token
        }
    });
const adminUpdateQuestion = (token, id, patch)=>request(`/api/admin/questions/${id}`, {
        method: 'PUT',
        headers: {
            'x-admin-token': token
        },
        body: JSON.stringify(patch)
    });
const adminCreateQuestion = (token, q)=>request('/api/admin/questions', {
        method: 'POST',
        headers: {
            'x-admin-token': token
        },
        body: JSON.stringify(q)
    });
const adminDeleteQuestion = (token, id)=>request(`/api/admin/questions/${id}`, {
        method: 'DELETE',
        headers: {
            'x-admin-token': token
        }
    });
const adminGetStats = (token)=>request('/api/admin/stats', {
        headers: {
            'x-admin-token': token
        }
    });
}),"[project]/frontend/lib/fa.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CATEGORY_LIST",
    ()=>CATEGORY_LIST,
    "DIFFICULTY_CLASS",
    ()=>DIFFICULTY_CLASS,
    "DIFFICULTY_LABELS",
    ()=>DIFFICULTY_LABELS,
    "faDigits",
    ()=>faDigits,
    "faNumber",
    ()=>faNumber,
    "faToEn",
    ()=>faToEn,
    "formatDuration",
    ()=>formatDuration,
    "heroTitle",
    ()=>heroTitle,
    "initialsOf",
    ()=>initialsOf,
    "normalizeFaCode",
    ()=>normalizeFaCode,
    "shareText",
    ()=>shareText
]);
// lib/fa.js — Persian display helpers (client + safe server use)
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
function faDigits(input) {
    const s = String(input ?? '');
    return s.replace(/\d/g, (d)=>FA_DIGITS[Number(d)]);
}
function faNumber(n) {
    return faDigits(Number(n ?? 0).toLocaleString('en-US')).replace(/,/g, '٬');
}
const DIFFICULTY_LABELS = {
    easy: 'آسان',
    medium: 'متوسط',
    hard: 'سخت'
};
const DIFFICULTY_CLASS = {
    easy: 'diff-easy',
    medium: 'diff-medium',
    hard: 'diff-hard'
};
const CATEGORY_LIST = [
    'رستم و سهراب',
    'هفت‌خوان رستم',
    'زال و سیمرغ',
    'سیاوش',
    'اسفندیار',
    'فریدون',
    'ضحاک',
    'جمشید',
    'کیومرث',
    'شخصیت‌های شاهنامه',
    'نبردها و داستان‌های حماسی',
    'اسب‌ها و موجودات افسانه‌ای'
];
function heroTitle(score) {
    const s = Number(score) || 0;
    if (s >= 1150) return 'قهرمان شاهنامه';
    if (s >= 950) return 'جسور چو رستم';
    if (s >= 750) return 'پهلوان دانا';
    if (s >= 500) return 'سوار دلیر';
    if (s >= 250) return 'سرباز سپاه';
    return 'نوآموز میدان';
}
function formatDuration(ms) {
    const total = Math.max(0, Math.round((Number(ms) || 0) / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return m > 0 ? `${faDigits(m)} دقیقه و ${faDigits(s)} ثانیه` : `${faDigits(s)} ثانیه`;
}
function initialsOf(nickname) {
    const t = String(nickname || '').trim();
    return t ? t.slice(0, 1) : '؟';
}
function normalizeFaCode(s) {
    // Persian digits typed into room codes -> Latin
    return faToEn(s).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}
function faToEn(s) {
    return String(s ?? '').replace(/[۰-۹]/g, (d)=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, (d)=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}
function shareText({ mode, nickname, score, title, url, ranks }) {
    const u = url || '';
    if (mode === 'family' && Array.isArray(ranks) && ranks.length) {
        const lines = ranks.slice(0, 3).map((r)=>`${faDigits(r.rank)}. ${r.nickname} — ${faNumber(r.score)} امتیاز`).join('\n');
        return `نبرد خانوادگی شاهنامه‌باز به پایان رسید!\n🏆 رتبه‌های نهایی:\n${lines}\n\nشب یلدا، وقت قهرمان شدنه! حالا نوبت توئه!\n${u}\nمیزبان: لوکو | بازی. یادگیری. رشد`;
    }
    return `من در نبرد شاهنامه‌باز شرکت کردم!\n🏆 عنوان: ${title}\n⚔️ امتیاز: ${faNumber(score)}\n🔥 حالا نوبت توئه!\n\nبیا رکورد من رو بشکن!\n${u}\nمیزبان: لوکو | بازی. یادگیری. رشد`;
}
}),"[project]/frontend/lib/identity.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "clearIdentity",
    ()=>clearIdentity,
    "getIdentity",
    ()=>getIdentity,
    "saveNickname",
    ()=>saveNickname
]);
// lib/identity.js — persistent lightweight identity (nickname only, no personal data)
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/api.js [app-ssr] (ecmascript)");
'use client';
;
const KEY = 'shahnameh-baz.identity.v1';
function makeId() {
    const hex = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '') : Math.random().toString(36).slice(2) + Date.now().toString(36);
    return ('p' + hex).slice(0, 32);
}
function getIdentity() {
    if ("TURBOPACK compile-time truthy", 1) return {
        playerId: '',
        nickname: ''
    };
    //TURBOPACK unreachable
    ;
    const id = undefined;
}
function saveNickname(nickname) {
    const id = getIdentity();
    id.nickname = String(nickname || '').trim().slice(0, 24);
    window.localStorage.setItem(KEY, JSON.stringify(id));
    // best-effort server sync (never blocks the game)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveNickname"])(id.playerId, id.nickname).catch(()=>{});
    return id;
}
function clearIdentity() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
}
}),"[project]/frontend/lib/socket.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "closeSocket",
    ()=>closeSocket,
    "getSocket",
    ()=>getSocket,
    "useSession",
    ()=>useSession
]);
// lib/socket.js — socket.io singleton + React session hook (identity, reconnect, resume)
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2d$debug$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/socket.io-client/build/esm-debug/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
'use client';
;
;
;
// Same origin by default: Next.js rewrites /socket.io/* to the backend, so the
// browser never needs the backend host. Set NEXT_PUBLIC_SOCKET_URL only when the
// realtime server is exposed directly on another origin.
const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || undefined;
let _socket = null;
function getSocket() {
    if (!_socket) {
        _socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2d$debug$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["io"])(SOCKET_URL, {
            path: process.env.NEXT_PUBLIC_SOCKET_PATH || '/socket.io',
            autoConnect: false,
            reconnection: true,
            reconnectionDelay: 700,
            reconnectionDelayMax: 5000,
            transports: [
                'polling',
                'websocket'
            ],
            tryAllTransports: true
        });
    }
    return _socket;
}
function closeSocket() {
    if (_socket) {
        _socket.disconnect();
        _socket = null;
    }
}
function useSession() {
    const [connected, setConnected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [resume, setResume] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        matchId: null,
        roomCode: null
    });
    const offsetRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const replacedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [replaced, setReplaced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const socket = getSocket();
        const identity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
        const register = ()=>{
            const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
            socket.emit('session:register', {
                playerId: id.playerId,
                nickname: id.nickname || 'قهرمان بی‌نام'
            });
        };
        socket.on('connect', register);
        socket.on('disconnect', ()=>setConnected(false));
        socket.on('session:ok', (payload)=>{
            offsetRef.current = (payload.serverTime || Date.now()) - Date.now();
            setConnected(true);
            setStats(payload.stats || null);
            setResume({
                matchId: payload.resumedMatchId || null,
                roomCode: payload.resumedRoomCode || null
            });
            setReplaced(false);
            if (payload.nickname && payload.nickname !== identity.nickname) {
                // keep stored nickname in sync when server corrected it
                try {
                    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
                    id.nickname = payload.nickname;
                    window.localStorage.setItem('shahnameh-baz.identity.v1', JSON.stringify(id));
                } catch  {}
            }
        });
        socket.on('session:replaced', ()=>{
            replacedRef.current = true;
            setReplaced(true);
            socket.disconnect();
        });
        socket.on('session:error', ()=>{});
        if (!socket.connected) socket.connect();
        else register();
        return ()=>{
            socket.off('connect', register);
            socket.off('disconnect');
            socket.off('session:ok');
            socket.off('session:replaced');
            socket.off('session:error');
        };
    }, []);
    const emit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((event, payload, ack)=>{
        const socket = getSocket();
        if (typeof payload === 'function') {
            socket.emit(event, undefined, payload);
            return;
        }
        if (ack) socket.emit(event, payload, ack);
        else socket.emit(event, payload);
    }, []);
    return {
        socket: _socket,
        emit,
        connected,
        resume,
        offsetRef,
        replaced,
        stats
    };
}
})]})(),"[externals]/buffer [external] (buffer, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),"[externals]/child_process [external] (child_process, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/events [external] (events, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),"[externals]/fs [external] (fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),"[externals]/http [external] (http, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),"[externals]/https [external] (https, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),"[externals]/net [external] (net, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),"[externals]/querystring [external] (querystring, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),"[externals]/stream [external] (stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),"[externals]/tls [external] (tls, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),"[externals]/tty [external] (tty, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),"[externals]/url [external] (url, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),"[externals]/util [external] (util, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),"[externals]/zlib [external] (zlib, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1323f0bi94vgp._.js.map