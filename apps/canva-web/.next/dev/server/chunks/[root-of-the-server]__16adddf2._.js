module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[project]/apps/canva-web/config/Env.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/apps/canva-web/src/utils/config.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/config/Env.ts [app-route] (ecmascript)");
;
const serverRuntimeConfig = {
    nodeEnv: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNodeEnv"])(),
    secretCookiePassword: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSecretCookiePassword"])(),
    apiUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getApiUrl"])()
};
const publicRuntimeConfig = {
    nextApiUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNextApiUrl"])(),
    defaultLocale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultLocale"])(),
    googleOneTapClientId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGoogleOneTapClientId"])(),
    stripeSecretKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStripeSecretKey"])(),
    stripePublishableKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStripePublishableKey"])()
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
"[project]/apps/canva-web/src/utils/session.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sessionOptions",
    ()=>sessionOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/config.ts [app-route] (ecmascript)");
;
const sessionOptions = {
    password: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["secretCookiePassword"],
    cookieName: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY,
    cookieOptions: {
        secure: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nodeEnv"] === "production",
        httpOnly: true,
        sameSite: "lax",
        path: "/"
    }
};
}),
"[project]/apps/canva-web/src/utils/minifier/mapping.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/apps/canva-web/src/utils/minifier/index.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/apps/canva-web/src/core/actions/session.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$iron$2d$session$40$8$2e$0$2e$4$2f$node_modules$2f$iron$2d$session$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/iron-session@8.0.4/node_modules/iron-session/dist/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/session.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/minifier/mapping.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/minifier/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-route] (ecmascript)");
;
;
;
;
;
;
const getCookie = async (name, cookies = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])=>{
    const cookieStore = await cookies();
    const cookieData = cookieStore.get(name);
    return cookieData?.value;
};
const getSession = async (cookieStore)=>{
    if (!cookieStore) {
        cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    }
    return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$iron$2d$session$40$8$2e$0$2e$4$2f$node_modules$2f$iron$2d$session$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getIronSession"])(cookieStore, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sessionOptions"]);
};
const getSessionData = async ()=>{
    const session = await getSession();
    const user = session?.user ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unpack"])(JSON.parse(session?.user), __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["USER_MAPPING"]) : null;
    return {
        ...session,
        user
    };
};
const getSessionUser = async ()=>{
    const session = await getSession();
    return session?.user ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unpack"])(JSON.parse(session?.user), __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["USER_MAPPING"]) : null;
};
const updateSession = async ({ token, user, isDemo })=>{
    if (!token || !user) {
        return;
    }
    // Update session token
    const session = await getSession();
    const userPacked = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pack"])(user, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$minifier$2f$mapping$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["USER_MAPPING"]);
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
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getCookie,
    getSession,
    getSessionData,
    getSessionUser,
    updateSession,
    signOut,
    saveSessionTempSecureData,
    removeSessionTempSecureData
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getCookie, "7f6816a44ed9c2dd9cc55984bd7f96ec74ef345552", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getSession, "7fa8b0d507b64353b0f2f16f579a1862eba1e859ed", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getSessionData, "7f0e6530587c75d99be46b812eaa2763d2ec45ff60", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(getSessionUser, "7fe1cb47f153b3e59f0d3c51437b38fcceedace7ac", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(updateSession, "7ff62addc80c5374c7e1ba5c668f963f0f3ba22af5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(signOut, "7fb0511a6c6f1b1902b584f1dae5cdfff9be370223", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(saveSessionTempSecureData, "7f89098b8e99f86923cad23ff2052073772a2ee4a9", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(removeSessionTempSecureData, "7ffa690f57721973faa88780168779265dcfdfceb3", null);
}),
"[project]/apps/canva-web/src/services/helpers.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "forwardRequestHeaders",
    ()=>forwardRequestHeaders
]);
const forwardRequestHeaders = async (headers = {})=>{
    // Get cookies from the browser for client-side requests
    const cookies = typeof document !== 'undefined' ? document.cookie : '';
    return {
        ...headers,
        "Content-Type": "application/json",
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        ...cookies && {
            'Cookie': cookies
        }
    };
};
}),
"[project]/apps/canva-web/src/services/base-request.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// import { getNodeEnv } from "@/config/Env";
__turbopack_context__.s([
    "$delete",
    ()=>$delete,
    "$get",
    ()=>$get,
    "$nextDelete",
    ()=>$nextDelete,
    "$nextFetch",
    ()=>$nextFetch,
    "$nextPatch",
    ()=>$nextPatch,
    "$nextPost",
    ()=>$nextPost,
    "$nextPut",
    ()=>$nextPut,
    "$nextUpload",
    ()=>$nextUpload,
    "$post",
    ()=>$post,
    "$put",
    ()=>$put,
    "$upload",
    ()=>$upload
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/session.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/config.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/helpers.ts [app-route] (ecmascript)");
;
;
;
const baseRequest = async (url, options)=>{
    const { method, body, headers = {}, revalidate } = options;
    const nextOptions = {
        revalidate: method === 'GET' ? 10 : undefined
    };
    if (revalidate !== undefined) {
        // Custom revalidate
        nextOptions.revalidate = revalidate;
    }
    try {
        // const start = Date.now();
        const res = await fetch(url, {
            method,
            body: body ? JSON.stringify(body) : null,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            },
            next: {
                ...nextOptions
            },
            cache: nextOptions.revalidate ? 'force-cache' : 'no-store'
        });
        // const end = Date.now();
        const result = await res.json();
        // Log slow requests in development
        // if (getNodeEnv() === "development" && !isProxy) {
        //   const responseTimeValid = 3e3,
        //     responseTime = end - start,
        //     logColor = responseTime > responseTimeValid ? "\x1b[33m%s\x1b[0m" : "\x1b[32m%s\x1b[0m";
        //   if (responseTime > responseTimeValid) {
        //     console.log(logColor, `${method} ${url} in ${(end - start) / 1e3}s`);
        //   }
        // }
        if (res.ok) {
            return result;
        }
        console.warn("\x1b[31m", `${method} ${url} failed!`);
        return result;
    } catch (error) {
        // console.log('API Error:', url);
        // console.log('API Error:', headers);
        // console.log('Error', error);
        return {
            error: {
                detail: error,
                message: error instanceof Error ? error.message : 'Unknown error',
                name: error instanceof Error ? error.name : 'Error',
                status: error?.status || 500
            }
        };
    }
};
async function serverRequest(url, options) {
    const { headers = {} } = options;
    const { token: userToken } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSessionData"])();
    const serverHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["forwardRequestHeaders"])(headers);
    if (userToken) {
        serverHeaders[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${userToken}`;
    }
    return baseRequest(url, {
        ...options,
        headers: serverHeaders
    });
}
async function nextRequest(url, options) {
    const { headers = {} } = options;
    // Prepare headers for client-side proxy requests
    const proxyHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["forwardRequestHeaders"])(headers);
    return baseRequest(url, {
        ...options,
        headers: proxyHeaders
    });
}
const $get = async (url, headers, revalidate)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "GET",
        headers,
        revalidate
    });
const $post = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "POST",
        body,
        headers
    });
const $put = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "PUT",
        body,
        headers
    });
const $delete = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "DELETE",
        body,
        headers
    });
const $upload = async (url, formData)=>{
    const headers = {};
    const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCookie"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY);
    if (token) {
        headers[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${token}`;
    }
    return baseRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "POST",
        body: formData,
        headers
    });
};
const $nextFetch = async (url, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "GET",
        headers,
        revalidate
    });
const $nextPost = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "POST",
        body,
        headers,
        revalidate
    });
const $nextPatch = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "PATCH",
        body,
        headers,
        revalidate
    });
const $nextPut = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "PUT",
        body,
        headers,
        revalidate
    });
const $nextDelete = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "DELETE",
        body,
        headers
    });
const $nextUpload = async (url, formData)=>{
    const headers = {};
    const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCookie"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY);
    if (token) {
        headers[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${token}`;
    }
    return nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "POST",
        body: formData,
        headers
    });
};
;
}),
"[project]/apps/canva-web/src/app/api/configuration/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/base-request.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/server.js [app-route] (ecmascript)");
;
;
async function GET(req) {
    try {
        const result = await doRequest();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch (error) {
        console.error('Get configuration error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal server error'
        }, {
            status: 500
        });
    }
}
function doRequest() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["$get"])(`/configuration`, undefined, 0);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__16adddf2._.js.map