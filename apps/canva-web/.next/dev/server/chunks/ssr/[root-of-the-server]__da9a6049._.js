module.exports = [
"[next]/internal/font/google/inter_36907aa9.module.css [app-rsc] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "inter_36907aa9-module__JR_PUa__className",
  "variable": "inter_36907aa9-module__JR_PUa__variable",
});
}),
"[next]/internal/font/google/inter_36907aa9.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_36907aa9$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/inter_36907aa9.module.css [app-rsc] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_36907aa9$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Inter', 'Inter Fallback'",
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_36907aa9$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_36907aa9$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[next]/internal/font/google/manrope_aeca2aa.module.css [app-rsc] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "manrope_aeca2aa-module__tn-Jma__className",
  "variable": "manrope_aeca2aa-module__tn-Jma__variable",
});
}),
"[next]/internal/font/google/manrope_aeca2aa.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$manrope_aeca2aa$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/manrope_aeca2aa.module.css [app-rsc] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$manrope_aeca2aa$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Manrope', 'Manrope Fallback'",
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$manrope_aeca2aa$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$manrope_aeca2aa$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[project]/apps/canva-web/src/utils/blog/siteMetaData.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

// please update required information
const siteMetadata = {
    title: 'Next.js Blog With Tailwind CSS and Contentlayer',
    author: 'CodeBucks',
    headerTitle: 'Next.js Blog',
    description: 'A blog created with Next.js, Tailwind.css and contentlayer.',
    language: 'en-us',
    theme: 'system',
    siteUrl: 'https://create-blog-with-nextjs.vercel.app',
    siteLogo: '/logo.png',
    socialBanner: '/social-banner.png',
    email: 'codebucks27@gmail.com',
    github: 'https://github.com/codebucks27',
    twitter: 'https://twitter.com/code_bucks',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com/codebucks',
    linkedin: 'https://www.linkedin.com/in/codebucks/',
    dribbble: 'https://www.dribbble.com',
    locale: 'en-US'
};
module.exports = siteMetadata;
}),
"[project]/apps/canva-web/src/utils/blog/index.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cx",
    ()=>cx,
    "sortBlogs",
    ()=>sortBlogs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$moment$40$2$2e$30$2e$1$2f$node_modules$2f$moment$2f$moment$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/moment@2.30.1/node_modules/moment/moment.js [app-rsc] (ecmascript)");
