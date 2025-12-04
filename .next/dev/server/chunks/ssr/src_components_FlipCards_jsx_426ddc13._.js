module.exports = [
"[project]/src/components/FlipCards.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StudyCardStacks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
function StudyCardStacks() {
    const sets = [
        // 1️⃣ Global Collaboration
        {
            title: "Global Collaboration",
            color: "from-blue-400 to-cyan-500",
            cards: [
                {
                    id: "collab-1",
                    front: "Global Collaboration ",
                    back: "Learn through real conversations and shared challenges with peers worldwide.",
                    icon: "🌍"
                },
                {
                    id: "collab-2",
                    front: "Global Collaboration ",
                    back: "Connect",
                    icon: "🌍"
                },
                {
                    id: "collab-3",
                    front: "Global Collaboration",
                    back: "Exchange",
                    icon: "🌍"
                },
                {
                    id: "collab-4",
                    front: "Global Collaboration ",
                    back: "Challenge",
                    icon: "🌍"
                },
                {
                    id: "collab-5",
                    front: "Global Collaboration ",
                    back: "Grow",
                    icon: "🌍"
                }
            ]
        },
        // 2️⃣ Diverse Perspectives
        {
            title: "Diverse Perspectives",
            color: "from-emerald-400 to-teal-500",
            cards: [
                {
                    id: "persp-1",
                    front: "Diverse Perspectives ",
                    back: "Understand more by comparing viewpoints, not just collecting information.",
                    icon: "🔍"
                },
                {
                    id: "persp-2",
                    front: "Diverse Perspectives ",
                    back: "Comparison",
                    icon: "🔍"
                },
                {
                    id: "persp-3",
                    front: "Diverse Perspectives ",
                    back: "Contrast",
                    icon: "🔍"
                },
                {
                    id: "persp-4",
                    front: "Diverse Perspectives ",
                    back: "Perspective",
                    icon: "🔍"
                },
                {
                    id: "persp-5",
                    front: "Diverse Perspectives ",
                    back: "Clarity",
                    icon: "🔍"
                }
            ]
        },
        // 3️⃣ Real-World Thinking
        {
            title: "Real-World Thinking",
            color: "from-purple-400 to-indigo-500",
            cards: [
                {
                    id: "real-1",
                    front: "Real-World Thinking ",
                    back: "Build the clarity and judgment students need to navigate real-life situations.",
                    icon: "🧠"
                },
                {
                    id: "real-2",
                    front: "Real-World Thinking ",
                    back: "Clarity",
                    icon: "🧠"
                },
                {
                    id: "real-3",
                    front: "Real-World Thinking ",
                    back: "Decision-Making",
                    icon: "🧠"
                },
                {
                    id: "real-4",
                    front: "Real-World Thinking ",
                    back: "Mental Models",
                    icon: "🧠"
                },
                {
                    id: "real-5",
                    front: "Real-World Thinking ",
                    back: "Practical Judgement",
                    icon: "🧠"
                }
            ]
        },
        // 4️⃣ Reflective Growth
        {
            title: "Reflective Growth",
            color: "from-rose-400 to-pink-500",
            cards: [
                {
                    id: "reflect-1",
                    front: "Reflective Growth ",
                    back: "Grow through guided reflection that turns collaboration into deeper understanding.",
                    icon: "✨"
                },
                {
                    id: "reflect-2",
                    front: "Reflective Growth ",
                    back: "Collaboration",
                    icon: "✨"
                },
                {
                    id: "reflect-3",
                    front: "Reflective Growth ",
                    back: "Reflection",
                    icon: "✨"
                },
                {
                    id: "reflect-4",
                    front: "Reflective Growth ",
                    back: "Maturity",
                    icon: "✨"
                },
                {
                    id: "reflect-5",
                    front: "Reflective Growth ",
                    back: "Perspective",
                    icon: "✨"
                }
            ]
        }
    ];
    // Track how many cards in each set have been exploded (0..6)
    const [expandedCounts, setExpandedCounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        0,
        0,
        0,
        0
    ]);
    const isStacked = (setIndex)=>expandedCounts[setIndex] === 0;
    const handleStackClick = (setIndex)=>{
        setExpandedCounts((prev)=>{
            const next = [
                ...prev
            ];
            // increment up to number of cards
            if (next[setIndex] < sets[setIndex].cards.length) next[setIndex] += 1;
            return next;
        });
    };
    // Handler: clicking any expanded card collapses all (requirement)
    const handleExpandedCardClick = (setIndex)=>{
        // collapse this set: return all back to stacked and flip front
        setExpandedCounts((prev)=>{
            const next = [
                ...prev
            ];
            next[setIndex] = 0;
            return next;
        });
    };
    // Motion presets
    const cardSpring = {
        type: "spring",
        stiffness: 220,
        damping: 20
    };
    const floatAnim = {
        y: [
            0,
            -8,
            0
        ],
        transition: {
            duration: 4,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut"
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-[#0D1B3D] to-[#1A3A73] flex items-start justify-center pt-24 px-6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full max-w-7xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center mb-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-4xl md:text-5xl font-bold text-white mb-2",
                            children: "Study Card Stacks"
                        }, void 0, false, {
                            fileName: "[project]/src/components/FlipCards.jsx",
                            lineNumber: 99,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-slate-400",
                            children: "Click a stack to expand cards one-by-one. Click any expanded card to collapse all."
                        }, void 0, false, {
                            fileName: "[project]/src/components/FlipCards.jsx",
                            lineNumber: 100,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/FlipCards.jsx",
                    lineNumber: 98,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-20",
                    children: sets.map((set, setIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-semibold text-white",
                                            children: set.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FlipCards.jsx",
                                            lineNumber: 107,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setExpandedCounts((p)=>{
                                                    const n = [
                                                        ...p
                                                    ];
                                                    n[setIndex] = 0;
                                                    return n;
                                                }),
                                            className: "text-sm text-slate-300/80 hover:text-white",
                                            children: "Reset"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FlipCards.jsx",
                                            lineNumber: 108,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/FlipCards.jsx",
                                    lineNumber: 106,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    onClick: ()=>handleStackClick(setIndex),
                                    className: "relative h-96 w-full rounded-3xl",
                                    initial: false,
                                    animate: isStacked(setIndex) ? {
                                        scale: 1
                                    } : {
                                        scale: 1
                                    },
                                    children: [
                                        set.cards.map((card, i)=>{
                                            const expandedCount = expandedCounts[setIndex];
                                            const isExpanded = i < expandedCount; // cards whose index < expandedCount are in expanded positions
                                            // target positions
                                            const stackOffsetY = i * 4; // slight offset in stack
                                            const stackOffsetX = i * 4;
                                            const isMobile = ("TURBOPACK compile-time value", "undefined") !== "undefined" && window.innerWidth < 640;
                                            const expandedX = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 350;
                                            const expandedY = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 0;
                                            const expandedRotate = 0;
                                            const cardStyle = {
                                                transformStyle: "preserve-3d",
                                                WebkitTransformStyle: "preserve-3d"
                                            };
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                // className="absolute left-0 top-0 h-64 w-80 cursor-pointer touch-none"
                                                className: "absolute left-0 top-0 h-56 w-64 sm:h-64 sm:w-80 cursor-pointer touch-none",
                                                style: {
                                                    zIndex: 100 + (isExpanded ? i + 100 : 200 - i)
                                                },
                                                initial: false,
                                                animate: isExpanded ? {
                                                    x: expandedX,
                                                    y: expandedY,
                                                    rotate: expandedRotate,
                                                    scale: 1
                                                } : {
                                                    x: stackOffsetX,
                                                    y: stackOffsetY,
                                                    rotate: -2 - i * 0.3,
                                                    scale: 1
                                                },
                                                transition: {
                                                    ...cardSpring,
                                                    delay: isExpanded ? i * 0.06 : (set.cards.length - i) * 0.02
                                                },
                                                whileHover: isExpanded ? {
                                                    rotate: expandedRotate - 3,
                                                    y: -6,
                                                    scale: 1.02
                                                } : {
                                                    rotate: -2 - i * 0.3 - 2,
                                                    y: -6,
                                                    scale: 1.01
                                                },
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    if (isExpanded) {
                                                        handleExpandedCardClick(setIndex);
                                                    } else {
                                                        // clicking a stacked card acts like clicking the stack (advance)
                                                        handleStackClick(setIndex);
                                                    }
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                    animate: floatAnim,
                                                    className: "relative h-full w-full",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                        style: cardStyle,
                                                        animate: {
                                                            rotateY: isExpanded ? 180 : 0
                                                        },
                                                        transition: {
                                                            ...cardSpring,
                                                            mass: 0.8
                                                        },
                                                        className: "w-full h-full",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute inset-0 rounded-3xl p-6 flex flex-col items-center justify-center  backdrop-blur-2xl bg-gradient-to-br from-white/10 via-white/5 to-white/10  border border-white/20 shadow-[0_0_40px_-5px_rgba(0,255,255,0.25)] overflow-hidden ring-1 ring-white/10",
                                                                style: {
                                                                    backfaceVisibility: "hidden"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "absolute inset-0 rounded-3xl bg-gradient-to-br opacity-40 blur-2xl  from-white/20 to-transparent"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 190,
                                                                        columnNumber: 3
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: `absolute inset-0 rounded-3xl opacity-40 blur-xl bg-gradient-to-br ${set.color}`
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 194,
                                                                        columnNumber: 3
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-6xl mb-4 drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)]",
                                                                        children: card.icon
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 197,
                                                                        columnNumber: 3
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "text-2xl font-bold text-white text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]",
                                                                        children: card.front
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 202,
                                                                        columnNumber: 3
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "mt-4 text-slate-300/90 text-sm text-center max-w-[85%]",
                                                                        children: "Tap to flip and reveal details"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 207,
                                                                        columnNumber: 3
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: `absolute bottom-2 left-4 right-4 h-1 rounded-full 
    bg-gradient-to-r ${set.color} opacity-90 shadow-[0_0_20px_currentColor]`
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 212,
                                                                        columnNumber: 3
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/FlipCards.jsx",
                                                                lineNumber: 182,
                                                                columnNumber: 26
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute inset-0 rounded-3xl p-6 flex flex-col items-start justify-center backdrop-blur-3xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 border border-white/20 shadow-[0_0_50px_-5px_rgba(0,255,180,0.3)] overflow-hidden ring-1 ring-white/10",
                                                                style: {
                                                                    transform: "rotateY(180deg)",
                                                                    backfaceVisibility: "hidden"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: `absolute inset-0 rounded-3xl opacity-40 blur-xl bg-gradient-to-br ${set.color}`
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 227,
                                                                        columnNumber: 3
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                                                                        initial: {
                                                                            opacity: 0,
                                                                            y: 8
                                                                        },
                                                                        animate: isExpanded ? {
                                                                            opacity: 1,
                                                                            y: 0
                                                                        } : {
                                                                            opacity: 0,
                                                                            y: 8
                                                                        },
                                                                        transition: {
                                                                            duration: 0.45
                                                                        },
                                                                        className: " absolute inset-0 rounded-3xl p-6  flex flex-col items-center justify-center text-white font-bold",
                                                                        children: card.back
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 229,
                                                                        columnNumber: 3
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: `absolute bottom-2 left-4 right-4 h-1 rounded-full bg-gradient-to-r 
    ${set.color} opacity-90 shadow-[0_0_25px_currentColor]`
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                                        lineNumber: 240,
                                                                        columnNumber: 3
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/FlipCards.jsx",
                                                                lineNumber: 219,
                                                                columnNumber: 26
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/FlipCards.jsx",
                                                        lineNumber: 175,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/FlipCards.jsx",
                                                    lineNumber: 170,
                                                    columnNumber: 23
                                                }, this)
                                            }, card.id, false, {
                                                fileName: "[project]/src/components/FlipCards.jsx",
                                                lineNumber: 145,
                                                columnNumber: 21
                                            }, this);
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                            children: expandedCounts[setIndex] > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                initial: {
                                                    opacity: 0
                                                },
                                                animate: {
                                                    opacity: 1
                                                },
                                                exit: {
                                                    opacity: 0
                                                },
                                                className: "absolute bottom-[-36px] left-0 right-0 text-center",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-3 py-1 text-sm rounded-full bg-white/6 text-slate-200",
                                                    children: [
                                                        "Expanded: ",
                                                        expandedCounts[setIndex],
                                                        " / ",
                                                        set.cards.length
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/FlipCards.jsx",
                                                    lineNumber: 260,
                                                    columnNumber: 23
                                                }, this)
                                            }, "info", false, {
                                                fileName: "[project]/src/components/FlipCards.jsx",
                                                lineNumber: 253,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/FlipCards.jsx",
                                            lineNumber: 251,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/FlipCards.jsx",
                                    lineNumber: 117,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, set.title, true, {
                            fileName: "[project]/src/components/FlipCards.jsx",
                            lineNumber: 105,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/FlipCards.jsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/FlipCards.jsx",
            lineNumber: 97,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/FlipCards.jsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_components_FlipCards_jsx_426ddc13._.js.map