module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/apps/canva-web/src/app/global-error.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/apps/canva-web/src/app/global-error.tsx [app-rsc] (ecmascript)"));
}),
"[project]/apps/canva-web/src/app/not-found.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/apps/canva-web/src/app/not-found.tsx [app-rsc] (ecmascript)"));
}),
"[project]/apps/canva-web/src/app/[locale]/(main)/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/apps/canva-web/src/app/[locale]/(main)/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/apps/canva-web/src/services/helpers.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/apps/canva-web/src/services/base-request.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/config.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/helpers.ts [app-rsc] (ecmascript)");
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
    const { token: userToken } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSessionData"])();
    const serverHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["forwardRequestHeaders"])(headers);
    if (userToken) {
        serverHeaders[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${userToken}`;
    }
    return baseRequest(url, {
        ...options,
        headers: serverHeaders
    });
}
async function nextRequest(url, options) {
    const { headers = {} } = options;
    // Prepare headers for client-side proxy requests
    const proxyHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["forwardRequestHeaders"])(headers);
    return baseRequest(url, {
        ...options,
        headers: proxyHeaders
    });
}
const $get = async (url, headers, revalidate)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "GET",
        headers,
        revalidate
    });
const $post = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "POST",
        body,
        headers
    });
const $put = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "PUT",
        body,
        headers
    });
const $delete = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "DELETE",
        body,
        headers
    });
const $upload = async (url, formData)=>{
    const headers = {};
    const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCookie"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY);
    if (token) {
        headers[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${token}`;
    }
    return baseRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "POST",
        body: formData,
        headers
    });
};
const $nextFetch = async (url, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "GET",
        headers,
        revalidate
    });
const $nextPost = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "POST",
        body,
        headers,
        revalidate
    });
const $nextPatch = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "PATCH",
        body,
        headers,
        revalidate
    });
const $nextPut = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "PUT",
        body,
        headers,
        revalidate
    });
const $nextDelete = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "DELETE",
        body,
        headers
    });
const $nextUpload = async (url, formData)=>{
    const headers = {};
    const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCookie"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY);
    if (token) {
        headers[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${token}`;
    }
    return nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "POST",
        body: formData,
        headers
    });
};
;
}),
"[project]/apps/canva-web/src/services/auth.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "changePassword",
    ()=>changePassword,
    "createUser",
    ()=>createUser,
    "disableOTP",
    ()=>disableOTP,
    "disableTwoFactor",
    ()=>disableTwoFactor,
    "enableOTP",
    ()=>enableOTP,
    "enableTwoFactor",
    ()=>enableTwoFactor,
    "forgotPassword",
    ()=>forgotPassword,
    "generateTotpData",
    ()=>generateTotpData,
    "getCurrentUser",
    ()=>getCurrentUser,
    "logUserIn",
    ()=>logUserIn,
    "resetPassword",
    ()=>resetPassword,
    "saveTotpSecret",
    ()=>saveTotpSecret,
    "updateDiscoverFrom",
    ()=>updateDiscoverFrom,
    "updateUserProfile",
    ()=>updateUserProfile,
    "updateUsername",
    ()=>updateUsername,
    "uploadAvatar",
    ()=>uploadAvatar,
    "userLogInGoogleOneTap",
    ()=>userLogInGoogleOneTap,
    "userLogInProvider",
    ()=>userLogInProvider,
    "validateTotp",
    ()=>validateTotp,
    "verifyOtp",
    ()=>verifyOtp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/base-request.service.ts [app-rsc] (ecmascript)");
;
async function logUserIn(email, password, totpCode) {
    const body = {
        identifier: email
    };
    if (password) body.password = password;
    if (totpCode) body.totpCode = totpCode;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/local`, body);
}
async function verifyOtp(email, code, type) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/verify-code`, {
        email,
        code,
        type
    });
}
async function generateTotpData() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/generate-totp-secret`);
}
async function saveTotpSecret(secret, code) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/save-totp-secret`, {
        secret,
        code
    });
}
async function enableTwoFactor(password, totpCode) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/enable-two-factor`, {
        password,
        totpCode
    });
}
async function disableTwoFactor(password) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/disable-two-factor`, {
        password
    });
}
async function validateTotp() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextFetch"])(`/auth/totp-enabled`);
}
async function enableOTP(password) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/enable-otp`, {
        password
    });
}
async function disableOTP(password) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/disable-otp`, {
        password
    });
}
async function userLogInProvider(provider) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextFetch"])(`/auth/${provider}/callback${location.search}`);
}
async function userLogInGoogleOneTap(payload) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/google-one-tap-callback`, payload);
}
async function forgotPassword(email) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/forgot-password`, {
        email
    });
}
async function changePassword(payload) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/change-password`, payload);
}
async function resetPassword(code, password) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/reset-password`, {
        code,
        password,
        passwordConfirmation: password
    });
}
async function createUser(payload) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/local/register`, payload);
}
async function getCurrentUser() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextFetch"])(`/users/me`, undefined, 0);
}
async function updateUserProfile(user) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPut"])(`/me`, user);
}
async function uploadAvatar(formData) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextUpload"])(`/upload-avatar`, formData);
}
async function updateDiscoverFrom(selection) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPut"])(`/me`, {
        discoverFrom: selection
    });
}
async function updateUsername(username) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["$nextPut"])(`/me`, {
        username
    });
}
;
}),
"[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "DemoPageClient",
    ()=>DemoPageClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const DemoPageClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call DemoPageClient() from the server but DemoPageClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx <module evaluation>", "DemoPageClient");
}),
"[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

// This file is generated by next-core EcmascriptClientReferenceModule.
__turbopack_context__.s([
    "DemoPageClient",
    ()=>DemoPageClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const DemoPageClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call DemoPageClient() from the server but DemoPageClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx", "DemoPageClient");
}),
"[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$app$2f5b$locale$5d2f28$main$292f28$auth$292f$demo$2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$app$2f5b$locale$5d2f28$main$292f28$auth$292f$demo$2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$app$2f5b$locale$5d2f28$main$292f28$auth$292f$demo$2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DemoPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/config/Env.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/auth.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$app$2f5b$locale$5d2f28$main$292f28$auth$292f$demo$2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/client.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
async function DemoPage() {
    const { email, password } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDemoCredentials"])();
    if (!email || !password) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const loginResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["logUserIn"])(email, password);
    if (!loginResult.data?.jwt || !loginResult.data?.user) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$app$2f5b$locale$5d2f28$main$292f28$auth$292f$demo$2f$client$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DemoPageClient"], {
        jwt: loginResult.data?.jwt,
        user: loginResult.data?.user
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/page.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),
"[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/apps/canva-web/src/app/[locale]/(main)/(auth)/demo/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1f603f7d._.js.map