;
const cx = (...classNames)=>classNames.filter(Boolean).join(" ");
const sortBlogs = (blogs)=>{
    return blogs.slice().sort((a, b)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$moment$40$2$2e$30$2e$1$2f$node_modules$2f$moment$2f$moment$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(a.publishedAt).diff((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$moment$40$2$2e$30$2e$1$2f$node_modules$2f$moment$2f$moment$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"])(b.publishedAt)));
};
}),
"[project]/apps/canva-web/src/providers/TranslateProvider.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "TranslationProvider",
    ()=>TranslationProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const TranslationProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call TranslationProvider() from the server but TranslationProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/canva-web/src/providers/TranslateProvider.tsx <module evaluation>", "TranslationProvider");
}),
"[project]/apps/canva-web/src/providers/TranslateProvider.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "TranslationProvider",
    ()=>TranslationProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const TranslationProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call TranslationProvider() from the server but TranslationProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/canva-web/src/providers/TranslateProvider.tsx", "TranslationProvider");
}),
"[project]/apps/canva-web/src/providers/TranslateProvider.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$providers$2f$TranslateProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/providers/TranslateProvider.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$providers$2f$TranslateProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/providers/TranslateProvider.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$providers$2f$TranslateProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/apps/canva-web/src/i18n/config.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LTR_LANGUAGES",
    ()=>LTR_LANGUAGES,
    "RTL_LANGUAGES",
    ()=>RTL_LANGUAGES,
    "default",
    ()=>__TURBOPACK__default__export__,
    "defaultLocale",
    ()=>defaultLocale,
    "supportedLocales",
    ()=>supportedLocales
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getRequestConfig$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getRequestConfig$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-intl@4.5.5_@swc+helper_963d8c98ee1cae93029c5b8d254afc3e/node_modules/next-intl/dist/esm/development/server/react-server/getRequestConfig.js [app-rsc] (ecmascript) <export default as getRequestConfig>");
;
const defaultLocale = 'en';
const RTL_LANGUAGES = [
    'ar',
    'he'
];
const LTR_LANGUAGES = [
    'en',
    'es',
    'ru',
    'fr',
    'vi'
];
const supportedLocales = [
    ...LTR_LANGUAGES,
    ...RTL_LANGUAGES
];
// Type guard to check if a locale is supported
function isSupportedLocale(locale) {
    return supportedLocales.includes(locale);
}
// Type-safe locale loader function
async function loadLocaleMessages(locale) {
    // Validate locale is supported before importing
    if (!isSupportedLocale(locale)) {
        throw new Error(`Locale "${locale}" is not supported`);
    }
    // Type-safe dynamic import - TypeScript will validate the locale at compile time
    // for known locales, but we still need runtime validation
    const messages = await __turbopack_context__.f({
        "@canva-web/public/locales/development/translations.json": {
            id: ()=>"[project]/apps/canva-web/public/locales/development/translations.json (json, async loader)",
            module: ()=>__turbopack_context__.A("[project]/apps/canva-web/public/locales/development/translations.json (json, async loader)")
        },
        "@canva-web/public/locales/en/translations.json": {
            id: ()=>"[project]/apps/canva-web/public/locales/en/translations.json (json, async loader)",
            module: ()=>__turbopack_context__.A("[project]/apps/canva-web/public/locales/en/translations.json (json, async loader)")
        },
        "@canva-web/public/locales/vi/translations.json": {
            id: ()=>"[project]/apps/canva-web/public/locales/vi/translations.json (json, async loader)",
            module: ()=>__turbopack_context__.A("[project]/apps/canva-web/public/locales/vi/translations.json (json, async loader)")
        }
    }).import(`@canva-web/public/locales/${locale}/translations.json`);
    return messages.default;
}
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getRequestConfig$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getRequestConfig$3e$__["getRequestConfig"])(async ({ requestLocale })=>{
    const requestedLocale = await requestLocale || defaultLocale;
    // Validate and normalize locale to ensure it's supported
    const locale = isSupportedLocale(requestedLocale) ? requestedLocale : defaultLocale;
    try {
        // Lazy load translations from the shared-utils library
        const messages = await loadLocaleMessages(locale);
        return {
            locale,
            messages
        };
    } catch (error) {
        console.error(`Error loading translations for locale "${locale}":`, error);
        // Fallback to default locale if current locale fails
        if (locale !== defaultLocale) {
            try {
                const fallbackMessages = await loadLocaleMessages(defaultLocale);
                return {
                    locale: defaultLocale,
                    messages: fallbackMessages
                };
            } catch (fallbackError) {
                console.error(`Error loading fallback translations for locale "${defaultLocale}":`, fallbackError);
                // Return empty messages as last resort
                return {
                    locale: defaultLocale,
                    messages: {}
                };
            }
        }
        // If default locale also fails, return empty messages
        return {
            locale: defaultLocale,
            messages: {}
        };
    }
});
}),
"[project]/apps/canva-web/src/components/Footer.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Footer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Footer() from the server but Footer is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/canva-web/src/components/Footer.tsx <module evaluation>", "Footer");
}),
"[project]/apps/canva-web/src/components/Footer.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Footer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Footer() from the server but Footer is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/canva-web/src/components/Footer.tsx", "Footer");
}),
"[project]/apps/canva-web/src/components/Footer.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/Footer.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/Footer.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/apps/canva-web/src/components/Header.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Header = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Header() from the server but Header is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/canva-web/src/components/Header.tsx <module evaluation>", "Header");
}),
"[project]/apps/canva-web/src/components/Header.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Header = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Header() from the server but Header is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/canva-web/src/components/Header.tsx", "Header");
}),
"[project]/apps/canva-web/src/components/Header.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/Header.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/Header.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[project]/apps/canva-web/config/Env.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getApiUrl",
    ()=>getApiUrl,
    "getDefaultLocale",
    ()=>getDefaultLocale,
    "getDemoCredentials",
    ()=>getDemoCredentials,
    "getGithubUrl",
    ()=>getGithubUrl,
    "getGoogleOneTapClientId",
    ()=>getGoogleOneTapClientId,
    "getHost",
    ()=>getHost,
    "getNextApiUrl",
    ()=>getNextApiUrl,
    "getNodeEnv",
    ()=>getNodeEnv,
    "getPort",
    ()=>getPort,
    "getSecretCookiePassword",
    ()=>getSecretCookiePassword,
    "getStripePublishableKey",
    ()=>getStripePublishableKey,
    "getStripeSecretKey",
    ()=>getStripeSecretKey
]);
const getApiUrl = ()=>{
    return process.env.API_URL || '';
};
const getNextApiUrl = ()=>{
    return (("TURBOPACK compile-time value", "http://localhost:3000") || '') + '/api';
};
const getSecretCookiePassword = ()=>{
    return process.env.SECRET_COOKIE_PASSWORD || '';
};
const getHost = ()=>{
    return process.env.HOST || 'localhost';
};
const getPort = ()=>{
    return parseInt(process.env.PORT || '3000', 10);
};
const getNodeEnv = ()=>{
    return ("TURBOPACK compile-time value", "development") || 'development';
};
const getGithubUrl = ()=>{
    return 'https://github.com/canva-clone/canva-clone';
};
const getDemoCredentials = ()=>{
    return {
        email: process.env.AUTH_DEMO_USERNAME || '',
        password: process.env.AUTH_DEMO_PASSWORD || ''
    };
};
const getGoogleOneTapClientId = ()=>{
    return ("TURBOPACK compile-time value", "") || '';
};
const getStripeSecretKey = ()=>{
    return ("TURBOPACK compile-time value", "sk_test_your_key") || '';
};
const getStripePublishableKey = ()=>{
    return ("TURBOPACK compile-time value", "pk_test_your_key") || '';
};
const getDefaultLocale = ()=>{
    return ("TURBOPACK compile-time value", "en") || 'en';
};
}),
"[project]/apps/canva-web/src/utils/config.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KEYS",
    ()=>KEYS,
    "apiUrl",
    ()=>apiUrl,
    "defaultLocale",
    ()=>defaultLocale,
    "googleOneTapClientId",
    ()=>googleOneTapClientId,
    "nextApiUrl",
    ()=>nextApiUrl,
    "nodeEnv",
    ()=>nodeEnv,
    "secretCookiePassword",
    ()=>secretCookiePassword,
    "stripePublishableKey",
    ()=>stripePublishableKey
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/config/Env.ts [app-rsc] (ecmascript)");
;
const serverRuntimeConfig = {
    nodeEnv: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getNodeEnv"])(),
    secretCookiePassword: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSecretCookiePassword"])(),
    apiUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getApiUrl"])()
};
const publicRuntimeConfig = {
    nextApiUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getNextApiUrl"])(),
    defaultLocale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDefaultLocale"])(),
    googleOneTapClientId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getGoogleOneTapClientId"])(),
    stripeSecretKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStripeSecretKey"])(),
    stripePublishableKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStripePublishableKey"])()
};
const { apiUrl, nextApiUrl, secretCookiePassword, defaultLocale, nodeEnv, googleOneTapClientId, stripePublishableKey } = {
    ...serverRuntimeConfig,
    ...publicRuntimeConfig
};
const KEYS = {
    AUTH_COOKIE_KEY: 'user-session',
    USER_ID_KEY: 'user-id',
    AUTH_HEADER_TOKEN_KEY: 'Authorization'
};
}),
"[project]/apps/canva-web/src/utils/session.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sessionOptions",
    ()=>sessionOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/config.ts [app-rsc] (ecmascript)");
