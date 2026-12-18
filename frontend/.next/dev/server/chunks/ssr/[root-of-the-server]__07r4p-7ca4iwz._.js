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
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/demo.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/site.js [app-ssr] (ecmascript)");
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
    'در هر نبرد هفت پرسش (هفت‌خوان) مشترک بین تو و حریفت آمده است.',
    'اگر به سؤالی پاسخ ندهی، آن سؤال بدون امتیاز ثبت می‌شود.',
    'سیمرغ پرنده‌ای افسانه‌ای بود که زال را در کوهستان بزرگ کرد.',
    'رتبه‌بندی جهانی با امتیاز Elo به‌روز می‌شود؛ پیروزی‌ها مهم‌تر از هر چیزند.'
];
function DuelPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { emit, connected, resume, offsetRef, replaced } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$socket$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSession"])();
    const [nickname, setNickname] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [myAvatar, setMyAvatar] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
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
    const [demo, setDemo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const demoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const demoStartedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    // load identity — the duel needs a signed-in hero
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
        setMyAvatar(id.avatar || null);
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isSignedIn"])(id)) {
            router.replace('/login?next=/duel');
            return;
        }
        if (id.nickname) setNickname(id.nickname);
        else setView('nickname');
    }, [
        router
    ]);
    // no backend? fall back to the local demo match after a short grace period
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (connected) {
            setDemo(false);
            return;
        }
        const t = setTimeout(()=>setDemo(true), 2200);
        return ()=>clearTimeout(t);
    }, [
        connected
    ]);
    // local demo match: queue for a moment, then play against a demo rival
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!demo || !nickname || demoStartedRef.current) return;
        demoStartedRef.current = true;
        setView('queued');
        const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
        const start = setTimeout(()=>{
            const me = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoMe"])(id.playerId, nickname);
            // a character from the cast steps in; the closer its rating to yours,
            // the harder it plays
            const opp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pickRival"])(me.elo);
            const engine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$demo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createDemoBattle"])({
                me,
                opponent: opp,
                questionCount: 7,
                onState: (s)=>{
                    setMatch(s);
                    selectedRef.current = s.myOption;
                    setView((v)=>v === 'result' || v === 'aborted' ? v : 'battle');
                    if (s.phase === 'reveal' && s.myPoints > 0) setToast({
                        id: Date.now(),
                        text: `+${(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(s.myPoints)}`
                    });
                },
                onFinish: (p)=>{
                    setResult({
                        ...p,
                        me: {
                            ...p.me,
                            avatar: id.avatar || null
                        }
                    });
                    setView('result');
                    setRematchSent(false);
                }
            });
            demoRef.current = engine;
            engine.start();
        }, 1900);
        return ()=>{
            clearTimeout(start);
            if (demoRef.current) {
                demoRef.current.stop();
                demoRef.current = null;
            }
            demoStartedRef.current = false;
        };
    }, [
        demo,
        nickname
    ]);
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
            const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$identity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getIdentity"])();
            const withAvatars = {
                ...p,
                me: {
                    ...p.me,
                    avatar: p.me?.avatar || id?.avatar || null
                }
            };
            setResult(withAvatars);
            try {
                sessionStorage.setItem('duel_last_result', JSON.stringify(withAvatars));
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
        if (demoRef.current) {
            demoRef.current.answer(option);
            return;
        }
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
        if (demoRef.current) {
            if (demoRef.current) {
                demoRef.current.stop();
                demoRef.current = null;
            }
            demoStartedRef.current = false;
            setResult(null);
            setMatch(null);
            setView('loading');
            return;
        }
        setRematchSent(true);
        emit('duel:rematch', null, (ack)=>{
            if (!ack?.ok) {
                setRematchSent(false);
                setQueueHint(ack?.message || '');
            }
        });
    };
    const cancelQueue = ()=>{
        if (demoRef.current) {
            demoRef.current.stop();
            demoRef.current = null;
            router.push('/');
            return;
        }
        emit('duel:queue:cancel', null, ()=>router.push('/'));
    };
    const sharePayload = result ? {
        mode: 'duel',
        nickname: result.me?.nickname,
        score: result.me?.score,
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["heroTitle"])(result.me?.score || 0),
        url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$site$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteUrl"])(result.shareUrl),
        // everything the card needs to look like the app (both characters + stats)
        me: result.me,
        opponent: result.opponent,
        myResult: result.myResult,
        avatar: myAvatar,
        playerId: result.me?.playerId
    } : null;
    if (replaced) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "lt page",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LightHead"], {
                    chip: "میدان نبرد"
                }, void 0, false, {
                    fileName: "[project]/frontend/app/duel/page.jsx",
                    lineNumber: 222,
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
                            lineNumber: 224,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "subtitle",
                            children: "هر قهرمان فقط در یک میدان می‌تواند باشد. این تب از بازی خارج شد."
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 225,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "btn btn-ghost mt-12",
                            onClick: ()=>window.location.reload(),
                            children: "برگشت به این تب"
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 226,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/duel/page.jsx",
                    lineNumber: 223,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/app/duel/page.jsx",
            lineNumber: 221,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: `lt page ${view === 'battle' ? 'is-playing' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["LightHead"], {
                chip: demo ? 'حالت نمایش' : 'میدان نبرد'
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 234,
                columnNumber: 7
            }, this),
            demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "demo-banner",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: "الان به میدان آنلاین وصل نیستیم"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 237,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "می‌توانی تمرینی بازی کنی؛ حریفت یکی از شخصیت‌های شاهنامه است و امتیاز این نبرد ذخیره نمی‌شود."
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 238,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 236,
                columnNumber: 9
            }, this),
            toast && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pts-toast",
                children: toast.text
            }, toast.id, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 241,
                columnNumber: 17
            }, this),
            view === 'loading' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "matchmaking",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "art-frame",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/art/hero-girl-gamer.webp",
                            alt: ""
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 246,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 245,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: "در حال اتصال به میدان نبرد…"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 248,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 244,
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
                lineNumber: 253,
                columnNumber: 9
            }, this),
            view === 'queued' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "matchmaking",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "art-frame",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/art/hero-girl-gamer.webp",
                            alt: ""
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 264,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 263,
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
                        lineNumber: 266,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: [
                            nickname,
                            " جان، شمشیرت را تیز کن؛ اگر بازیکن آنلاینی نباشد، یکی از شخصیت‌های شاهنامه به میدان می‌آید و هرچه امتیازش بالاتر باشد، سخت‌تر بازی می‌کند."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 267,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "tips-box",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "tip-line",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$art$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Star8"], {}, void 0, false, {
                                    fileName: "[project]/frontend/app/duel/page.jsx",
                                    lineNumber: 272,
                                    columnNumber: 37
                                }, this),
                                " ",
                                TIPS[tipIdx]
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 272,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 271,
                        columnNumber: 11
                    }, this),
                    queueHint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "hint",
                        children: queueHint
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 274,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-ghost btn-block mt-16",
                        onClick: cancelQueue,
                        children: "لغو جست‌وجو و بازگشت"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 275,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 262,
                columnNumber: 9
            }, this),
            view === 'timeout' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ornate center-text mt-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "art-frame case-art-frame",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/art/hero-boy.webp",
                            alt: ""
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 281,
                            columnNumber: 53
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 281,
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
                        lineNumber: 282,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: queueHint || 'میدان کمی خلوت است؛ کمی بعد دوباره تلاش کن یا دوستانت را دعوت کن.'
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 283,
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
                                lineNumber: 285,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "btn btn-ghost btn-block",
                                href: "/",
                                children: "بازگشت به خانه"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 286,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 284,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 280,
                columnNumber: 9
            }, this),
            view === 'battle' && match && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(BattleView, {
                match: match,
                offsetRef: offsetRef,
                onAnswer: answer,
                myAvatar: myAvatar
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 291,
                columnNumber: 38
            }, this),
            view === 'battle' && !match && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "matchmaking",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "art-frame",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/art/hero-girl-gamer.webp",
                            alt: ""
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 295,
                            columnNumber: 38
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 295,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: "حریف پیدا شد! در حال آماده‌سازی میدان…"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 296,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 294,
                columnNumber: 9
            }, this),
            view === 'aborted' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card ornate center-text mt-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "art-frame case-art-frame",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/art/hero-boy-book.webp",
                            alt: ""
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 302,
                            columnNumber: 53
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 302,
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
                        lineNumber: 303,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: "حریف میدان را ترک کرد و نبرد نیمه‌کاره ماند. هیچ امتیازی از تو کم نشد."
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 304,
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
                                lineNumber: 306,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "btn btn-ghost btn-block",
                                href: "/",
                                children: "بازگشت به خانه"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 307,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 305,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 301,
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
                lineNumber: 313,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ShareCard$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                open: shareOpen,
                onClose: ()=>setShareOpen(false),
                payload: sharePayload
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 324,
                columnNumber: 7
            }, this),
            view === 'result' && result && !result.demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$LeadForm$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                nickname: result.me?.nickname || nickname
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 325,
                columnNumber: 55
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["TabBar"], {
                active: "duel"
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 327,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 233,
        columnNumber: 5
    }, this);
}
function BattleView({ match, offsetRef, onAnswer, myAvatar }) {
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
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["khanLabel"])(index),
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: [
                                "از ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(totalQuestions)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/duel/page.jsx",
                            lineNumber: 338,
                            columnNumber: 83
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/duel/page.jsx",
                    lineNumber: 338,
                    columnNumber: 35
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 338,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "battle-plaques",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Plaque, {
                        p: me,
                        mine: true,
                        avatarId: myAvatar
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 341,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "vs-badge",
                        children: "VS"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 342,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Plaque, {
                        p: opponent
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 343,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 340,
                columnNumber: 7
            }, this),
            !me.connected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "status-banner warn",
                children: "اتصال تو قطع شده؛ در حال تلاش برای اتصال دوباره…"
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 346,
                columnNumber: 25
            }, this),
            !opponent.connected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "status-banner warn",
                children: "حریف موقتاً از میدان خارج شده؛ اگر برنگردد، نبرد بدون او ادامه می‌یابد."
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 347,
                columnNumber: 31
            }, this),
            opponent.abandoned && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "status-banner warn",
                children: "حریف نبرد را ترک کرد. ادامه سؤال‌ها بدون او حساب می‌شود."
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 348,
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
                        lineNumber: 353,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 351,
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
                                lineNumber: 360,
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
                                        lineNumber: 362,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CountdownRing"], {
                                        phaseEndsAt: phaseEndsAt,
                                        offsetRef: offsetRef
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/duel/page.jsx",
                                        lineNumber: 363,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 361,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 359,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "q-text",
                        children: question.question
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 366,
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
                                lineNumber: 369,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 367,
                        columnNumber: 11
                    }, this),
                    match.myOption !== null && match.myOption !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "status-banner ok mt-12",
                        children: "پاسخ تو ثبت شد؛ منتظر پاسخ حریف…"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 381,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 358,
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
                                lineNumber: 389,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "q-chip",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_LABELS"][question.difficulty] || ''
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 390,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 388,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "q-text",
                        children: question.question
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 392,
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
                                lineNumber: 395,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 393,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "explain-box",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "راز میدان:"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 408,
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
                                            "امتیاز تو در این خان: ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(match.myPoints || 0)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/duel/page.jsx",
                                                lineNumber: 410,
                                                columnNumber: 43
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/duel/page.jsx",
                                        lineNumber: 410,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "حریف: ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(match.opponentPoints || 0)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/duel/page.jsx",
                                                lineNumber: 411,
                                                columnNumber: 27
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/duel/page.jsx",
                                        lineNumber: 411,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/duel/page.jsx",
                                lineNumber: 409,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 407,
                        columnNumber: 11
                    }, this),
                    (match.myOption === null || match.myOption === undefined) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "status-banner warn",
                        children: "به این سؤال پاسخ ندادی!"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/duel/page.jsx",
                        lineNumber: 415,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 387,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 337,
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
                lineNumber: 433,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    flex: 1
                },
                children: text
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 434,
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
                lineNumber: 435,
                columnNumber: 22
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 432,
        columnNumber: 5
    }, this);
}
function Plaque({ p, mine, avatarId }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `plaque ${p.connected === false ? 'offline' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$light$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Avatar"], {
                avatar: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveAvatar"])(p.avatar || (mine ? avatarId : null), p.playerId),
                size: 46,
                className: mine ? '' : 'gold'
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 443,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "nick",
                children: p.nickname
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 444,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "score",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(p.score)
            }, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 445,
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
                lineNumber: 446,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 442,
        columnNumber: 5
    }, this);
}
function ResultView({ result, nickname, onRematch, rematchSent, rematchReq, onAcceptRematch, onShare }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            result.myResult === 'win' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Confetti"], {}, void 0, false, {
                fileName: "[project]/frontend/app/duel/page.jsx",
                lineNumber: 456,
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
                lineNumber: 457,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/duel/page.jsx",
        lineNumber: 455,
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
                                children: "اجازه می‌دهم برای برنامه‌های آموزشی و اطلاع‌رسانی هدیه‌ها با من تماس بگیرند. (اختیاری و کاملاً جدا از بازی)"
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
}),"[project]/frontend/components/result-sheet.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ResultSheet",
    ()=>ResultSheet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// components/result-sheet.jsx — screen 3: the light result sheet (used by the duel page + design preview)
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/fa.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/avatars.js [app-ssr] (ecmascript)");
'use client';
;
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
                    lineNumber: 37,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "res-duel",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Duelist, {
                            side: "me",
                            player: me,
                            tag: win ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده',
                            highlight: win
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `res-vs ${win ? 'win' : draw ? 'draw' : ''}`,
                            children: "VS"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Duelist, {
                            side: "rival",
                            player: opponent,
                            tag: !win && !draw ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده',
                            highlight: !win && !draw
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "res-title",
                    children: title
                }, void 0, false, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "res-sub",
                    children: sub
                }, void 0, false, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 46,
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
                            lineNumber: 49,
                            columnNumber: 18
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 48,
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
                            lineNumber: 53,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "u",
                            children: "امتیاز"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 52,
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
                                    lineNumber: 61,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M18 14v5.5A1.5 1.5 0 0 1 16.5 21h-11A1.5 1.5 0 0 1 4 19.5v-11A1.5 1.5 0 0 1 5.5 7H11"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 62,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 60,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 58,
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
                            lineNumber: 68,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCell, {
                            v: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(me.wrong),
                            k: "غلط"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCell, {
                            v: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faDigits"])(me.unanswered),
                            k: "بی‌پاسخ"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCell, {
                            v: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDuration"])(durationMs),
                            k: "زمان"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 67,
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
                                    lineNumber: 76,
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
                                    lineNumber: 78,
                                    columnNumber: 17
                                }, this) : me.eloDelta < 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: [
                                        "▼ ",
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(Math.abs(me.eloDelta))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 80,
                                    columnNumber: 19
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 75,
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
                                    lineNumber: 83,
                                    columnNumber: 70
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 83,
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
                                    lineNumber: 84,
                                    columnNumber: 56
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 84,
                            columnNumber: 23
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 74,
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
                            lineNumber: 89,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "lp-btn lp-btn--green lp-btn--sm",
                            onClick: onAcceptRematch,
                            children: "می‌پذیرم"
                        }, void 0, false, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 90,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 88,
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
                            lineNumber: 96,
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
                                    lineNumber: 101,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "lp-btn lp-btn--outline lp-btn--sm",
                                    href: "/",
                                    children: "بازگشت به خانه"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/components/result-sheet.jsx",
                                    lineNumber: 102,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/components/result-sheet.jsx",
                            lineNumber: 100,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 94,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontend/components/result-sheet.jsx",
            lineNumber: 36,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontend/components/result-sheet.jsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
function Duelist({ player, tag, highlight, side }) {
    const avatar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$avatars$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveAvatar"])(player?.avatar, player?.playerId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `res-duelist res-duelist--${side} ${highlight ? 'is-winner' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "res-duelist-frame",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: avatar?.face,
                    alt: player?.nickname || '',
                    width: 126,
                    height: 126
                }, void 0, false, {
                    fileName: "[project]/frontend/components/result-sheet.jsx",
                    lineNumber: 115,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/components/result-sheet.jsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                className: "res-duelist-name",
                children: player?.nickname || 'پهلوانِ ناشناس'
            }, void 0, false, {
                fileName: "[project]/frontend/components/result-sheet.jsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "res-duelist-score",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$fa$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["faNumber"])(player?.score ?? 0)
            }, void 0, false, {
                fileName: "[project]/frontend/components/result-sheet.jsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `res-duelist-tag ${highlight ? 'is-win' : ''}`,
                children: tag
            }, void 0, false, {
                fileName: "[project]/frontend/components/result-sheet.jsx",
                lineNumber: 119,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/result-sheet.jsx",
        lineNumber: 113,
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
                lineNumber: 125,
                columnNumber: 36
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "k",
                children: k
            }, void 0, false, {
                fileName: "[project]/frontend/components/result-sheet.jsx",
                lineNumber: 125,
                columnNumber: 64
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/result-sheet.jsx",
        lineNumber: 125,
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
    /* ---------------- brand row ---------------- */ const logo = assets.logo;
    if (logo) {
        const box = 62;
        const scale = Math.min(box / logo.width, box / logo.height);
        const lw = logo.width * scale;
        const lh = logo.height * scale;
        ctx.drawImage(logo, W - 216 - lw, 246 - lh / 2, lw, lh);
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = GOLD_BRIGHT;
    ctx.font = '900 44px "Shoor Rounded"';
    ctx.fillText('هفت‌خوان یلدا', W - 196, 236);
    ctx.fillStyle = CREAM_DIM;
    ctx.font = '500 25px Vazirmatn';
    ctx.fillText('بازی. یادگیری. رشد', W - 196, 276);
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
    const url = String(payload.url || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    if (url) {
        ctx.fillStyle = CREAM_DIM;
        ctx.font = '600 28px Vazirmatn';
        ctx.fillText(url, W / 2, inviteY + 116);
    }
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
    /* ---------------- brand row ---------------- */ const logo = assets.logo;
    if (logo) {
        const box = 70;
        const scale = Math.min(box / logo.width, box / logo.height);
        const lw = logo.width * scale;
        const lh = logo.height * scale;
        ctx.drawImage(logo, W - 132 - lw, 148 - lh / 2, lw, lh);
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = INK;
    ctx.font = '900 44px "Shoor Rounded"';
    ctx.fillText('هفت‌خوان یلدا', W - 226, 150);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '500 26px Vazirmatn';
    ctx.fillText('بازی. یادگیری. رشد', W - 226, 190);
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
    const url = String(payload.url || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    if (url) {
        ctx.fillStyle = INK_SOFT;
        ctx.font = '600 30px Vazirmatn';
        ctx.fillText(url, W / 2, inviteY + 134);
    }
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

//# sourceMappingURL=%5Broot-of-the-server%5D__07r4p-7ca4iwz._.js.map