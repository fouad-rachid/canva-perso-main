module.exports = [
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/lib/incremental-cache/tags-manifest.external.js [external] (next/dist/server/lib/incremental-cache/tags-manifest.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/tags-manifest.external.js", () => require("next/dist/server/lib/incremental-cache/tags-manifest.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/apps/canva-web/src/i18n/config.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getRequestConfig$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__$3c$export__default__as__getRequestConfig$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-intl@4.5.5_@swc+helper_963d8c98ee1cae93029c5b8d254afc3e/node_modules/next-intl/dist/esm/development/server/react-server/getRequestConfig.js [middleware] (ecmascript) <export default as getRequestConfig>");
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
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getRequestConfig$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__$3c$export__default__as__getRequestConfig$3e$__["getRequestConfig"])(async ({ requestLocale })=>{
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
"[project]/apps/canva-web/src/utils/minifier/index.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/apps/canva-web/config/Env.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/apps/canva-web/src/utils/config.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/config/Env.ts [middleware] (ecmascript)");
;
const serverRuntimeConfig = {
    nodeEnv: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getNodeEnv"])(),
    secretCookiePassword: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getSecretCookiePassword"])(),
    apiUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getApiUrl"])()
};
const publicRuntimeConfig = {
    nextApiUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getNextApiUrl"])(),
    defaultLocale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getDefaultLocale"])(),
    googleOneTapClientId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getGoogleOneTapClientId"])(),
    stripeSecretKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getStripeSecretKey"])(),
    stripePublishableKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getStripePublishableKey"])()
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
"[project]/apps/canva-web/src/utils/minifier/mapping.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/apps/canva-web/src/utils/helpers/index.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "checkServer",
    ()=>checkServer,
    "consoleWarningMessage",
    ()=>consoleWarningMessage,
    "generateNonce",
    ()=>generateNonce,
    "getApiUrl",
    ()=>getApiUrl,
    "getSearchParams",
    ()=>getSearchParams,
    "getSearchParamsByReq",
    ()=>getSearchParamsByReq,
    "isLocalhost",
    ()=>isLocalhost,
    "unpackUserProfile",
    ()=>unpackUserProfile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/minifier/index.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/config.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/minifier/mapping.ts [middleware] (ecmascript)");
;
;
;
const getApiUrl = ()=>{
    if (checkServer()) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["apiUrl"];
    }
    //TURBOPACK unreachable
    ;
};
const getSearchParams = (searchParams)=>{
    const params = {};
    if (searchParams) {
        searchParams.forEach(function(val, key) {
            params[key] = val;
        });
    }
    return params;
};
const getSearchParamsByReq = (req)=>{
    if (!req) {
        return {};
    }
    return getSearchParams(req.nextUrl?.searchParams);
};
const unpackUserProfile = (user)=>{
    return user ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["unpack"])(JSON.parse(user), __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["USER_MAPPING"]) : null;
};
const generateNonce = ()=>{
    // Generate a cryptographically secure nonce using Web Crypto API
    const nonceArray = new Uint8Array(16);
    globalThis.crypto.getRandomValues(nonceArray);
    const nonce = Buffer.from(nonceArray).toString("base64");
    return nonce;
};
// https://github.com/iliakan/detect-node
const checkServer = ()=>("TURBOPACK compile-time value", "undefined") === "undefined";
// Object.prototype.toString.call(global.process) === "[object process]";
function isLocalhost() {
    if (checkServer()) {
        return false;
    }
    //TURBOPACK unreachable
    ;
    const domainName = undefined;
    const port = undefined;
}
const consoleWarningMessage = ()=>{
    if (isLocalhost()) {
        return;
    }
    // Logo
    console.log("%cWarning", [
        "font-size: 30px",
        "color: red",
        "font-weight: bold"
    ].join(";"));
    const msg = "%cUsing this console may allow attackers to impersonate you and steal your information using an attack called Self-XSS. Do not enter or paste code that you do not understand.", styles = [
        "font-size: 12px",
        "font-family: monospace",
        "background: white",
        "display: inline-block",
        "color: black",
        "padding: 8px 19px",
        "border: 1px dashed"
    ].join(";");
    console.log(msg, styles);
};
;
}),
"[project]/apps/canva-web/src/core/guards/appRoutes.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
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
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[project]/apps/canva-web/src/utils/session.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sessionOptions",
    ()=>sessionOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/config.ts [middleware] (ecmascript)");