;
const sessionOptions = {
    password: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["secretCookiePassword"],
    cookieName: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY,
    cookieOptions: {
        secure: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nodeEnv"] === "production",
        httpOnly: true,
        sameSite: "lax",
        path: "/"
    }
};
}),
"[project]/apps/canva-web/src/utils/minifier/mapping.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "USER_MAPPING",
    ()=>USER_MAPPING
]);
const USER_MAPPING = {
    id: 'a',
    provider: 'b',
    discoverFrom: 'c',
    confirmed: 'd',
    blocked: 'e',
    gender: 'f',
    birthday: 'g',
    avatar: 'h',
    deviceToken: 'i',
    createdAt: 'j',
    updatedAt: 'k',
    firstName: 'l',
    lastName: 'm',
    phone: 'n',
    username: 'o',
    email: 'p',
    password: 'q',
    given_name: 'r',
    family_name: 's'
};
}),
"[project]/apps/canva-web/src/utils/minifier/index.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "pack",
    ()=>pack,
    "unpack",
    ()=>unpack
]);
function getAlphabetCharByOrder(order) {
    const alphabetLength = 26;
    if (order <= alphabetLength) {
        return String.fromCharCode(96 + order); // 'a' là 97
    } else {
        const firstCharOrder = Math.floor((order - 1) / alphabetLength);
        const secondCharOrder = (order - 1) % alphabetLength + 1;
        const firstChar = String.fromCharCode(96 + firstCharOrder);
        const secondChar = String.fromCharCode(96 + secondCharOrder);
        return firstChar + secondChar;
    }
}
const pack = (obj, mapping = {}, charCode = 1)=>{
    if (typeof obj !== "object" || obj === null) {
        return [
            obj,
            mapping
        ];
    }
    if (Array.isArray(obj)) {
        const packedArray = [];
        for (const item of obj){
            const [packedItem, updatedMapping] = pack(item, mapping, charCode);
            packedArray.push(packedItem);
            mapping = updatedMapping;
        }
        return [
            packedArray,
            mapping
        ];
    }
    const packedObj = {};
    for(const key in obj){
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            if (!mapping[key]) {
                mapping[key] = getAlphabetCharByOrder(charCode);
                charCode++;
            }
            const [packedValue, updatedMapping] = pack(obj[key], mapping, charCode);
            packedObj[mapping[key] || key] = packedValue;
            charCode = Math.max(charCode, Object.keys(updatedMapping).length + 1);
            mapping = {
                ...mapping,
                ...updatedMapping
            };
        }
    }
    return [
        packedObj,
        mapping
    ];
};
const unpack = (packed, dataMapping)=>{
    if (!packed) {
        return packed;
    }
    if (Array.isArray(packed)) {
        const unpackedArray = [];
        for (const item of packed){
            unpackedArray.push(unpack(item, dataMapping));
        }
        return unpackedArray;
    }
    if (typeof packed === "object") {
        const unpackedObj = {};
        for(const key in packed){
            if (Object.prototype.hasOwnProperty.call(packed, key)) {
                const originalKey = Object.keys(dataMapping).find((k)=>dataMapping[k] === key) || key;
                unpackedObj[originalKey] = unpack(packed[key]);
            }
        }
        return unpackedObj;
    }
    return packed;
};
;
}),
"[project]/apps/canva-web/src/core/actions/session.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"7f0e6530587c75d99be46b812eaa2763d2ec45ff60":"getSessionData","7f6816a44ed9c2dd9cc55984bd7f96ec74ef345552":"getCookie","7f89098b8e99f86923cad23ff2052073772a2ee4a9":"saveSessionTempSecureData","7fa8b0d507b64353b0f2f16f579a1862eba1e859ed":"getSession","7fb0511a6c6f1b1902b584f1dae5cdfff9be370223":"signOut","7fe1cb47f153b3e59f0d3c51437b38fcceedace7ac":"getSessionUser","7ff62addc80c5374c7e1ba5c668f963f0f3ba22af5":"updateSession","7ffa690f57721973faa88780168779265dcfdfceb3":"removeSessionTempSecureData"},"",""] */ __turbopack_context__.s([
    "getCookie",
    ()=>getCookie,
    "getSession",
    ()=>getSession,
    "getSessionData",
    ()=>getSessionData,
    "getSessionUser",
    ()=>getSessionUser,
    "removeSessionTempSecureData",
    ()=>removeSessionTempSecureData,
    "saveSessionTempSecureData",
    ()=>saveSessionTempSecureData,
    "signOut",
    ()=>signOut,
    "updateSession",
    ()=>updateSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$iron$2d$session$40$8$2e$0$2e$4$2f$node_modules$2f$iron$2d$session$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/iron-session@8.0.4/node_modules/iron-session/dist/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/minifier/mapping.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/minifier/index.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
