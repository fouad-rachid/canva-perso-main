module.exports = [
"[project]/apps/canva-web/src/core/guards/appRoutes.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authenticatedRoutes",
    ()=>authenticatedRoutes,
    "defaultRoute",
    ()=>defaultRoute,
    "unauthenticatedRoutes",
    ()=>unauthenticatedRoutes
]);
const authenticatedRoutes = [
    {
        pathname: '/dashboard'
    },
    {
        pathname: '/profile'
    },
    {
        pathname: '/profile/settings'
    },
    {
        pathname: '/design/'
    },
    {
        pathname: '/projects'
    },
    {
        pathname: '/2fa-app-setup'
    }
];
const unauthenticatedRoutes = [
    '/',
    '/sign-in',
    '/sign-up',
    '/forgot-password',
    '/reset-password'
];
const defaultRoute = '/'; // export const defaultRoute = '/projects';
}),
"[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DemoPageClient",
    ()=>DemoPageClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/store/useUserStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$cdc7f5__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/data:cdc7f5 [app-ssr] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$guards$2f$appRoutes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/guards/appRoutes.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
function DemoPageClient({ jwt, user }) {
    const setUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserStore"])((state)=>state.setUser);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$cdc7f5__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["updateSession"])({
            token: jwt,
            user: user,
            isDemo: true
        });
        setUser(user);
        router.push(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$guards$2f$appRoutes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultRoute"]);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center h-screen",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            children: "Navigating to home..."
        }, void 0, false, {
            fileName: "[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=apps_canva-web_src_86260144._.js.map