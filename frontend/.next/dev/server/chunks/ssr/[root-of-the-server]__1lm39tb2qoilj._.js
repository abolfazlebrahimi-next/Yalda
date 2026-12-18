module.exports=[(()=>{"use strict";return["[project]/frontend/app/duel/page.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DuelPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// app/duel/page.jsx — نبرد تن‌به‌تن: matchmaking queue → synchronized battle → result
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/socket.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/ui.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/art.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ShareCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/ShareCard.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$LeadForm$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/LeadForm.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$result$2d$sheet$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/result-sheet.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/identity.js [app-ssr] (ecmascript)");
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
;
;
const LETTERS = [
    'الف',
    'ب',
    'ج',
    'د'
];
const TIPS = [
    'پاداش سرعت: سریع‌تر پاسخ بدهی، تا ۳۰ امتیاز اضافه می‌گیری.',
    'رستم برای نجات کی‌کاووس، راه هفت‌خوان را در پیش گرفت.',
    'در هر نبرد ۱۰ پرسش مشترک بین تو و حریفت آمده است.',
    'اگر به سؤالی پاسخ ندهی، آن سؤال بدون امتیاز ثبت می‌شود.',
    'سیمرغ پرنده‌ای افسانه‌ای بود که زال را در کوهستان بزرگ کرد.',
    'رتبه‌بندی جهانی با امتیاز Elo به‌روز می‌شود؛ پیروزی‌ها مهم‌تر از هر چیزند.'
];
function DuelPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { emit, connected, resume, offsetRef, replaced } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSession"])();
    const [nickname, setNickname] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('loading') // loading | nickname | queued | battle | result | aborted | timeout
    ;
    const [match, setMatch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null) // duel:state
    ;
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null) // duel:finished
    ;
    const [tipIdx, setTipIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [rematchReq, setRematchReq] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [rematchSent, setRematchSent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [shareOpen, setShareOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [queueHint, setQueueHint] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const selectedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // load identity
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
        if (id.nickname) setNickname(id.nickname);
        else setView('nickname');
    }, []);
    // rotating tips while waiting
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const t = setInterval(()=>setTipIdx((i)=>(i + 1) % TIPS.length), 4200);
        return ()=>clearInterval(t);
    }, []);
    // auto-join queue once we have a nickname and a live socket
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!connected || !nickname) return;
        if (view !== 'loading') return;
        if (resume.matchId) {
            setView('battle');
            return;
        }
        // show previous unfinished result screen on refresh instead of silently re-queueing
        try {
            const last = sessionStorage.getItem('duel_last_result');
            if (last) {
                setResult(JSON.parse(last));
                setView('result');
                return;
            }
        } catch  {}
        emit('duel:queue:join', null, (ack)=>{
            if (ack?.ok) {
                if (ack.code === 'already' || ack.code === 'queued') setView('queued');
                else if (ack.code === 'in_match') setView('battle');
            } else {
                setQueueHint(ack?.message || 'ورود به صف ممکن نشد.');
                setView('timeout');
            }
        });
    }, [
        connected,
        nickname,
        view,
        resume.matchId
    ]);
    // socket events
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSocket"])();
        const onState = (s)=>{
            if (!s || s.kind !== 'duel') return;
            setMatch(s);
            selectedRef.current = s.myOption;
            setView((v)=>v === 'result' || v === 'aborted' || v === 'timeout' ? v : 'battle');
            setRematchReq(null);
            if (s.phase === 'reveal' && s.myPoints > 0) setToast({
                id: Date.now(),
                text: `+${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(s.myPoints)}`
            });
        };
        const onMatched = ()=>{
            setView('battle');
            try {
                sessionStorage.removeItem('duel_last_result');
            } catch  {}
        };
        const onFinished = (p)=>{
            setResult(p);
            try {
                sessionStorage.setItem('duel_last_result', JSON.stringify(p));
            } catch  {}
            setView('result');
            setRematchSent(false);
        };
        const onAborted = ()=>setView('aborted');
        const onTimeout = ()=>{
            setView('timeout');
            setQueueHint('چندی در صف ماندی و حریفی نیامد؛ دوباره تلاش کن.');
        };
        const onRematchReq = (p)=>setRematchReq(p?.from || 'حریف');
        socket.on('duel:state', onState);
        socket.on('duel:matched', onMatched);
        socket.on('duel:finished', onFinished);
        socket.on('duel:aborted', onAborted);
        socket.on('duel:queue_timeout', onTimeout);
        socket.on('duel:rematch_request', onRematchReq);
        socket.on('duel:opponent_disconnected', ()=>{});
        return ()=>{
            socket.off('duel:state', onState);
            socket.off('duel:matched', onMatched);
            socket.off('duel:finished', onFinished);
            socket.off('duel:aborted', onAborted);
            socket.off('duel:queue_timeout', onTimeout);
            socket.off('duel:rematch_request', onRematchReq);
        };
    }, []);
    // toast cleanup
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!toast) return;
        const t = setTimeout(()=>setToast(null), 1400);
        return ()=>clearTimeout(t);
    }, [
        toast
    ]);
    const answer = (option)=>{
        if (!match || match.phase !== 'question') return;
        if (selectedRef.current !== null && selectedRef.current !== undefined) return;
        selectedRef.current = option;
        setMatch((m)=>m ? {
                ...m,
                myOption: option
            } : m);
        emit('duel:answer', {
            matchId: match.matchId,
            questionId: match.question.id,
            option
        }, (ack)=>{
            if (!ack?.ok && ack?.code === 'duplicate') selectedRef.current = match.myOption;
        });
    };
    const requestRematch = ()=>{
        setRematchSent(true);
        emit('duel:rematch', null, (ack)=>{
            if (!ack?.ok) {
                setRematchSent(false);
                setQueueHint(ack?.message || '');
            }
        });
    };
    const cancelQueue = ()=>{
        emit('duel:queue:cancel', null, ()=>router.push('/'));
    };
    const sharePayload = result ? {
        mode: 'duel',
        nickname: result.me?.nickname,
        score: result.me?.score,
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["heroTitle"])(result.me?.score || 0),
        url: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : ''
    } : null;
    if (replaced) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TopBar"], {}, void 0, false, {
                    fileName: "[project]/frontend/app/duel/page.jsx",
                    lineNumber: 153,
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
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 155,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "subtitle",
                            children: "هر قهرمان فقط در یک میدان می‌تواند باشد. این تب از بازی خارج شد."
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 156,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "btn btn-ghost mt-12",
                            onClick: ()=>window.location.reload(),
                            children: "برگشت به این تب"
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 157,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/duel/page.jsx",
                    lineNumber: 154,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/duel/page.jsx",
            lineNumber: 152,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TopBar"], {}, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            toast && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pts-toast",
                children: toast.text
            }, toast.id, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 166,
                columnNumber: 17
            }, this),
            view === 'loading' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "matchmaking",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "orbit",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "orbit-ring"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 171,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pome",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WatermelonSlice"], {
                                    size: 110
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/duel/page.jsx",
                                    lineNumber: 172,
                                    columnNumber: 35
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 172,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: "در حال اتصال به میدان نبرد…"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 174,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 169,
                columnNumber: 9
            }, this),
            view === 'nickname' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NicknameGuard"], {
                title: "آماده نبرد تن‌به‌تنی؟",
                description: "برای ورود به میدان، یک لقب حماسی برای خودت انتخاب کن.",
                onDone: (v)=>{
                    setNickname(v);
                    setView('loading');
                },
                confirmLabel: "ورود به صف نبرد"
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 179,
                columnNumber: 9
            }, this),
            view === 'queued' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "matchmaking",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "orbit",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "orbit-ring"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 190,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pome",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WatermelonSlice"], {
                                    size: 120
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/duel/page.jsx",
                                    lineNumber: 191,
                                    columnNumber: 35
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 191,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 189,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "h-display h-gold",
                        style: {
                            fontSize: 24
                        },
                        children: "در جست‌وجوی حریف شایسته…"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 193,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: [
                            nickname,
                            " جان، شمشیرت را تیز کن؛ به‌محض پیدا شدن حریف واقعی، نبرد آغاز می‌شود."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 194,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "tips-box",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "tip-line",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Star8"], {}, void 0, false, {
                                    fileName: "[project]/frontend/app/duel/page.jsx",
                                    lineNumber: 196,
                                    columnNumber: 37
                                }, this),
                                " ",
                                TIPS[tipIdx]
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 196,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this),
                    queueHint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "hint",
                        children: queueHint
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 198,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-ghost btn-block mt-16",
                        onClick: cancelQueue,
                        children: "لغو جست‌وجو و بازگشت"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 199,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 188,
                columnNumber: 9
            }, this),
            view === 'timeout' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ornate center-text mt-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WatermelonSlice"], {
                        size: 80
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 205,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "h-display h-gold",
                        style: {
                            fontSize: 20
                        },
                        children: "هنوز حریفی نیامده"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 206,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: queueHint || 'میدان کمی خلوت است؛ کمی بعد دوباره تلاش کن یا دوستانت را دعوت کن.'
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 207,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col mt-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-gold btn-block",
                                onClick: ()=>{
                                    setView('loading');
                                    setQueueHint('');
                                },
                                children: "تلاش دوباره"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 209,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "btn btn-ghost btn-block",
                                href: "/",
                                children: "بازگشت به خانه"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 210,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 208,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 204,
                columnNumber: 9
            }, this),
            view === 'battle' && match && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(BattleView, {
                match: match,
                offsetRef: offsetRef,
                onAnswer: answer
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 215,
                columnNumber: 38
            }, this),
            view === 'battle' && !match && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "matchmaking",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "orbit",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "orbit-ring"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 219,
                                columnNumber: 34
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pome",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WatermelonSlice"], {
                                    size: 110
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/duel/page.jsx",
                                    lineNumber: 219,
                                    columnNumber: 86
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 219,
                                columnNumber: 64
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 219,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: "حریف پیدا شد! در حال آماده‌سازی میدان…"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 220,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 218,
                columnNumber: 9
            }, this),
            view === 'aborted' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ornate center-text mt-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SwordsIcon"], {
                        size: 64
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 226,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "h-display h-gold",
                        style: {
                            fontSize: 20
                        },
                        children: "نبرد لغو شد"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 227,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: "حریف میدان را ترک کرد و نبرد نیمه‌کاره ماند. هیچ امتیازی از تو کم نشد."
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 228,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col mt-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-gold btn-block",
                                onClick: ()=>{
                                    setResult(null);
                                    setMatch(null);
                                    try {
                                        sessionStorage.removeItem('duel_last_result');
                                    } catch  {}
                                    ;
                                    setView('loading');
                                },
                                children: "نبرد تازه"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 230,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "btn btn-ghost btn-block",
                                href: "/",
                                children: "بازگشت به خانه"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 231,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 229,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 225,
                columnNumber: 9
            }, this),
            view === 'result' && result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ResultView, {
                result: result,
                nickname: nickname,
                onRematch: requestRematch,
                rematchSent: rematchSent,
                rematchReq: rematchReq,
                onAcceptRematch: requestRematch,
                onShare: ()=>setShareOpen(true)
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 237,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ShareCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                open: shareOpen,
                onClose: ()=>setShareOpen(false),
                payload: sharePayload
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            view === 'result' && result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$LeadForm$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                nickname: result.me?.nickname || nickname
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 249,
                columnNumber: 39
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 164,
        columnNumber: 5
    }, this);
}
function BattleView({ match, offsetRef, onAnswer }) {
    const { phase, me, opponent, question, index, totalQuestions, phaseEndsAt } = match;
    const showQuestion = phase === 'question' && question;
    const isReveal = phase === 'reveal' && question;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "round-chip",
                    children: [
                        "دور ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(index + 1),
                        " از ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(totalQuestions)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/duel/page.jsx",
                    lineNumber: 260,
                    columnNumber: 35
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 260,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "battle-plaques",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Plaque, {
                        p: me,
                        mine: true
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 263,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vs-badge",
                        children: "VS"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 264,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Plaque, {
                        p: opponent
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 265,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 262,
                columnNumber: 7
            }, this),
            !me.connected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "status-banner warn",
                children: "اتصال تو قطع شده؛ در حال تلاش برای اتصال دوباره…"
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 268,
                columnNumber: 25
            }, this),
            !opponent.connected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "status-banner warn",
                children: "حریف موقتاً از میدان خارج شده؛ اگر برنگردد، نبرد بدون او ادامه می‌یابد."
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 269,
                columnNumber: 31
            }, this),
            opponent.abandoned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "status-banner warn",
                children: "حریف نبرد را ترک کرد. ادامه سؤال‌ها بدون او حساب می‌شود."
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 270,
                columnNumber: 30
            }, this),
            phase === 'intro' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "intro-flash",
                children: [
                    "نبرد شروع می‌شود…",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "big",
                        children: "شمشیرها را بندان!"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 275,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 273,
                columnNumber: 9
            }, this),
            showQuestion && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "question-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "q-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "q-chip",
                                children: question.category
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 282,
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
                                        fileName: "[project]/frontend/app/duel/page.jsx",
                                        lineNumber: 284,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CountdownRing"], {
                                        phaseEndsAt: phaseEndsAt,
                                        offsetRef: offsetRef
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/duel/page.jsx",
                                        lineNumber: 285,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 283,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 281,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "q-text",
                        children: question.question
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 288,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "options",
                        children: question.options.map((opt, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(OptionButton, {
                                text: opt,
                                letter: LETTERS[i],
                                onClick: ()=>onAnswer(i),
                                disabled: match.myOption !== null && match.myOption !== undefined,
                                selected: match.myOption === i,
                                state: "question"
                            }, i, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 291,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 289,
                        columnNumber: 11
                    }, this),
                    match.myOption !== null && match.myOption !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "status-banner ok mt-12",
                        children: "پاسخ تو ثبت شد؛ منتظر پاسخ حریف…"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 303,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 280,
                columnNumber: 9
            }, this),
            isReveal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "question-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "q-meta",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "q-chip",
                                children: question.category
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 311,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "q-chip",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_LABELS"][question.difficulty] || ''
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 312,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 310,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "q-text",
                        children: question.question
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 314,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "options",
                        children: question.options.map((opt, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(OptionButton, {
                                text: opt,
                                letter: LETTERS[i],
                                state: "reveal",
                                correct: i === question.correctIndex,
                                wrong: match.myOption === i && i !== question.correctIndex,
                                dim: match.myOption !== i && i !== question.correctIndex,
                                points: match.myOption === i ? match.myPoints : 0
                            }, i, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 317,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 315,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "explain-box",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "راز میدان:"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 330,
                                columnNumber: 13
                            }, this),
                            " ",
                            question.explanation,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row between mt-8 small",
                                style: {
                                    color: '#7a5020'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "امتیاز تو این دور: ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(match.myPoints || 0)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/duel/page.jsx",
                                                lineNumber: 332,
                                                columnNumber: 40
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/duel/page.jsx",
                                        lineNumber: 332,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "حریف: ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(match.opponentPoints || 0)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/duel/page.jsx",
                                                lineNumber: 333,
                                                columnNumber: 27
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/duel/page.jsx",
                                        lineNumber: 333,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 331,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 329,
                        columnNumber: 11
                    }, this),
                    (match.myOption === null || match.myOption === undefined) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "status-banner warn",
                        children: "به این سؤال پاسخ ندادی!"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 337,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 309,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 259,
        columnNumber: 5
    }, this);
}
function OptionButton({ text, letter, onClick, disabled, selected, state, correct, wrong, dim, points }) {
    const cls = [
        'option'
    ];
    if (state === 'question' && selected) cls.push('selected');
    if (state === 'reveal') {
        if (correct) cls.push('correct');
        else if (wrong) cls.push('wrong');
        else if (dim) cls.push('dim');
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: cls.join(' '),
        onClick: onClick,
        disabled: disabled,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "letter",
                children: letter
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 355,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    flex: 1
                },
                children: text
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 356,
                columnNumber: 7
            }, this),
            points > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pts-badge",
                children: [
                    "+",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(points)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 357,
                columnNumber: 22
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 354,
        columnNumber: 5
    }, this);
}
function Plaque({ p, mine }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `plaque ${p.connected === false ? 'offline' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `avatar ${mine ? '' : 'gold'}`,
                children: (p.nickname || '؟').slice(0, 1)
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 365,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "nick",
                children: p.nickname
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 366,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "score",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(p.score)
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 367,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "meta",
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(p.correct),
                    " درست ",
                    p.answered ? '• پاسخ داد' : p.abandoned ? '• ترک میدان' : ''
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 368,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 364,
        columnNumber: 5
    }, this);
}
function ResultView({ result, nickname, onRematch, rematchSent, rematchReq, onAcceptRematch, onShare }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            result.myResult === 'win' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Confetti"], {}, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 378,
                columnNumber: 37
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$result$2d$sheet$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResultSheet"], {
                me: result.me,
                opponent: result.opponent,
                myResult: result.myResult,
                durationMs: result.durationMs,
                newLeaderboardRank: result.newLeaderboardRank,
                rematchReq: rematchReq,
                rematchSent: rematchSent,
                onRematch: onRematch,
                onAcceptRematch: onAcceptRematch,
                onShare: onShare,
                heroTitle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["heroTitle"])(result.me?.score || 0)
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 379,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 377,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/components/LeadForm.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LeadForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// components/LeadForm.jsx — optional parent-oriented lead capture (phone + explicit consent)
// Child privacy: collects only a parent phone number, consent is separate & optional.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/api.js [app-ssr] (ecmascript)");
'use client';
;
;
;
function LeadForm({ nickname }) {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [phone, setPhone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [consent, setConsent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        loading: false,
        error: '',
        ok: false,
        message: ''
    });
    const submit = async ()=>{
        setState({
            loading: true,
            error: '',
            ok: false,
            message: ''
        });
        try {
            const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["submitLead"])({
                phone,
                consent,
                nickname
            });
            if (res.ok) {
                setState({
                    loading: false,
                    error: '',
                    ok: true,
                    message: res.message
                });
            } else {
                setState({
                    loading: false,
                    error: res.error || 'ثبت نشد؛ دوباره تلاش کنید.',
                    ok: false,
                    message: ''
                });
            }
        } catch (e) {
            setState({
                loading: false,
                error: e.message || 'ثبت نشد؛ دوباره تلاش کنید.',
                ok: false,
                message: ''
            });
        }
    };
    if (!open) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "btn btn-ghost btn-block mt-12",
            onClick: ()=>setOpen(true),
            children: "کارنامه قهرمانی و هدیه یلدایی خانواده‌ات رو دریافت کن!"
        }, void 0, false, {
            fileName: "[project]/frontend/components/LeadForm.jsx",
            lineNumber: 29,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card-soft mt-12 fade-up",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "field-label",
                children: "کارنامه قهرمانی و هدیه یلدایی خانواده‌ات رو دریافت کن!"
            }, void 0, false, {
                fileName: "[project]/frontend/components/LeadForm.jsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            state.ok ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "success-text",
                children: state.message
            }, void 0, false, {
                fileName: "[project]/frontend/components/LeadForm.jsx",
                lineNumber: 39,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: "input",
                        inputMode: "tel",
                        dir: "ltr",
                        style: {
                            textAlign: 'center'
                        },
                        placeholder: "۰۹۱۲ ـــ ـــ ـــ",
                        maxLength: 14,
                        value: phone,
                        onChange: (e)=>setPhone(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/LeadForm.jsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "consent-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: consent,
                                onChange: (e)=>setConsent(e.target.checked)
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/LeadForm.jsx",
                                lineNumber: 53,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "اجازه می‌دهم لوکو برای برنامه‌های آموزشی و اطلاع‌رسانی هدیه‌ها با من تماس بگیرد. (اختیاری و کاملاً جدا از بازی)"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/LeadForm.jsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/components/LeadForm.jsx",
                        lineNumber: 52,
                        columnNumber: 11
                    }, this),
                    state.error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "error-text",
                        children: state.error
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/LeadForm.jsx",
                        lineNumber: 56,
                        columnNumber: 27
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row mt-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-gold",
                                style: {
                                    flex: 1
                                },
                                onClick: submit,
                                disabled: state.loading || !phone.trim(),
                                children: state.loading ? 'در حال ثبت…' : 'ثبت شماره والد/مادر'
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/LeadForm.jsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-ghost",
                                onClick: ()=>setOpen(false),
                                children: "بستن"
                            }, void 0, false, {
                                fileName: "[project]/frontend/components/LeadForm.jsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/components/LeadForm.jsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "hint mt-8",
                        style: {
                            fontSize: 11
                        },
                        children: "برای دریافت کارنامه فقط شماره والد لازم است؛ بازی بدون این مرحله هم کاملاً فعال است."
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/LeadForm.jsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/components/LeadForm.jsx",
                lineNumber: 41,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/LeadForm.jsx",
        lineNumber: 36,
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
'use client';
;
;
;
async function drawCard(payload) {
    await document.fonts.load('900 72px Vazirmatn').catch(()=>{});
    await document.fonts.ready;
    const W = 1080, H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.direction = 'rtl';
    // background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#45101D');
    bg.addColorStop(0.5, '#2B0911');
    bg.addColorStop(1, '#57121F');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    // red glow corners
    const glow = ctx.createRadialGradient(W * 0.85, 120, 40, W * 0.85, 120, 700);
    glow.addColorStop(0, 'rgba(214,40,66,0.5)');
    glow.addColorStop(1, 'rgba(214,40,66,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    // scattered 8-point stars pattern
    ctx.strokeStyle = 'rgba(231,184,91,0.16)';
    ctx.lineWidth = 3;
    for(let i = 0; i < 14; i++){
        const x = (i % 2 ? 140 : 940) + (Math.floor(i / 2) % 2 === 0 ? -60 : 60);
        const y = 240 + i * 118;
        star(ctx, x, y, 26);
    }
    // gold frame
    ctx.strokeStyle = '#E7B85B';
    ctx.lineWidth = 6;
    roundRect(ctx, 36, 36, W - 72, H - 72, 44);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(231,184,91,0.4)';
    ctx.lineWidth = 2;
    roundRect(ctx, 56, 56, W - 112, H - 112, 32);
    ctx.stroke();
    ctx.textAlign = 'center';
    // campaign heading
    ctx.fillStyle = '#F5D9A0';
    ctx.font = '700 44px Vazirmatn';
    ctx.fillText('شب یلدا، وقت قهرمان شدنه!', W / 2, 210);
    // title
    const g = ctx.createLinearGradient(0, 250, 0, 380);
    g.addColorStop(0, '#F8E2B0');
    g.addColorStop(0.6, '#E7B85B');
    g.addColorStop(1, '#C9963F');
    ctx.fillStyle = g;
    ctx.font = '900 96px Vazirmatn';
    ctx.fillText('شاهنامه‌باز', W / 2, 350);
    ctx.font = '700 40px Vazirmatn';
    ctx.fillStyle = 'rgba(255,243,222,0.75)';
    ctx.fillText('نبرد قهرمانان', W / 2, 410);
    // pomegranate emblem
    drawPome(ctx, W / 2, 560, 130);
    // body text
    let y = 790;
    ctx.fillStyle = '#FFF3DE';
    ctx.font = '700 46px Vazirmatn';
    if (payload.mode === 'family' && payload.ranks?.length) {
        ctx.fillText('نبرد خانوادگی به پایان رسید!', W / 2, y);
        y += 90;
        ctx.font = '800 44px Vazirmatn';
        const top = payload.ranks.slice(0, 5);
        top.forEach((r)=>{
            ctx.fillStyle = r.rank === 1 ? '#E7B85B' : 'rgba(255,243,222,0.92)';
            ctx.font = `${r.rank === 1 ? 900 : 700} ${r.rank === 1 ? 52 : 46}px Vazirmatn`;
            ctx.fillText(`${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(r.rank)}. ${r.nickname} — ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(r.score)} امتیاز`, W / 2, y);
            y += 84;
        });
        if (payload.nickname) {
            y += 6;
            ctx.fillStyle = 'rgba(255,243,222,0.8)';
            ctx.font = '700 40px Vazirmatn';
            ctx.fillText(`کارت میزبان: ${payload.nickname}`, W / 2, y);
        }
    } else {
        ctx.fillText(`من در نبرد شاهنامه‌باز شرکت کردم!`, W / 2, y);
        y += 110;
        // title chip
        ctx.fillStyle = 'rgba(231,184,91,0.14)';
        roundRect(ctx, W / 2 - 330, y - 56, 660, 92, 24);
        ctx.fill();
        ctx.strokeStyle = '#E7B85B';
        ctx.lineWidth = 3;
        roundRect(ctx, W / 2 - 330, y - 56, 660, 92, 24);
        ctx.stroke();
        ctx.fillStyle = '#F5D9A0';
        ctx.font = '900 52px Vazirmatn';
        ctx.fillText(`🏆 عنوان: ${payload.title || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["heroTitle"])(payload.score || 0)}`, W / 2, y + 10);
        y += 130;
        ctx.fillStyle = '#FFF3DE';
        ctx.font = '900 72px Vazirmatn';
        ctx.fillText(`⚔️ امتیاز: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(payload.score || 0)}`, W / 2, y);
        y += 100;
        ctx.fillStyle = 'rgba(255,243,222,0.85)';
        ctx.font = '700 44px Vazirmatn';
        ctx.fillText(payload.nickname ? `پهلوان: ${payload.nickname}` : '🔥 حالا نوبت توئه!', W / 2, y);
        y += 80;
        ctx.fillText('بیا رکورد من رو بشکن!', W / 2, y);
    }
    // campaign url
    const url = payload.url || '';
    if (url) {
        ctx.fillStyle = 'rgba(255,243,222,0.6)';
        ctx.font = '600 36px Vazirmatn';
        ctx.fillText(url.replace(/^https?:\/\//, ''), W / 2, 1580);
    }
    // LUKO signature
    ctx.strokeStyle = 'rgba(231,184,91,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(340, 1660);
    ctx.lineTo(W - 340, 1660);
    ctx.stroke();
    ctx.fillStyle = '#E7B85B';
    ctx.font = '900 56px Vazirmatn';
    ctx.fillText('L U K O | لوکو', W / 2, 1745);
    ctx.fillStyle = 'rgba(255,243,222,0.75)';
    ctx.font = '700 38px Vazirmatn';
    ctx.fillText('بازی. یادگیری. رشد', W / 2, 1800);
    return canvas.toDataURL('image/png');
}
function star(ctx, x, y, r) {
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
function drawPome(ctx, cx, cy, r) {
    // crown
    ctx.fillStyle = '#C9963F';
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy - r * 0.78);
    ctx.lineTo(cx - 14, cy - r * 1.18);
    ctx.lineTo(cx - 6, cy - r * 0.9);
    ctx.lineTo(cx, cy - r * 1.26);
    ctx.lineTo(cx + 6, cy - r * 0.9);
    ctx.lineTo(cx + 14, cy - r * 1.18);
    ctx.lineTo(cx + 22, cy - r * 0.78);
    ctx.closePath();
    ctx.fill();
    // body
    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r);
    g.addColorStop(0, '#F0506A');
    g.addColorStop(0.55, '#D62842');
    g.addColorStop(1, '#741629');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.92, r * 0.86, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#E7B85B';
    ctx.lineWidth = 5;
    ctx.stroke();
    // seeds
    ctx.fillStyle = '#E4495C';
    ctx.strokeStyle = 'rgba(255,243,222,0.7)';
    ctx.lineWidth = 2;
    const pts = [
        [
            0,
            -0.28
        ],
        [
            -0.3,
            -0.05
        ],
        [
            0.3,
            -0.05
        ],
        [
            -0.16,
            0.22
        ],
        [
            0.16,
            0.22
        ],
        [
            0,
            0.48
        ],
        [
            -0.44,
            0.26
        ],
        [
            0.44,
            0.26
        ]
    ];
    for (const [dx, dy] of pts){
        ctx.beginPath();
        ctx.ellipse(cx + dx * r, cy + dy * r, r * 0.13, r * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
}
function ShareCard({ open, onClose, payload }) {
    const [imgUrl, setImgUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const text = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>payload ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shareText"])(payload) : '', [
        payload
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (open && payload && !imgUrl) {
            setBusy(true);
            drawCard(payload).then((u)=>{
                setImgUrl(u);
                setBusy(false);
            }).catch(()=>setBusy(false));
        }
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
                ], 'shahnameh-baz.png', {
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
        a.download = 'shahnameh-baz-result.png';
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
                            children: "کارت نتیجه یلدایی"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/ShareCard.jsx",
                            lineNumber: 245,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "btn btn-ghost btn-sm",
                            onClick: onClose,
                            children: "بستن"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/ShareCard.jsx",
                            lineNumber: 246,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/ShareCard.jsx",
                    lineNumber: 244,
                    columnNumber: 9
                }, this),
                busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "hint center-text",
                    children: "در حال آماده‌سازی کارت…"
                }, void 0, false, {
                    fileName: "[project]/frontend/components/ShareCard.jsx",
                    lineNumber: 248,
                    columnNumber: 18
                }, this),
                imgUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    className: "share-img",
                    src: imgUrl,
                    alt: "کارت نتیجه شاهنامه‌باز"
                }, void 0, false, {
                    fileName: "[project]/frontend/components/ShareCard.jsx",
                    lineNumber: 249,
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
                            lineNumber: 251,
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
                                    lineNumber: 253,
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
                                    lineNumber: 254,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/ShareCard.jsx",
                            lineNumber: 252,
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
                            lineNumber: 256,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/ShareCard.jsx",
                    lineNumber: 250,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/components/ShareCard.jsx",
            lineNumber: 243,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/components/ShareCard.jsx",
        lineNumber: 242,
        columnNumber: 5
    }, this);
}
}),"[project]/frontend/components/result-sheet.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ResultSheet",
    ()=>ResultSheet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// components/result-sheet.jsx — screen 3: the light result sheet (used by the duel page + design preview)
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/fa.js [app-ssr] (ecmascript)");
'use client';
;
;
;
function ResultSheet({ me, opponent, myResult, durationMs, newLeaderboardRank, rematchReq, rematchSent, onRematch, onAcceptRematch, onShare, heroTitle, showConfetti = false }) {
    const win = myResult === 'win';
    const draw = myResult === 'draw';
    const abandonedLoss = myResult === 'loss' && me?.result === 'abandoned';
    const title = win ? 'قهرمان کامل!' : draw ? 'نبرد برابر' : abandonedLoss ? 'حریف غایب بود' : 'کارنامهٔ تو';
    const sub = win ? `${me.nickname} جان، این نبرد را از آنِ خودت کردی.` : draw ? 'دو پهلوان هم‌سنگ بودید؛ امتیازها نصف شد.' : abandonedLoss ? 'حریف از میدان رفت و نبرد نیمه‌کاره ماند.' : 'پهلوان واقعی از شکست نمی‌ترسد؛ دوباره برخیز!';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "res-wrap",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "res-sheet",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "res-kicker",
                    children: win ? 'نتیجهٔ نبرد' : 'کارنامهٔ نبرد'
                }, void 0, false, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "res-art",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "res-art-img",
                        src: win ? '/art/hero-girl-trophy.webp' : '/art/hero-boy.webp',
                        alt: "",
                        width: win ? 553 : 501,
                        height: win ? 738 : 719
                    }, void 0, false, {
                        fileName: "[project]/frontend/components/result-sheet.jsx",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "res-title",
                    children: title
                }, void 0, false, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "res-sub",
                    children: sub
                }, void 0, false, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "res-pill",
                    children: [
                        "عنوان: ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: heroTitle
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 52,
                            columnNumber: 18
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 51,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "res-score",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "n",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(me.score)
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 56,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "u",
                            children: "امتیاز"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this),
                onShare && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "res-larger",
                    onClick: onShare,
                    children: [
                        "نمایش بزرگتر",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "15",
                            height: "15",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M14 4h6v6M20 4l-8 8"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 64,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M18 14v5.5A1.5 1.5 0 0 1 16.5 21h-11A1.5 1.5 0 0 1 4 19.5v-11A1.5 1.5 0 0 1 5.5 7H11"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 65,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 61,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "res-stats",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCell, {
                            v: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(me.correct),
                            k: "درست"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCell, {
                            v: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(me.wrong),
                            k: "غلط"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCell, {
                            v: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(me.unanswered),
                            k: "بی‌پاسخ"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCell, {
                            v: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDuration"])(durationMs),
                            k: "زمان"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 70,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        gap: 6,
                        flexWrap: 'wrap',
                        justifyContent: 'center'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "res-pill",
                            children: [
                                "امتیاز رتبه: ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(me.elo)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 79,
                                    columnNumber: 26
                                }, this),
                                me.eloDelta > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    style: {
                                        color: 'var(--brand-green)'
                                    },
                                    children: [
                                        "▲ ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(me.eloDelta)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 81,
                                    columnNumber: 17
                                }, this) : me.eloDelta < 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: [
                                        "▼ ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(Math.abs(me.eloDelta))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 83,
                                    columnNumber: 19
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        newLeaderboardRank ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "res-pill",
                            children: [
                                "رتبهٔ تو: ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(newLeaderboardRank)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 86,
                                    columnNumber: 70
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 86,
                            columnNumber: 33
                        }, this) : null,
                        opponent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "res-pill",
                            children: [
                                "حریف: ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(opponent.score)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 87,
                                    columnNumber: 56
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 87,
                            columnNumber: 23
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this),
                rematchReq && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "res-rematch",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                rematchReq,
                                " مسابقهٔ دوباره می‌خواهد!"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 92,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "lp-btn lp-btn--green lp-btn--sm",
                            onClick: onAcceptRematch,
                            children: "می‌پذیرم"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 93,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 91,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "res-actions",
                    children: [
                        onRematch && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "lp-btn lp-btn--red lp-btn--full",
                            onClick: onRematch,
                            disabled: rematchSent,
                            children: rematchSent ? 'در انتظار حریف…' : 'مسابقهٔ دوباره'
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 99,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "res-pair",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "lp-btn lp-btn--outline lp-btn--sm",
                                    href: "/leaderboard",
                                    children: "جدول رقابت"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 104,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "lp-btn lp-btn--outline lp-btn--sm",
                                    href: "/",
                                    children: "بازگشت به خانه"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 103,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 97,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/components/result-sheet.jsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/components/result-sheet.jsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
function StatCell({ v, k }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "res-stat",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "v",
                children: v
            }, void 0, false, {
                fileName: "[project]/frontend/components/result-sheet.jsx",
                lineNumber: 114,
                columnNumber: 36
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "k",
                children: k
            }, void 0, false, {
                fileName: "[project]/frontend/components/result-sheet.jsx",
                lineNumber: 114,
                columnNumber: 64
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/result-sheet.jsx",
        lineNumber: 114,
        columnNumber: 10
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1lm39tb2qoilj._.js.map