const getCookie = async (name, cookies = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])=>{
    const cookieStore = await cookies();
    const cookieData = cookieStore.get(name);
    return cookieData?.value;
};
const getSession = async (cookieStore)=>{
    if (!cookieStore) {
        cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    }
    return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$iron$2d$session$40$8$2e$0$2e$4$2f$node_modules$2f$iron$2d$session$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getIronSession"])(cookieStore, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionOptions"]);
};
const getSessionData = async ()=>{
    const session = await getSession();
    const user = session?.user ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["unpack"])(JSON.parse(session?.user), __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["USER_MAPPING"]) : null;
    return {
        ...session,
        user
    };
};
const getSessionUser = async ()=>{
    const session = await getSession();
    return session?.user ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["unpack"])(JSON.parse(session?.user), __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["USER_MAPPING"]) : null;
};
const updateSession = async ({ token, user, isDemo })=>{
    if (!token || !user) {
        return;
    }
    // Update session token
    const session = await getSession();
    const userPacked = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pack"])(user, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["USER_MAPPING"]);
    session.token = token;
    session.user = JSON.stringify(userPacked[0]);
    if (isDemo) {
        session.isDemo = true;
    }
    await session.save();
};
const signOut = async ()=>{
    const session = await getSession();
    session.destroy();
    return true;
};
const saveSessionTempSecureData = async (obj)=>{
    try {
        const session = await getSession();
        if (!obj) {
            return;
        }
        session.temp = obj;
        await session.save();
    } catch (e) {
        console.log("Save the temp secure data failed.", e);
    }
};
const removeSessionTempSecureData = async ()=>{
    try {
        const session = await getSession();
        delete session.temp;
        await session.save();
    } catch (e) {
        console.log("Remove the temp secure data failed.", e);
    }
};
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getCookie,
    getSession,
    getSessionData,
    getSessionUser,
    updateSession,
    signOut,
    saveSessionTempSecureData,
    removeSessionTempSecureData
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCookie, "7f6816a44ed9c2dd9cc55984bd7f96ec74ef345552", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSession, "7fa8b0d507b64353b0f2f16f579a1862eba1e859ed", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSessionData, "7f0e6530587c75d99be46b812eaa2763d2ec45ff60", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getSessionUser, "7fe1cb47f153b3e59f0d3c51437b38fcceedace7ac", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateSession, "7ff62addc80c5374c7e1ba5c668f963f0f3ba22af5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(signOut, "7fb0511a6c6f1b1902b584f1dae5cdfff9be370223", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(saveSessionTempSecureData, "7f89098b8e99f86923cad23ff2052073772a2ee4a9", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(removeSessionTempSecureData, "7ffa690f57721973faa88780168779265dcfdfceb3", null);
}),
"[project]/apps/canva-web/src/app/[locale]/(blog)/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_36907aa9$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/inter_36907aa9.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$manrope_aeca2aa$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/manrope_aeca2aa.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/blog/siteMetaData.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/blog/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$providers$2f$TranslateProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/providers/TranslateProvider.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getMessages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getMessages$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-intl@4.5.5_@swc+helper_963d8c98ee1cae93029c5b8d254afc3e/node_modules/next-intl/dist/esm/development/server/react-server/getMessages.js [app-rsc] (ecmascript) <export default as getMessages>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/Footer.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/Header.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/session.ts [app-rsc] (ecmascript)");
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
const metadata = {
    metadataBase: new URL(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].siteUrl),
    title: {
        template: `%s | ${__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].title}`,
        default: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].title
    },
    description: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].description,
    openGraph: {
        title: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].title,
        description: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].description,
        url: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].siteUrl,
        siteName: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].title,
        images: [
            __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].socialBanner
        ],
        locale: 'en_US',
        type: 'website'
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1
        }
    },
    twitter: {
        card: 'summary_large_image',
        title: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].title,
        images: [
            __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$siteMetaData$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].socialBanner
        ]
    }
};
const RootBlogLayout = async ({ children, params })=>{
    const { locale } = await params;
    const [messages, userSession] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getMessages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getMessages$3e$__["getMessages"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSession"])()
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$blog$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cx"])(__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_36907aa9$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].variable, __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$manrope_aeca2aa$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].variable, 'font-mr bg-light dark:bg-dark'),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$providers$2f$TranslateProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TranslationProvider"], {
                locale: locale,
                messages: messages,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex min-h-screen flex-col",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Header"], {
                            isDemo: !!userSession?.isDemo
                        }, void 0, false, {
                            fileName: "[project]/apps/canva-web/src/app/[locale]/(blog)/layout.tsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                            className: "flex-1 container mx-auto max-w-7xl",
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/apps/canva-web/src/app/[locale]/(blog)/layout.tsx",
                            lineNumber: 80,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Footer"], {}, void 0, false, {
                            fileName: "[project]/apps/canva-web/src/app/[locale]/(blog)/layout.tsx",
                            lineNumber: 83,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/canva-web/src/app/[locale]/(blog)/layout.tsx",
                    lineNumber: 78,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/app/[locale]/(blog)/layout.tsx",
                lineNumber: 77,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/apps/canva-web/src/app/[locale]/(blog)/layout.tsx",
            lineNumber: 70,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/app/[locale]/(blog)/layout.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = RootBlogLayout;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__da9a6049._.js.map