;
const sessionOptions = {
    password: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["secretCookiePassword"],
    cookieName: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY,
    cookieOptions: {
        secure: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["nodeEnv"] === "production",
        httpOnly: true,
        sameSite: "lax",
        path: "/"
    }
};
}),
"[project]/apps/canva-web/src/core/actions/session.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/headers.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$iron$2d$session$40$8$2e$0$2e$4$2f$node_modules$2f$iron$2d$session$2f$dist$2f$index$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/iron-session@8.0.4/node_modules/iron-session/dist/index.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$session$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/session.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/minifier/mapping.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/minifier/index.ts [middleware] (ecmascript)");
"use server";
;
;
;
;
;
const getCookie = async (name, cookies = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["cookies"])=>{
    const cookieStore = await cookies();
    const cookieData = cookieStore.get(name);
    return cookieData?.value;
};
const getSession = async (cookieStore)=>{
    if (!cookieStore) {
        cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["cookies"])();
    }
    return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$iron$2d$session$40$8$2e$0$2e$4$2f$node_modules$2f$iron$2d$session$2f$dist$2f$index$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["getIronSession"])(cookieStore, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$session$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["sessionOptions"]);
};
const getSessionData = async ()=>{
    const session = await getSession();
    const user = session?.user ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["unpack"])(JSON.parse(session?.user), __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["USER_MAPPING"]) : null;
    return {
        ...session,
        user
    };
};
const getSessionUser = async ()=>{
    const session = await getSession();
    return session?.user ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["unpack"])(JSON.parse(session?.user), __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["USER_MAPPING"]) : null;
};
const updateSession = async ({ token, user, isDemo })=>{
    if (!token || !user) {
        return;
    }
    // Update session token
    const session = await getSession();
    const userPacked = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["pack"])(user, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["USER_MAPPING"]);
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
}),
"[project]/apps/canva-web/src/proxy.ts [middleware] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "default",
    ()=>middleware
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/server.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$middleware$2f$middleware$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-intl@4.5.5_@swc+helper_963d8c98ee1cae93029c5b8d254afc3e/node_modules/next-intl/dist/esm/development/middleware/middleware.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$i18n$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/i18n/config.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$helpers$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/helpers/index.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$guards$2f$appRoutes$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/guards/appRoutes.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/session.ts [middleware] (ecmascript)");
;
;
;
;
;
;
const handleI18nRouting = (request)=>Promise.resolve((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$middleware$2f$middleware$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["default"])({
        localePrefix: 'as-needed',
        defaultLocale: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$i18n$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["defaultLocale"],
        locales: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$i18n$2f$config$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["supportedLocales"],
        localeDetection: false
    })(request));
async function middleware(request) {
    const { headers, nextUrl, url, method } = request;
    const queryString = nextUrl.searchParams?.toString();
    const query = queryString ? `?${queryString}` : '';
    const pathname = nextUrl?.pathname;
    headers.set('x-pathname', nextUrl.pathname);
    /**
   * CSP helps prevent XSS (Cross-Site Scripting) attacks by allowing only trusted scripts to execute.
   * A nonce allows inline scripts to run only if they match the dynamically generated nonce.
   */ const response = await handleI18nRouting(request);
    const nonce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$helpers$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["generateNonce"])();
    response?.headers.set('x-nonce', nonce);
    if (method === 'POST') {
        /**
     * POST Requests: React Client Components / Hydration / Data Fetching
     *   After the initial GET, you might see POST requests for the same URL, which could be due to:
     *   - Next.js Data Fetching (useEffect, useFetcher, or useSWR): Some client-side data-fetching hooks may send POST requests to revalidate data.
     *   - React Actions (Server Actions): If you're using Next.js Server Actions, it uses POST requests to send data to the server for processing.
     *   - Next.js App Router Streaming / RSC (React Server Components): When hydrating or updating components dynamically, Next.js may send POST requests to fetch partial updates.
     *   - Middleware or API Calls: Some internal API calls triggered by the page or middleware can also result in POST requests.
     */ return response;
    }
    const { token } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["getSession"])();
    const isAuthenticatedRoute = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$guards$2f$appRoutes$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["authenticatedRoutes"].find((r)=>{
        const { pathname: privatePathname } = r;
        return pathname.toLowerCase().includes(privatePathname.toLowerCase());
    });
    const isUnauthenticatedRoute = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$guards$2f$appRoutes$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["unauthenticatedRoutes"].some((r)=>pathname.toLowerCase() === r.toLowerCase());
    if (token) {
        // Prevent users from accessing routes if the user is logged in
        if (isUnauthenticatedRoute && pathname !== __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$guards$2f$appRoutes$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["defaultRoute"]) {
            const redirectTo = nextUrl.searchParams.get('redirectTo');
            // console.log('redirectTo', new URL(redirectTo || defaultRoute, url), redirectTo, pathname);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL(redirectTo || __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$guards$2f$appRoutes$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["defaultRoute"], url));
        }
    } else {
        if (isAuthenticatedRoute) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL(`/sign-in?redirectTo=${encodeURIComponent(pathname)}${query}`, url));
        }
    }
    return response;
}
const config = {
    matcher: [
        /**
     * It matches all paths except:
     * 1. /api/ (includes trpc there)
     * 2. /_next/ (Next.js internals)
     * 3. /_proxy/ (OG tags proxying)
     * 4. /_vercel (Vercel internals)
     * 5. /_static (inside of /public)
     * 6. /favicon.ico, /sitemap.xml, /robots.txt (static files)
     * 7. The paths containing a file extension (e.g., .jpg, .png, etc.)
     */ '/((?!api/|_next/|_proxy/|_vercel|_static|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)'
    ]
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d3950e1b._.js.map