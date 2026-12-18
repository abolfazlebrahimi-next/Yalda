module.exports=[(()=>{"use strict";return["[project]/frontend/app/family/[code]/page.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FamilyRoomPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// app/family/[code]/page.jsx — family room: lobby → synchronized family game → final ranking
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$qrcode$2f$lib$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/qrcode/lib/index.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/socket.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/ui.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/art.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ShareCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/ShareCard.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/site.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/fa.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/components/light.jsx [app-ssr] (ecmascript) <locals>");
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
;
;
;
const LETTERS = [
    'الف',
    'ب',
    'ج',
    'د'
];
function FamilyRoomPage() {
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const code = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeFaCode"])(params?.code);
    const { emit, connected, resume, offsetRef, replaced } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSession"])();
    const [nickname, setNickname] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [room, setRoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [joinState, setJoinState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('waiting') // waiting | failed
    ;
    const joinedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [retryTick, setRetryTick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [qr, setQr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [offline, setOffline] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false) // demo-offline: no realtime server
    ;
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [toast, setToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [shareOpen, setShareOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const selectedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
        if (id.nickname) setNickname(id.nickname);
    }, []);
    // join (or resume) the room — one attempt until answered; transient errors auto-retry
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!connected || !nickname || joinedRef.current) return;
        joinedRef.current = true;
        emit('room:join', {
            code
        }, (ack)=>{
            joinedRef.current = false;
            if (ack?.ok) {
                setError('');
                return;
            } // success — room:state broadcast takes it from here
            if (ack?.code === 'not_found' || ack?.code === 'started' || ack?.code === 'full') {
                setJoinState('failed');
                setError(ack?.message || '');
            } else {
                // transient (e.g. previous duel still winding down server-side) — retry shortly
                setError(ack?.message || 'در حال آماده‌سازی…');
                setTimeout(()=>setRetryTick((t)=>t + 1), 3000);
            }
        });
    }, [
        connected,
        nickname,
        code,
        retryTick
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSocket"])();
        const onState = (r)=>{
            if (!r || r.code !== code) return;
            setRoom(r);
            selectedRef.current = r.myOption ?? null;
            setError('');
            if (r.phase === 'reveal' && r.myPoints > 0) setToast({
                id: Date.now(),
                text: `+${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(r.myPoints)}`
            });
        };
        const onClosed = ()=>{
            setRoom(null);
            setError('اتاق بسته شد؛ میزبان بازی را ترک کرد.');
        };
        const onLeft = ()=>router.replace('/family');
        socket.on('room:state', onState);
        socket.on('room:closed', onClosed);
        socket.on('room:left', onLeft);
        return ()=>{
            socket.off('room:state', onState);
            socket.off('room:closed', onClosed);
            socket.off('room:left', onLeft);
        };
    }, [
        code,
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!toast) return;
        const t = setTimeout(()=>setToast(null), 1400);
        return ()=>clearTimeout(t);
    }, [
        toast
    ]);
    // QR for the invite link
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (room?.status === 'lobby' && ("TURBOPACK compile-time value", "undefined") !== 'undefined') //TURBOPACK unreachable
        ;
    }, [
        room?.status,
        room?.code
    ]);
    const copy = async (text, key)=>{
        try {
            await navigator.clipboard.writeText(text);
            setCopied(key);
            setTimeout(()=>setCopied(''), 1800);
        } catch  {}
    };
    const answer = (option)=>{
        if (!room || room.phase !== 'question') return;
        if (selectedRef.current !== null && selectedRef.current !== undefined) return;
        selectedRef.current = option;
        setRoom((r)=>r ? {
                ...r,
                myOption: option
            } : r);
        emit('room:answer', {
            questionId: room.question.id,
            option
        }, ()=>{});
    };
    const startGame = ()=>emit('room:start', null, (ack)=>{
            if (!ack?.ok) setError(ack?.message || '');
        });
    const restart = ()=>emit('room:restart', null, (ack)=>{
            if (!ack?.ok) setError(ack?.message || '');
        });
    const leave = ()=>emit('room:leave', null, ()=>router.replace('/family'));
    if (replaced) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "lt page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LightHead"], {
                    chip: "اتاق خانوادگی"
                }, void 0, false, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card ornate center-text mt-20",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "h-display h-gold",
                        style: {
                            fontSize: 20
                        },
                        children: "از دستگاه یا تب دیگری وارد شده‌ای"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 119,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 118,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/family/[code]/page.jsx",
            lineNumber: 116,
            columnNumber: 7
        }, this);
    }
    if (!nickname) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "lt page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LightHead"], {
                    chip: "اتاق خانوادگی"
                }, void 0, false, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NicknameGuard"], {
                    title: `اتاق خانوادگی ${code}`,
                    description: "لقب قهرمانی‌ات را بنویس تا در اتاق دیده شوی.",
                    confirmLabel: "ورود به اتاق",
                    onDone: (v)=>setNickname(v)
                }, void 0, false, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 129,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/family/[code]/page.jsx",
            lineNumber: 127,
            columnNumber: 7
        }, this);
    }
    if (joinState === 'failed') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "lt page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LightHead"], {
                    chip: "اتاق خانوادگی"
                }, void 0, false, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 142,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card ornate center-text mt-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WatermelonSlice"], {
                            size: 72
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                            lineNumber: 144,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "h-display h-gold",
                            style: {
                                fontSize: 20
                            },
                            children: "اتاق در دسترس نیست"
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                            lineNumber: 145,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "subtitle",
                            children: error || 'اتاقی با این کد پیدا نشد یا بازی آن آغاز شده است.'
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                            lineNumber: 146,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            className: "btn btn-gold btn-block mt-12",
                            href: "/family",
                            children: "تلاش با کد دیگر"
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                            lineNumber: 147,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 143,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/family/[code]/page.jsx",
            lineNumber: 141,
            columnNumber: 7
        }, this);
    }
    if (!room) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "lt page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LightHead"], {
                    chip: "اتاق خانوادگی"
                }, void 0, false, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 156,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "matchmaking",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "art-frame",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/art/hero-boy-book.webp",
                                alt: ""
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 158,
                                columnNumber: 38
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "subtitle",
                            children: [
                                "در حال ورود به اتاق ",
                                code,
                                "…"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                            lineNumber: 159,
                            columnNumber: 11
                        }, this),
                        error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "error-text",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                            lineNumber: 160,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 157,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/family/[code]/page.jsx",
            lineNumber: 155,
            columnNumber: 7
        }, this);
    }
    const isHost = room.hostId === room.me?.playerId;
    const connectedCount = room.participants.filter((p)=>p.connected).length;
    const inviteLink = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : '';
    const inPlay = room.status !== 'lobby' && room.status !== 'finished';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: `lt page ${inPlay ? 'is-playing' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LightHead"], {
                chip: "اتاق خانوادگی"
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 173,
                columnNumber: 7
            }, this),
            toast && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pts-toast",
                children: toast.text
            }, toast.id, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 174,
                columnNumber: 17
            }, this),
            room.status === 'lobby' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fade-up",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row center",
                        style: {
                            gap: 6
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lantern"], {
                                size: 26
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 179,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "h-display h-gold",
                                style: {
                                    fontSize: 22
                                },
                                children: "اتاق خانوادگی آماده است"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 180,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "room-ticket",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "label",
                                children: "کد دعوت اتاق را با خانواده به اشتراک بگذار"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 184,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "room-code",
                                children: room.code.split('').map((ch, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: ch
                                    }, i, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 185,
                                        columnNumber: 76
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 185,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ticket-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn btn-ghost btn-sm",
                                        onClick: ()=>copy(room.code, 'code'),
                                        children: copied === 'code' ? 'کپی شد!' : 'کپی کد'
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 187,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn btn-ghost btn-sm",
                                        onClick: ()=>copy(inviteLink, 'link'),
                                        children: copied === 'link' ? 'کپی شد!' : 'کپی لینک دعوت'
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 188,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 186,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 183,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row mt-16",
                        style: {
                            gap: 14,
                            justifyContent: 'center',
                            alignItems: 'center'
                        },
                        children: [
                            qr && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "qr-box",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: qr,
                                    alt: "بارکد دعوت به اتاق"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                    lineNumber: 193,
                                    columnNumber: 44
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 193,
                                columnNumber: 20
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col",
                                style: {
                                    flex: 1,
                                    maxWidth: 220
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "hint",
                                        children: "بازیکن جدید؟ با دوربین گوشی بارکد را بخوان یا کد ۶ نویسه‌ای را در «رقابت خانوادگی» وارد کن."
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 195,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "hint",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(room.participants.length),
                                            "/",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(room.maxPlayers),
                                            " بازیکن — ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(connectedCount),
                                            " آنلاین"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 196,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 194,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 192,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OrnamentDivider"], {
                        children: "بازیکنان اتاق"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 200,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "participants",
                        children: room.participants.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `participant-card ${p.connected ? '' : 'offline'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `dot ${p.connected ? 'on' : 'off'}`
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 204,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "nick",
                                        children: [
                                            p.nickname,
                                            p.playerId === room.me?.playerId ? ' (تو)' : ''
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 205,
                                        columnNumber: 17
                                    }, this),
                                    p.isHost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "host-crown",
                                        title: "میزبان",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Crown"], {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                            lineNumber: 206,
                                            columnNumber: 74
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 206,
                                        columnNumber: 30
                                    }, this)
                                ]
                            }, p.playerId, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 203,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 201,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "error-text",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 211,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col mt-16",
                        children: [
                            isHost ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn btn-gold btn-block",
                                        onClick: startGame,
                                        disabled: connectedCount < 2,
                                        children: "شروع نبرد خانوادگی"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 216,
                                        columnNumber: 17
                                    }, this),
                                    connectedCount < 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "hint center-text",
                                        children: "حداقل ۲ نفر لازم است تا نبرد آغاز شود."
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 219,
                                        columnNumber: 40
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 215,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "status-banner ok",
                                children: "همه چیز آماده است؛ منتظر شروع بازی توسط میزبان…"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 222,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-ghost btn-block",
                                onClick: leave,
                                children: "ترک اتاق"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 224,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 213,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 177,
                columnNumber: 9
            }, this),
            room.status === 'active' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FamilyGame, {
                room: room,
                offsetRef: offsetRef,
                onAnswer: answer
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 230,
                columnNumber: 9
            }, this),
            room.status === 'finished' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FamilyResults, {
                room: room,
                isHost: isHost,
                onRestart: restart,
                onShare: ()=>setShareOpen(true)
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 234,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ShareCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                open: shareOpen,
                onClose: ()=>setShareOpen(false),
                payload: {
                    mode: 'family',
                    nickname: room.me?.nickname,
                    score: room.me?.score,
                    ranks: room.results || [],
                    url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteUrl"])(),
                    avatar: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])().avatar,
                    playerId: room.me?.playerId
                }
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 237,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TabBar"], {
                active: "family"
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 251,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/family/[code]/page.jsx",
        lineNumber: 172,
        columnNumber: 5
    }, this);
}
function FamilyGame({ room, offsetRef, onAnswer }) {
    const { phase, question, index, totalQuestions, phaseEndsAt, participants, me } = room;
    const ranked = [
        ...participants
    ].sort((a, b)=>b.score - a.score);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "round-chip",
                    children: [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["khanLabel"])(index),
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: [
                                "از ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(totalQuestions)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/family/[code]/page.jsx",
                            lineNumber: 261,
                            columnNumber: 83
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/family/[code]/page.jsx",
                    lineNumber: 261,
                    columnNumber: 35
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 261,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row center mt-8 small muted",
                children: [
                    "اتاق ",
                    room.code,
                    " — ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(participants.length),
                    " بازیکن"
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 263,
                columnNumber: 7
            }, this),
            phase === 'intro' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-flash",
                children: [
                    "نبرد خانوادگی شروع شد…",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "big",
                        children: "با هم، اما هر کس به تنهایی!"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 270,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 268,
                columnNumber: 9
            }, this),
            phase === 'question' && question && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "question-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "q-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "q-chip",
                                children: question.category
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 277,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row",
                                style: {
                                    gap: 8
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "q-chip",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_LABELS"][question.difficulty] || ''
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 279,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CountdownRing"], {
                                        phaseEndsAt: phaseEndsAt,
                                        offsetRef: offsetRef
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 280,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 278,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 276,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "q-text",
                        children: question.question
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 283,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "options",
                        children: question.options.map((opt, i)=>{
                            const answered = me && participants.find((p)=>p.playerId === me.playerId)?.answered;
                            const selected = room.myOption === i;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: `option ${selected ? 'selected' : ''}`,
                                onClick: ()=>onAnswer(i),
                                disabled: room.myOption !== null && room.myOption !== undefined,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "letter",
                                        children: LETTERS[i]
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 295,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            flex: 1
                                        },
                                        children: opt
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 296,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 289,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 284,
                        columnNumber: 11
                    }, this),
                    room.myOption !== null && room.myOption !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "status-banner ok mt-12",
                        children: "پاسخ تو ثبت شد؛ بقیه خانواده دارند فکر می‌کنند…"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 302,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 275,
                columnNumber: 9
            }, this),
            phase === 'reveal' && question && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "question-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "q-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "q-chip",
                                children: question.category
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 310,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "q-chip",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_LABELS"][question.difficulty] || ''
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 311,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 309,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "q-text",
                        children: question.question
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 313,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "options",
                        children: question.options.map((opt, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: [
                                    'option',
                                    i === question.correctIndex ? 'correct' : '',
                                    room.myOption === i && i !== question.correctIndex ? 'wrong' : '',
                                    room.myOption !== i && i !== question.correctIndex ? 'dim' : ''
                                ].join(' '),
                                disabled: true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "letter",
                                        children: LETTERS[i]
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 326,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            flex: 1
                                        },
                                        children: opt
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 327,
                                        columnNumber: 17
                                    }, this),
                                    room.myOption === i && room.myPoints > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pts-badge",
                                        children: [
                                            "+",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(room.myPoints)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                        lineNumber: 328,
                                        columnNumber: 62
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 316,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 314,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "explain-box",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "راز میدان:"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 332,
                                columnNumber: 40
                            }, this),
                            " ",
                            question.explanation
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 332,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 308,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OrnamentDivider"], {
                children: "امتیاز زنده خانواده"
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 336,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "live-board",
                children: ranked.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `live-row ${p.playerId === me?.playerId ? 'me' : ''}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(i + 1)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 340,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `dot ${p.connected ? 'on' : 'off'}`
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 341,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    flex: 1,
                                    fontWeight: 700
                                },
                                children: p.nickname
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 342,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "answered-dot",
                                style: p.answered ? {
                                    background: 'var(--gold)',
                                    boxShadow: '0 0 6px var(--gold)'
                                } : {}
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 343,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sc",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(p.score)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 344,
                                columnNumber: 13
                            }, this)
                        ]
                    }, p.playerId, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 339,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 337,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/family/[code]/page.jsx",
        lineNumber: 260,
        columnNumber: 5
    }, this);
}
function FamilyResults({ room, isHost, onRestart, onShare }) {
    const results = room.results || [];
    const top3 = results.slice(0, 3);
    const order = [
        1,
        0,
        2
    ] // 2nd, 1st, 3rd
    ;
    const me = results.find((r)=>r.playerId === room.me?.playerId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            me?.rank === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Confetti"], {}, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 359,
                columnNumber: 26
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "result-hero",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Crown"], {
                        size: 72,
                        className: "crown"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 361,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "result-title h-gold",
                        children: "نبرد خانوادگی به پایان رسید!"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 362,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "result-sub",
                        children: [
                            "اتاق ",
                            room.code,
                            " — ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(results.length),
                            " قهرمان"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 363,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 360,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "podium",
                children: order.filter((idx)=>top3[idx]).map((idx)=>{
                    const r = top3[idx];
                    const bar = idx === 0 ? 'b1' : idx === 1 ? 'b2' : 'b3';
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col",
                        style: {
                            gap: 6
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 372,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "nick",
                                children: r.nickname
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 373,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sc",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(r.score)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 374,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `bar ${bar}`
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 375,
                                columnNumber: 15
                            }, this)
                        ]
                    }, r.playerId, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 371,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 366,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rank-list",
                children: results.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `rank-row pos-${r.rank} ${r.playerId === room.me?.playerId ? 'me' : ''}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "pos",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(r.rank)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 384,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "nm",
                                children: [
                                    r.nickname,
                                    r.playerId === room.me?.playerId ? ' (تو)' : ''
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 385,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "small muted",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(r.correct),
                                    " درست"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 386,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sc",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(r.score)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                                lineNumber: 387,
                                columnNumber: 13
                            }, this)
                        ]
                    }, r.playerId, true, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 383,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 381,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "actions-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-red",
                        onClick: onShare,
                        children: "اشتراک‌گذاری رتبه‌ها"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 393,
                        columnNumber: 9
                    }, this),
                    isHost ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-gold",
                        onClick: onRestart,
                        children: "نبرد دوباره"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 395,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-ghost",
                        onClick: ()=>window.location.reload(),
                        disabled: true,
                        children: "نبرد دوباره (توسط میزبان)"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 397,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "btn btn-ghost span-2",
                        href: "/",
                        children: "بازگشت به خانه"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/family/[code]/page.jsx",
                        lineNumber: 399,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 392,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "hint center-text mt-8",
                children: "نتیجه این اتاق جدا از لیدربرد جهانی ذخیره شد؛ امتیازهای خانوادگی در رتبه‌بندی عمومی اثر ندارد."
            }, void 0, false, {
                fileName: "[project]/frontend/app/family/[code]/page.jsx",
                lineNumber: 401,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/family/[code]/page.jsx",
        lineNumber: 358,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/components/ShareCard.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ShareCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// components/ShareCard.jsx — generates a 1080x1920 Persian result card (Instagram-story size)
// drawn on canvas, then shareable via Web Share API / download / copy text.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/fa.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/avatars.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$share$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/share-card.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$share$2d$card$2d$royal$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/share-card-royal.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
/** load one of our local images for the canvas (same origin → no tainting) */ function loadImage(src) {
    return new Promise((resolve)=>{
        if (!src) return resolve(null);
        const img = new Image();
        img.onload = ()=>resolve(img);
        img.onerror = ()=>resolve(null);
        img.src = src;
    });
}
const isLocal = (url)=>!url || /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/i.test(url.replace(/^https?:\/\//, ''));
async function drawCard(payload) {
    // the card is drawn with the display face; make sure both fonts are ready
    await Promise.all([
        document.fonts.load('900 68px "Shoor Rounded"').catch(()=>{}),
        document.fonts.load('900 30px "Shoor Rounded"').catch(()=>{}),
        document.fonts.load('800 32px "Shoor Rounded"').catch(()=>{}),
        document.fonts.load('600 30px Vazirmatn').catch(()=>{})
    ]);
    await document.fonts.ready;
    const W = 1080, H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const myAvatar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveAvatar"])(payload.avatar, payload.playerId || payload.me?.playerId);
    const rivalAvatar = payload.opponent ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveAvatar"])(payload.opponent.avatar, payload.opponent.playerId) : null;
    const [logo, me, opponent, bg] = await Promise.all([
        loadImage('/art/logo.webp'),
        loadImage(myAvatar?.face),
        payload.opponent ? loadImage(rivalAvatar?.face) : null,
        // the ornamental burgundy frame; without it the card falls back to the light sheet
        loadImage('/art/share-bg.webp')
    ]);
    // never print localhost / 127.0.0.1 onto a shared image
    const host = String(payload.url || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    const url = isLocal(host) ? '' : host;
    if (bg) (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$share$2d$card$2d$royal$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["paintRoyalCard"])(ctx, W, H, {
        ...payload,
        url
    }, {
        bg,
        logo,
        me,
        opponent
    });
    else (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$share$2d$card$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["paintShareCard"])(ctx, W, H, {
        ...payload,
        url
    }, {
        logo,
        me,
        opponent
    });
    return canvas.toDataURL('image/png');
}
function ShareCard({ open, onClose, payload }) {
    const [imgUrl, setImgUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const text = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>payload ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shareText"])(payload) : '', [
        payload
    ]);
    // draw once per payload (state is reset in the effect below, never during render)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open || !payload) {
            setImgUrl(null);
            setBusy(false);
            return;
        }
        let alive = true;
        setImgUrl(null);
        setBusy(true);
        drawCard(payload).then((u)=>{
            if (alive) {
                setImgUrl(u);
                setBusy(false);
            }
        }).catch(()=>{
            if (alive) setBusy(false);
        });
        return ()=>{
            alive = false;
        };
    }, [
        open,
        payload
    ]);
    if (!open || !payload) return null;
    const shareNative = async ()=>{
        try {
            let file = null;
            if (imgUrl) {
                const blob = await (await fetch(imgUrl)).blob();
                file = new File([
                    blob
                ], 'haftkhan-yalda.png', {
                    type: 'image/png'
                });
            }
            if (file && navigator.canShare && navigator.canShare({
                files: [
                    file
                ]
            })) {
                await navigator.share({
                    files: [
                        file
                    ],
                    text
                });
                return;
            }
            if (navigator.share) {
                await navigator.share({
                    text,
                    url: payload.url || undefined
                });
                return;
            }
            await copyText();
        } catch  {}
    };
    const copyText = async ()=>{
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(()=>setCopied(false), 2200);
        } catch  {}
    };
    const download = ()=>{
        if (!imgUrl) return;
        const a = document.createElement('a');
        a.href = imgUrl;
        a.download = 'haftkhan-yalda-result.png';
        a.click();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "modal-backdrop",
        onClick: (e)=>{
            if (e.target === e.currentTarget) onClose();
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "row between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            children: "کارت نتیجه"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/ShareCard.jsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "btn btn-ghost btn-sm",
                            onClick: onClose,
                            children: "بستن"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/ShareCard.jsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/ShareCard.jsx",
                    lineNumber: 114,
                    columnNumber: 9
                }, this),
                busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "hint center-text",
                    children: "در حال آماده‌سازی کارت…"
                }, void 0, false, {
                    fileName: "[project]/frontend/components/ShareCard.jsx",
                    lineNumber: 118,
                    columnNumber: 18
                }, this),
                imgUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    className: "share-img",
                    src: imgUrl,
                    alt: "کارت نتیجه هفت‌خوان یلدا"
                }, void 0, false, {
                    fileName: "[project]/frontend/components/ShareCard.jsx",
                    lineNumber: 119,
                    columnNumber: 20
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "col mt-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "btn btn-gold btn-block",
                            onClick: shareNative,
                            disabled: busy,
                            children: "اشتراک‌گذاری نتیجه"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/ShareCard.jsx",
                            lineNumber: 121,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "row",
                            style: {
                                gap: 8
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn btn-ghost",
                                    style: {
                                        flex: 1
                                    },
                                    onClick: download,
                                    disabled: !imgUrl,
                                    children: "دانلود تصویر"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/ShareCard.jsx",
                                    lineNumber: 123,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn btn-ghost",
                                    style: {
                                        flex: 1
                                    },
                                    onClick: copyText,
                                    children: copied ? 'کپی شد!' : 'کپی متن'
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/ShareCard.jsx",
                                    lineNumber: 124,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/ShareCard.jsx",
                            lineNumber: 122,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "hint",
                            style: {
                                fontSize: 11.5
                            },
                            children: "کارت را در استوری و پیام‌ها بفرست و دوستانت را به نبرد دعوت کن."
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/ShareCard.jsx",
                            lineNumber: 126,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/ShareCard.jsx",
                    lineNumber: 120,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/components/ShareCard.jsx",
            lineNumber: 113,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/components/ShareCard.jsx",
        lineNumber: 112,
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "lm-logo",
                        src: "/art/logo.webp",
                        alt: "هفت‌خوان یلدا",
                        width: 64,
                        height: 34
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/light.jsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "lm-brand-name",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "هفت‌خوان یلدا"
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
            chip ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "lm-chip",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/frontend/components/light.jsx",
                        lineNumber: 62,
                        columnNumber: 41
                    }, this),
                    chip
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/light.jsx",
                lineNumber: 62,
                columnNumber: 15
            }, this) : null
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
                                children: "هفت‌خوان یلدا"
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
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    style: {
                        opacity: 0.75
                    },
                    children: "بازی. یادگیری. رشد"
                }, void 0, false, {
                    fileName: "[project]/frontend/components/ui.jsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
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
                        lineNumber: 48,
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
                        lineNumber: 49,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "timer-num",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(seconds)
            }, void 0, false, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 60,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 46,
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
        lineNumber: 107,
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
                lineNumber: 121,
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
                lineNumber: 122,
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
                        lineNumber: 124,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-gold btn-block",
                        onClick: submit,
                        children: confirmLabel
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/ui.jsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 123,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 120,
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
                lineNumber: 142,
                columnNumber: 7
            }, this),
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Star8"], {
                size: 14
            }, void 0, false, {
                fileName: "[project]/frontend/components/ui.jsx",
                lineNumber: 144,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/ui.jsx",
        lineNumber: 141,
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
        lineNumber: 151,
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
        lineNumber: 159,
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
    "isOffline",
    ()=>isOffline,
    "pingServer",
    ()=>pingServer,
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
    if (!res.ok) throw new Error(data.error || 'یک لحظه مشکل پیش آمد؛ دوباره امتحان کن.');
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
        // the server is the source of truth: an empty table stays empty
        const data = await request(`/api/leaderboard?page=${page}&size=${size}`);
        return {
            ...data,
            demo: false
        };
    } catch  {
        return withMe((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoLeaderboard"])(page, size)) // backend unreachable → preview table
        ;
    }
}
async function getRoomInfo(code) {
    try {
        return await request(`/api/room/${encodeURIComponent(code)}`);
    } catch  {
        // never claim a room exists when the server could not answer
        return {
            ok: false,
            offline: true,
            exists: false,
            open: false,
            participants: 0
        };
    }
}
async function getMeta() {
    try {
        return await request('/api/meta');
    } catch  {
        return {
            ok: false,
            offline: true,
            questionsPerMatch: 7
        };
    }
}
async function pingServer() {
    try {
        const data = await request('/api/health');
        return {
            ok: true,
            ...data
        };
    } catch  {
        return {
            ok: false,
            offline: true
        };
    }
}
async function submitLead(payload) {
    try {
        return await request('/api/leads', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
    } catch (e) {
        // let the form tell the player their number was NOT stored
        return {
            ok: false,
            offline: true,
            error: 'الان نمی‌توانیم وصل شویم؛ اتصالت را چک کن و چند لحظه بعد دوباره امتحان کن.'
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
    } catch (e) {
        return {
            ...demoQuestionBank(),
            demo: true,
            error: e?.message || ''
        };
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
    } catch (e) {
        return {
            ok: false,
            demo: true,
            error: e?.message || 'ذخیره نشد.'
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
    } catch (e) {
        return {
            ok: false,
            demo: true,
            error: e?.message || 'ثبت نشد.'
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
    } catch (e) {
        return {
            ok: false,
            demo: true,
            error: e?.message || 'حذف نشد.'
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
        name: 'رستم',
        motto: 'پهلوانِ هفت‌خوان',
        src: '/art/hero-boy.webp',
        bg: '#FBE9EA',
        ring: '#C4303F',
        ink: '#8E2230'
    },
    {
        id: 'friend',
        face: '/art/av-friend.webp',
        name: 'سهراب',
        motto: 'جوانِ جویای نام',
        src: '/art/hero-girl-question.webp',
        bg: '#E4F1E9',
        ring: '#1E7A4F',
        ink: '#155C3B'
    },
    {
        id: 'champion',
        face: '/art/av-champion.webp',
        name: 'فرانک',
        motto: 'مهرِ مادر',
        src: '/art/hero-girl-trophy.webp',
        bg: '#FBF1DF',
        ring: '#E9A93C',
        ink: '#8A5B14'
    },
    {
        id: 'scholar',
        face: '/art/av-scholar.webp',
        name: 'شهرناز',
        motto: 'بانوی کتاب',
        src: '/art/hero-boy-book.webp',
        bg: '#EAF0FB',
        ring: '#3B5B9A',
        ink: '#2A4374'
    },
    {
        id: 'gamer',
        face: '/art/av-gamer.webp',
        name: 'ضحاک',
        motto: 'شاهِ اژدها',
        src: '/art/hero-girl-gamer.webp',
        bg: '#F2E9FB',
        ring: '#6E4AA8',
        ink: '#4E3280'
    },
    {
        id: 'yalda',
        face: '/art/av-yalda.webp',
        name: 'کاوهٔ آهنگر',
        motto: 'درفشِ آزادی',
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
    "DEMO_RIVALS",
    ()=>DEMO_RIVALS,
    "createDemoBattle",
    ()=>createDemoBattle,
    "createDemoRoom",
    ()=>createDemoRoom,
    "demoLeaderboard",
    ()=>demoLeaderboard,
    "demoMe",
    ()=>demoMe,
    "pickRival",
    ()=>pickRival,
    "rivalSkill",
    ()=>rivalSkill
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
const DEMO_RIVALS = [
    {
        id: 'rival-rostam',
        nickname: 'رستم دستان',
        avatar: 'thinker',
        elo: 1240,
        motto: 'پهلوانِ هفت‌خوان'
    },
    {
        id: 'rival-sohrab',
        nickname: 'سهرابِ نیم‌روز',
        avatar: 'friend',
        elo: 1150,
        motto: 'جوانِ جویای نام'
    },
    {
        id: 'rival-faranak',
        nickname: 'فرانک',
        avatar: 'champion',
        elo: 1060,
        motto: 'مهرِ مادر'
    },
    {
        id: 'rival-shahrnaz',
        nickname: 'شهرناز',
        avatar: 'scholar',
        elo: 980,
        motto: 'بانویِ خردمند'
    },
    {
        id: 'rival-zahhak',
        nickname: 'ضحاکِ مارشانه',
        avatar: 'gamer',
        elo: 900,
        motto: 'جادوگرِ فریبکار'
    },
    {
        id: 'rival-kaveh',
        nickname: 'کاوهٔ آهنگر',
        avatar: 'yalda',
        elo: 820,
        motto: 'پرچمِ آزادی'
    }
];
function pickRival(elo = 1000) {
    const pool = DEMO_RIVALS.map((r)=>({
            ...r,
            gap: Math.abs(r.elo - elo)
        })).sort((a, b)=>a.gap - b.gap).slice(0, 3);
    return pool[Math.floor(Math.random() * pool.length)];
}
const rivalSkill = (elo)=>Math.max(0, Math.min(1, ((Number(elo) || 1000) - 820) / 420));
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
function createDemoBattle({ me, opponent, questionCount = 7, onState, onFinish }) {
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
            avatar: opponent.avatar || null,
            elo: opponent.elo || 1000,
            isBot: true,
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
                avatar: opponent.avatar || null,
                isBot: true,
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
    // the rival's difficulty follows its rating: strong characters answer more
    // often and faster, weak ones miss and think slowly
    const skill = rivalSkill(opponent.elo);
    const askOpponent = ()=>{
        const q = questions[state.index];
        const tweak = q.difficulty === 'hard' ? -0.14 : q.difficulty === 'medium' ? -0.02 : 0.06;
        const accuracy = Math.min(0.95, Math.max(0.18, 0.28 + skill * 0.64 + tweak));
        const think = 1900 + Math.random() * Math.max(1200, QUESTION_MS - 4000) * (1.35 - skill);
        const delay = Math.max(900, Math.min(QUESTION_MS - 700, Math.round(think)));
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
function createDemoRoom({ me, members, questionCount = 7, onState, onFinish }) {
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
}),"[project]/frontend/lib/fa.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CATEGORY_LIST",
    ()=>CATEGORY_LIST,
    "DIFFICULTY_CLASS",
    ()=>DIFFICULTY_CLASS,
    "DIFFICULTY_LABELS",
    ()=>DIFFICULTY_LABELS,
    "KHAN_ORDINALS",
    ()=>KHAN_ORDINALS,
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
    "khanLabel",
    ()=>khanLabel,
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
const KHAN_ORDINALS = [
    'اول',
    'دوم',
    'سوم',
    'چهارم',
    'پنجم',
    'ششم',
    'هفتم'
];
function khanLabel(index) {
    const word = KHAN_ORDINALS[index] || faDigits(index + 1);
    return `خان ${word}`;
}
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
function shareText({ mode, score, title, url, ranks, myResult, opponent }) {
    const link = url ? '\n' + url : '';
    const tail = '\n\nبیا رکورد من رو بشکن!' + link + '\nهفت‌خوان یلدا | بازی. یادگیری. رشد';
    if (mode === 'family' && Array.isArray(ranks) && ranks.length) {
        const lines = ranks.slice(0, 3).map((r)=>faDigits(r.rank) + '. ' + r.nickname + ' — ' + faNumber(r.score) + ' امتیاز').join('\n');
        return 'نتیجهٔ اتاق خانوادگی هفت‌خوان یلدا:\n' + lines + tail;
    }
    const head = myResult === 'win' ? 'امشب قهرمان شدم!' : myResult === 'loss' ? 'امشب یه نبرد سخت داشتم.' : 'نبردم مساوی شد.';
    const rival = opponent && opponent.nickname ? '\nحریف: ' + opponent.nickname + ' — ' + faNumber(opponent.score) + ' امتیاز' : '';
    return head + '\nعنوان: ' + (title || 'نوآموز میدان') + '\nامتیاز من: ' + faNumber(score) + rival + tail;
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
}),"[project]/frontend/lib/share-card-royal.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "paintRoyalCard",
    ()=>paintRoyalCard
]);
// lib/share-card-royal.js — the result card on the ornamental burgundy & gold
// frame: same information as lib/share-card.js, dressed in gold on deep wine so
// it matches the poster the campaign is using.
//
// Plain canvas 2D, no framework: the same code runs in a Node harness for
// screenshots and in the browser for the share sheet.
const CREAM = '#F6E8C9';
const CREAM_DIM = '#D9C49B';
const GOLD = '#D8B26A';
const GOLD_BRIGHT = '#F2D699';
const GOLD_DEEP = '#A97F3C';
const WINE = '#3B0A0E';
const VEIL = 'rgba(26,3,5,0.55)';
const FA = '۰۱۲۳۴۵۶۷۸۹';
const faDigits = (v)=>String(v ?? '').replace(/[0-9]/g, (d)=>FA[Number(d)]);
const faNumber = (v)=>faDigits(String(Math.round(Number(v) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '٬'));
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}
/** gold hairline with a soft inner glow — the frame's own language */ function goldStroke(ctx, width = 2, alpha = 1) {
    ctx.lineWidth = width;
    ctx.strokeStyle = alpha === 1 ? GOLD : `rgba(216,178,106,${alpha})`;
    ctx.stroke();
}
function pill(ctx, cx, cy, w, h, fill, stroke) {
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
    if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
    }
    if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}
function chip(ctx, cx, cy, text, { font = '800 30px "Shoor Rounded"', pad = 44, color = GOLD_BRIGHT } = {}) {
    ctx.font = font;
    const w = ctx.measureText(text).width + pad * 2;
    pill(ctx, cx, cy, w, 72, 'rgba(24,3,5,0.42)', GOLD);
    ctx.fillStyle = color;
    ctx.fillText(text, cx, cy + 11);
}
/** cut-out character inside a gold frame */ function portrait(ctx, x, y, size, player, { winner = false, label = '' } = {}) {
    const r = 34;
    roundRect(ctx, x, y, size, size, r);
    ctx.fillStyle = 'rgba(24,3,5,0.55)';
    ctx.fill();
    ctx.lineWidth = winner ? 5 : 2;
    ctx.strokeStyle = winner ? GOLD_BRIGHT : 'rgba(216,178,106,0.55)';
    ctx.stroke();
    const img = player?.image;
    if (img) {
        const box = size - 34;
        const iw = img.width || box;
        const ih = img.height || box;
        const scale = Math.min(box / iw, box / ih);
        const w = iw * scale;
        const h = ih * scale;
        ctx.save();
        roundRect(ctx, x + 7, y + 7, size - 14, size - 14, r - 10);
        ctx.clip();
        ctx.drawImage(img, x + (size - w) / 2, y + size - h - 10, w, h);
        ctx.restore();
    }
    ctx.textAlign = 'center';
    const cx = x + size / 2;
    if (player?.nickname) {
        ctx.fillStyle = CREAM;
        ctx.font = '800 30px "Shoor Rounded"';
        ctx.fillText(player.nickname, cx, y + size + 46);
    }
    if (player?.score !== undefined && player?.score !== null) {
        ctx.fillStyle = CREAM_DIM;
        ctx.font = '700 26px "Shoor Rounded"';
        ctx.fillText(`${faNumber(player.score)} امتیاز`, cx, y + size + 86);
    }
    if (label) {
        ctx.fillStyle = winner ? GOLD_BRIGHT : CREAM_DIM;
        ctx.font = '700 23px "Shoor Rounded"';
        ctx.fillText(label, cx, y + size + 124);
    }
}
function statCell(ctx, x, y, w, h, value, label, accent) {
    roundRect(ctx, x, y, w, h, 22);
    ctx.fillStyle = 'rgba(24,3,5,0.45)';
    ctx.fill();
    goldStroke(ctx, 2, 0.5);
    ctx.textAlign = 'center';
    ctx.fillStyle = accent || CREAM;
    ctx.font = '900 42px "Shoor Rounded"';
    ctx.fillText(value, x + w / 2, y + h / 2 + 4);
    ctx.fillStyle = CREAM_DIM;
    ctx.font = '600 22px Vazirmatn';
    ctx.fillText(label, x + w / 2, y + h - 14);
}
/**
 * the frame has its own footer plaque at the bottom edge; ours is drawn exactly
 * on top of it so the card carries our brand instead of anyone else's.
 */ function brandBadge(ctx, W, H, text) {
    const cy = H - 64;
    const w = 520;
    const h = 112;
    const x = W / 2 - w / 2;
    roundRect(ctx, x, cy - h / 2, w, h, h / 2);
    ctx.fillStyle = 'rgba(22,3,3,0.98)';
    ctx.fill();
    goldStroke(ctx, 3, 0.95);
    ctx.save();
    roundRect(ctx, x + 7, cy - h / 2 + 7, w - 14, h - 14, (h - 14) / 2);
    goldStroke(ctx, 1.2, 0.5);
    ctx.restore();
    /* small diamonds instead of a glyph: identical in every browser */ const diamond = (dx, dy, r)=>{
        ctx.beginPath();
        ctx.moveTo(dx, dy - r);
        ctx.lineTo(dx + r, dy);
        ctx.lineTo(dx, dy + r);
        ctx.lineTo(dx - r, dy);
        ctx.closePath();
        ctx.fillStyle = GOLD;
        ctx.fill();
    };
    diamond(x + 44, cy, 9);
    diamond(x + w - 44, cy, 9);
    ctx.fillStyle = GOLD_BRIGHT;
    ctx.font = '900 30px "Shoor Rounded"';
    ctx.fillText(text, W / 2, cy + 11);
}
function paintRoyalCard(ctx, W, H, payload = {}, assets = {}) {
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    /* ---------------- the supplied frame ---------------- */ if (assets.bg) {
        const bg = assets.bg;
        const scale = Math.max(W / bg.width, H / bg.height);
        const bw = bg.width * scale;
        const bh = bg.height * scale;
        ctx.drawImage(bg, (W - bw) / 2, (H - bh) / 2, bw, bh);
    } else {
        ctx.fillStyle = WINE;
        ctx.fillRect(0, 0, W, H);
    }
    /* a soft veil so text stays readable over the velvet texture */ const veil = ctx.createLinearGradient(0, 0, 0, H);
    veil.addColorStop(0, 'rgba(20,2,4,0.30)');
    veil.addColorStop(0.42, 'rgba(20,2,4,0.46)');
    veil.addColorStop(0.62, 'rgba(20,2,4,0.30)');
    veil.addColorStop(1, 'rgba(20,2,4,0.55)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, W, H);
    const isFamily = payload.mode === 'family' && Array.isArray(payload.ranks) && payload.ranks.length > 0;
    /* ---------------- brand row ----------------
     logo pinned to the right edge, text block clearly to its left —
     the old coordinates put the name/slogan on top of the logo */ const logo = assets.logo;
    let brandTextRight = W - 64;
    if (logo) {
        const box = 62;
        const scale = Math.min(box / logo.width, box / logo.height);
        const lw = logo.width * scale;
        const lh = logo.height * scale;
        ctx.drawImage(logo, W - 64 - lw, 246 - lh / 2, lw, lh);
        brandTextRight = W - 64 - lw - 26;
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = GOLD_BRIGHT;
    ctx.font = '900 44px "Shoor Rounded"';
    ctx.fillText('هفت‌خوان یلدا', brandTextRight, 236);
    ctx.fillStyle = CREAM_DIM;
    ctx.font = '500 25px Vazirmatn';
    ctx.fillText('بازی. یادگیری. رشد', brandTextRight, 276);
    ctx.textAlign = 'center';
    pill(ctx, 236, 246, 300, 58, 'rgba(24,3,5,0.4)', GOLD);
    ctx.fillStyle = CREAM;
    ctx.font = '700 21px "Shoor Rounded"';
    ctx.fillText('شب یلدا ۱۴۰۵', 236, 253);
    /* ---------------- kicker ---------------- */ ctx.fillStyle = GOLD;
    ctx.font = '800 30px "Shoor Rounded"';
    ctx.fillText(isFamily ? 'نتیجهٔ اتاق خانوادگی' : 'کارنامهٔ نبرد', W / 2, 368);
    let inviteY = 1524;
    if (!isFamily) {
        /* ---------------- duelists ---------------- */ const size = 252;
        const gap = 104;
        const myX = W / 2 + gap / 2;
        const opX = W / 2 - gap / 2 - size;
        const y = 396;
        const win = payload.myResult === 'win';
        const draw = payload.myResult === 'draw';
        const lose = payload.myResult === 'loss';
        portrait(ctx, myX, y, size, {
            nickname: payload.me?.nickname || payload.nickname,
            score: payload.me?.score ?? payload.score,
            image: assets.me
        }, {
            winner: win,
            label: win ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده'
        });
        if (payload.opponent?.nickname) {
            portrait(ctx, opX, y, size, {
                ...payload.opponent,
                image: assets.opponent
            }, {
                winner: lose && !draw,
                label: lose && !draw ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده'
            });
        }
        pill(ctx, W / 2, y + size / 2, 88, 88, '#2A0709', GOLD);
        ctx.fillStyle = GOLD_BRIGHT;
        ctx.font = '900 30px "Shoor Rounded"';
        ctx.fillText('VS', W / 2, y + size / 2 + 10);
        /* ---------------- headline ---------------- */ const headline = win ? 'قهرمان کامل!' : draw ? 'نبرد برابر' : lose ? 'کارنامهٔ تو' : 'کارنامهٔ تو';
        ctx.fillStyle = CREAM;
        ctx.font = '900 64px "Shoor Rounded"';
        ctx.fillText(headline, W / 2, 862);
        ctx.fillStyle = CREAM_DIM;
        ctx.font = '500 27px Vazirmatn';
        ctx.fillText(payload.nickname ? `${payload.nickname}، این نبرد از آن تو شد.` : 'نتیجهٔ این نبرد', W / 2, 908);
        /* ---------------- score ---------------- */ ctx.fillStyle = GOLD_BRIGHT;
        ctx.font = '900 130px "Shoor Rounded"';
        ctx.fillText(faNumber(payload.score || 0), W / 2, 1046);
        ctx.fillStyle = CREAM_DIM;
        ctx.font = '600 27px Vazirmatn';
        ctx.fillText('امتیاز', W / 2, 1086);
        /* ---------------- stat cells ---------------- */ const cellW = 220, cellH = 104, cellGap = 24;
        const cellsY = 1110;
        const totalW = cellW * 3 + cellGap * 2;
        const startX = (W - totalW) / 2;
        const stats = [
            [
                faNumber(payload.me?.correct ?? 0),
                'درست',
                GOLD_BRIGHT
            ],
            [
                faNumber(payload.me?.wrong ?? 0),
                'غلط',
                '#E7A0A4'
            ],
            [
                faNumber(payload.me?.unanswered ?? 0),
                'بی‌پاسخ',
                CREAM_DIM
            ]
        ];
        stats.forEach(([v, k, accent], i)=>statCell(ctx, startX + i * (cellW + cellGap), cellsY, cellW, cellH, v, k, accent));
        chip(ctx, W / 2, cellsY + cellH + 62, `عنوان: ${payload.title || 'نوآموز میدان'}`);
    } else {
        /* ---------------- family ranking ---------------- */ let ry = 452;
        payload.ranks.slice(0, 5).forEach((r)=>{
            const first = r.rank === 1;
            roundRect(ctx, 176, ry - 42, W - 352, 84, 24);
            ctx.fillStyle = first ? 'rgba(60,30,6,0.55)' : 'rgba(24,3,5,0.42)';
            ctx.fill();
            ctx.lineWidth = first ? 3 : 2;
            ctx.strokeStyle = first ? GOLD_BRIGHT : 'rgba(216,178,106,0.45)';
            ctx.stroke();
            ctx.textAlign = 'right';
            ctx.fillStyle = first ? GOLD_BRIGHT : CREAM;
            ctx.font = `${first ? 900 : 700} 34px "Shoor Rounded"`;
            ctx.fillText(`${faDigits(r.rank)}. ${r.nickname}`, W - 232, ry + 12);
            ctx.textAlign = 'left';
            ctx.fillStyle = CREAM_DIM;
            ctx.font = '700 28px "Shoor Rounded"';
            ctx.fillText(`${faNumber(r.score)} امتیاز`, 232, ry + 12);
            ctx.textAlign = 'center';
            ry += 104;
        });
        const artSize = payload.ranks.length >= 5 ? 240 : 292;
        const artY = ry + 22;
        portrait(ctx, W / 2 - artSize / 2, artY, artSize, {
            nickname: payload.nickname,
            score: payload.score,
            image: assets.me
        }, {
            winner: true,
            label: 'کارت تو'
        });
        /* the frame's own divider sits at ~1400: the invite block lives below it */ inviteY = 1524;
    }
    /* ---------------- invite ---------------- */ ctx.textAlign = 'center';
    ctx.fillStyle = GOLD;
    ctx.font = '800 32px "Shoor Rounded"';
    ctx.fillText('شب یلدا، وقت قهرمان شدنه!', W / 2, inviteY);
    ctx.fillStyle = CREAM;
    ctx.font = '800 36px "Shoor Rounded"';
    ctx.fillText('بیا رکورد من رو بشکن!', W / 2, inviteY + 66);
    const url = 'luko.ir' // the landing address is always stamped at the bottom
    ;
    ctx.fillStyle = CREAM;
    ctx.font = '700 30px Vazirmatn';
    ctx.fillText(url, W / 2, inviteY + 116);
    brandBadge(ctx, W, H, 'هفت‌خوان یلدا');
    return {
        W,
        H
    };
}
}),"[project]/frontend/lib/share-card.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "paintShareCard",
    ()=>paintShareCard
]);
// lib/share-card.js — draws the result card (1080×1920) in the same light
// red/green language as the app: paper background, white sheet, framed cut-out
// characters, Shoor Rounded titles.
//
// Deliberately framework-free (plain canvas 2D calls) so the very same code can
// be rendered in a test harness and screenshotted outside the browser.
const PAPER = '#F6F3EC';
const SHEET = '#FFFFFF';
const INK = '#1A1B18';
const INK_SOFT = '#7A7568';
const LINE = '#ECE6D8';
const RED = '#C4303F';
const RED_DEEP = '#96202D';
const GREEN = '#1E7A4F';
const MINT = '#E4F1E9';
const AMBER = '#E9A93C';
const FA = '۰۱۲۳۴۵۶۷۸۹';
const faDigits = (v)=>String(v ?? '').replace(/[0-9]/g, (d)=>FA[Number(d)]);
const faNumber = (v)=>faDigits(String(Math.round(Number(v) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '٬'));
/** eight-point star, the app's ornament */ function star(ctx, x, y, r, stroke) {
    ctx.beginPath();
    for(let a = 0; a < 8; a++){
        const ang = Math.PI / 4 * a;
        const x1 = x + Math.cos(ang) * r;
        const y1 = y + Math.sin(ang) * r;
        const ang2 = ang + Math.PI / 8;
        const x2 = x + Math.cos(ang2) * r * 0.42;
        const y2 = y + Math.sin(ang2) * r * 0.42;
        if (a === 0) ctx.moveTo(x1, y1);
        else ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
    }
    ctx.closePath();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.5;
    ctx.stroke();
}
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}
function pill(ctx, cx, cy, w, h, fill, stroke) {
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
    if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
    }
    if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}
function chip(ctx, cx, cy, text, { fill = MINT, color = GREEN, font = '800 30px "Shoor Rounded"', pad = 46 } = {}) {
    ctx.font = font;
    const w = ctx.measureText(text).width + pad * 2;
    pill(ctx, cx, cy, w, 74, fill, null);
    ctx.fillStyle = color;
    ctx.fillText(text, cx, cy + 11);
}
/** a cut-out character inside a visible frame — same idea as the result sheet */ function duelist(ctx, x, y, size, player, { winner = false, label = '' } = {}) {
    const r = 44;
    roundRect(ctx, x, y, size, size, r);
    ctx.fillStyle = '#FFFDF8';
    ctx.fill();
    ctx.lineWidth = winner ? 5 : 2;
    ctx.strokeStyle = winner ? GREEN : LINE;
    ctx.stroke();
    const img = player?.image;
    if (img) {
        const box = size - 40;
        const iw = img.width || box;
        const ih = img.height || box;
        const scale = Math.min(box / iw, box / ih);
        const w = iw * scale;
        const h = ih * scale;
        ctx.save();
        roundRect(ctx, x + 8, y + 8, size - 16, size - 16, r - 12);
        ctx.clip();
        ctx.drawImage(img, x + (size - w) / 2, y + size - h - 12, w, h);
        ctx.restore();
    }
    ctx.textAlign = 'center';
    const cx = x + size / 2;
    if (player?.nickname) {
        ctx.fillStyle = INK;
        ctx.font = '800 32px "Shoor Rounded"';
        ctx.fillText(player.nickname, cx, y + size + 52);
    }
    if (player?.score !== undefined && player?.score !== null) {
        ctx.fillStyle = INK_SOFT;
        ctx.font = '700 30px "Shoor Rounded"';
        ctx.fillText(`${faNumber(player.score)} امتیاز`, cx, y + size + 96);
    }
    if (label) {
        ctx.fillStyle = winner ? GREEN : INK_SOFT;
        ctx.font = '700 24px "Shoor Rounded"';
        ctx.fillText(label, cx, y + size + 136);
    }
}
function statCell(ctx, x, y, w, h, value, label, accent) {
    roundRect(ctx, x, y, w, h, 26);
    ctx.fillStyle = '#FFFDF8';
    ctx.fill();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = accent || INK;
    ctx.font = '900 46px "Shoor Rounded"';
    ctx.fillText(value, x + w / 2, y + 58);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '600 24px Vazirmatn';
    ctx.fillText(label, x + w / 2, y + 94);
}
function paintShareCard(ctx, W, H, payload = {}, assets = {}) {
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    /* ---------------- background ---------------- */ ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, W, H);
    const top = ctx.createLinearGradient(0, 0, 0, H * 0.5);
    top.addColorStop(0, '#FBEDE9');
    top.addColorStop(1, 'rgba(246,243,236,0)');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, W, H * 0.5);
    const spots = [
        [
            120,
            300
        ],
        [
            960,
            220
        ],
        [
            90,
            900
        ],
        [
            1000,
            1020
        ],
        [
            150,
            1640
        ],
        [
            930,
            1620
        ]
    ];
    for (const [x, y] of spots)star(ctx, x, y, 34, 'rgba(196,48,63,0.12)');
    /* ---------------- white sheet ---------------- */ roundRect(ctx, 54, 54, W - 108, H - 108, 56);
    ctx.fillStyle = SHEET;
    ctx.fill();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 2;
    ctx.stroke();
    /* ---------------- brand row ----------------
     logo pinned to the right edge, text block clearly to its left */ const logo = assets.logo;
    let brandTextRight = W - 56;
    if (logo) {
        const box = 70;
        const scale = Math.min(box / logo.width, box / logo.height);
        const lw = logo.width * scale;
        const lh = logo.height * scale;
        ctx.drawImage(logo, W - 56 - lw, 148 - lh / 2, lw, lh);
        brandTextRight = W - 56 - lw - 24;
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = INK;
    ctx.font = '900 44px "Shoor Rounded"';
    ctx.fillText('هفت‌خوان یلدا', brandTextRight, 150);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '500 26px Vazirmatn';
    ctx.fillText('بازی. یادگیری. رشد', brandTextRight, 190);
    ctx.textAlign = 'center';
    pill(ctx, 232, 158, 250, 66, PAPER, LINE);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '700 24px "Shoor Rounded"';
    ctx.fillText('شب یلدا ۱۴۰۵', 232, 167);
    ctx.fillStyle = 'rgba(122,117,104,0.35)';
    ctx.fillRect(120, 240, W - 240, 2);
    /* ---------------- kicker ---------------- */ ctx.fillStyle = GREEN;
    ctx.font = '800 30px "Shoor Rounded"';
    ctx.fillText(payload.mode === 'family' ? 'نتیجهٔ اتاق خانوادگی' : 'کارنامهٔ نبرد', W / 2, 316);
    const isFamily = payload.mode === 'family' && Array.isArray(payload.ranks) && payload.ranks.length > 0;
    if (!isFamily) {
        /* ---------------- the two duelists ---------------- */ const size = 300;
        const gap = 120;
        const myX = W / 2 + gap / 2;
        const opX = W / 2 - gap / 2 - size;
        const y = 340;
        const win = payload.myResult === 'win';
        const draw = payload.myResult === 'draw';
        const lose = payload.myResult === 'loss';
        duelist(ctx, myX, y, size, {
            nickname: payload.me?.nickname || payload.nickname,
            score: payload.me?.score ?? payload.score,
            image: assets.me
        }, {
            winner: win,
            label: win ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده'
        });
        if (payload.opponent?.nickname) {
            duelist(ctx, opX, y, size, {
                nickname: payload.opponent.nickname,
                score: payload.opponent.score,
                image: assets.opponent
            }, {
                winner: lose && !draw,
                label: lose && !draw ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده'
            });
        }
        pill(ctx, W / 2, y + size / 2, 96, 96, INK, null);
        ctx.fillStyle = '#fff';
        ctx.font = '900 32px "Shoor Rounded"';
        ctx.fillText('VS', W / 2, y + size / 2 + 11);
    } else {
        /* ---------------- family ranking ---------------- */ let ry = 400;
        payload.ranks.slice(0, 5).forEach((r)=>{
            const first = r.rank === 1;
            roundRect(ctx, 150, ry - 44, W - 300, 88, 26);
            ctx.fillStyle = first ? '#FDF3DF' : '#FFFDF8';
            ctx.fill();
            ctx.strokeStyle = first ? AMBER : LINE;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.textAlign = 'right';
            ctx.fillStyle = first ? '#8A5B14' : INK;
            ctx.font = `${first ? 900 : 700} 34px "Shoor Rounded"`;
            ctx.fillText(`${faDigits(r.rank)}. ${r.nickname}`, W - 210, ry + 12);
            ctx.textAlign = 'left';
            ctx.fillStyle = INK_SOFT;
            ctx.font = '700 30px "Shoor Rounded"';
            ctx.fillText(`${faNumber(r.score)} امتیاز`, 210, ry + 12);
            ctx.textAlign = 'center';
            ry += 108;
        });
    }
    /* ---------------- headline ---------------- */ const win = payload.myResult === 'win';
    const draw = payload.myResult === 'draw';
    const lose = payload.myResult === 'loss';
    const title = isFamily ? 'اتاق خانوادگی' : win ? 'قهرمان کامل!' : draw ? 'نبرد برابر' : lose ? 'کارنامهٔ تو' : 'کارنامهٔ تو';
    const sub = isFamily ? 'رتبه‌های نهایی این شب یلدا' : win ? `${payload.me?.nickname || payload.nickname || 'پهلوان'} جان، این نبرد از آنِ تو شد.` : draw ? 'دو پهلوان هم‌سنگ بودید؛ امتیازها نصف شد.' : 'پهلوان واقعی از شکست نمی‌ترسد؛ دوباره برخیز!';
    const rowsEnd = 400 + Math.min(payload.ranks?.length || 0, 5) * 108;
    const headY = isFamily ? rowsEnd + 60 : 880;
    if (!isFamily) {
        ctx.fillStyle = INK;
        ctx.font = '900 68px "Shoor Rounded"';
        ctx.fillText(title, W / 2, headY);
        ctx.fillStyle = INK_SOFT;
        ctx.font = '500 30px Vazirmatn';
        ctx.fillText(sub, W / 2, headY + 58);
    }
    /* ---------------- score + stats ---------------- */ if (!isFamily) {
        ctx.fillStyle = RED_DEEP;
        ctx.font = '900 150px "Shoor Rounded"';
        ctx.fillText(faNumber(payload.score || 0), W / 2, headY + 230);
        ctx.fillStyle = INK_SOFT;
        ctx.font = '600 30px Vazirmatn';
        ctx.fillText('امتیاز', W / 2, headY + 276);
        const cellsY = headY + 316;
        const cellW = 240, cellH = 116, gap = 24;
        const totalW = cellW * 3 + gap * 2;
        const startX = (W - totalW) / 2;
        const me = payload.me || {};
        statCell(ctx, startX, cellsY, cellW, cellH, faDigits(me.correct ?? 0), 'درست', GREEN);
        statCell(ctx, startX + cellW + gap, cellsY, cellW, cellH, faDigits(me.wrong ?? 0), 'غلط', RED);
        statCell(ctx, startX + (cellW + gap) * 2, cellsY, cellW, cellH, faDigits(me.unanswered ?? 0), 'بی‌پاسخ');
        chip(ctx, W / 2, cellsY + cellH + 66, `عنوان: ${payload.title || 'نوآموز میدان'}`, {
            fill: '#FDF3DF',
            color: '#8A5B14'
        });
    }
    /* family: the host's own character sits under the table */ let familyArtEnd = headY;
    if (isFamily) {
        const size = (payload.ranks?.length || 0) >= 5 ? 244 : 288;
        const artY = headY + 8;
        duelist(ctx, W / 2 - size / 2, artY, size, {
            nickname: payload.nickname,
            score: payload.score,
            image: assets.me
        }, {
            winner: true,
            label: 'کارت تو'
        });
        familyArtEnd = artY + size + 170;
    }
    /* ---------------- campaign line ---------------- */ const inviteY = isFamily ? familyArtEnd + 40 : 1470;
    ctx.fillStyle = AMBER;
    ctx.font = '800 34px "Shoor Rounded"';
    ctx.fillText('شب یلدا، وقت قهرمان شدنه!', W / 2, inviteY);
    /* ---------------- invite + url ---------------- */ ctx.fillStyle = INK;
    ctx.font = '800 38px "Shoor Rounded"';
    ctx.fillText('بیا رکورد من رو بشکن!', W / 2, inviteY + 78);
    const url = 'luko.ir' // the landing address is always stamped at the bottom
    ;
    ctx.fillStyle = INK_SOFT;
    ctx.font = '700 30px Vazirmatn';
    ctx.fillText(url, W / 2, inviteY + 134);
    /* ---------------- footer ---------------- */ ctx.fillStyle = LINE;
    ctx.fillRect(200, 1656, W - 400, 2);
    if (logo) {
        const box = 44;
        const scale = Math.min(box / logo.width, box / logo.height);
        const lw = logo.width * scale;
        const lh = logo.height * scale;
        ctx.drawImage(logo, W / 2 - lw / 2, 1704, lw, lh);
    }
    ctx.fillStyle = RED_DEEP;
    ctx.font = '900 40px "Shoor Rounded"';
    ctx.fillText('هفت‌خوان یلدا', W / 2, 1798);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '500 26px Vazirmatn';
    ctx.fillText('بازی. یادگیری. رشد', W / 2, 1838);
    return {
        W,
        H
    };
}
}),"[project]/frontend/lib/site.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isLocalHost",
    ()=>isLocalHost,
    "siteUrl",
    ()=>siteUrl
]);
'use client';
// lib/site.js — the public address that goes onto shared cards.
// Local development (localhost / 127.0.0.1) is never printed: a card that says
// "localhost:3000" is useless to whoever receives it.
const LOCAL = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/i;
const isLocalHost = (host)=>!host || LOCAL.test(String(host).replace(/^https?:\/\//, '').replace(/\/$/, ''));
function siteUrl(serverUrl = '') {
    const env = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
    if (env) return env.replace(/\/+$/, '');
    const given = String(serverUrl || '').replace(/\/+$/, '');
    if (given && !isLocalHost(given)) return given;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return '';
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
})]})(),"[externals]/assert [external] (assert, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),"[externals]/buffer [external] (buffer, cjs)",((__turbopack_context__, module, exports) => {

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

//# sourceMappingURL=%5Broot-of-the-server%5D__0gq2o2xejar8-._.js.map