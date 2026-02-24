(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/apps/canva-web/src/components/ThemeProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$themes$40$0$2e$4$2e$6_react$2d$dom_a1781a4635338e9843bf95c5370569a6$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-themes@0.4.6_react-dom_a1781a4635338e9843bf95c5370569a6/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
"use client";
;
;
function ThemeProvider({ children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$themes$40$0$2e$4$2e$6_react$2d$dom_a1781a4635338e9843bf95c5370569a6$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/ThemeProvider.tsx",
        lineNumber: 8,
        columnNumber: 10
    }, this);
}
_c = ThemeProvider;
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/i18n/config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-intl@4.5.5_@swc+helper_963d8c98ee1cae93029c5b8d254afc3e/node_modules/next-intl/dist/esm/development/server/react-client/index.js [app-client] (ecmascript)");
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
const __TURBOPACK__default__export__ = _c1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRequestConfig"])(_c = async ({ requestLocale })=>{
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
var _c, _c1;
__turbopack_context__.k.register(_c, "%default%$getRequestConfig");
__turbopack_context__.k.register(_c1, "%default%");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/providers/TranslateProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TranslationProvider",
    ()=>TranslationProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lodash$40$4$2e$17$2e$21$2f$node_modules$2f$lodash$2f$lodash$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lodash@4.17.21/node_modules/lodash/lodash.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$shared$2f$NextIntlClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__NextIntlClientProvider$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-intl@4.5.5_@swc+helper_963d8c98ee1cae93029c5b8d254afc3e/node_modules/next-intl/dist/esm/development/shared/NextIntlClientProvider.js [app-client] (ecmascript) <export default as NextIntlClientProvider>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/i18n/config.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
function TranslationProvider({ children, locale, messages }) {
    // Validate and normalize locale to ensure it's supported
    const validatedLocale = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportedLocales"].includes(locale) ? locale : __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$i18n$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultLocale"];
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$shared$2f$NextIntlClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__NextIntlClientProvider$3e$__["NextIntlClientProvider"], {
        timeZone: timeZone,
        onError: (error)=>{
            // Suppress INVALID_MESSAGE errors during SSR/hydration
            // These can occur when locale context isn't fully initialized
            if (error.code === 'INVALID_MESSAGE') {
                console.warn('Translation error (suppressed):', error.message);
                return;
            }
            console.error('Translation error:', error);
        },
        getMessageFallback: ({ error, key, namespace })=>{
            const nestedMessages = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lodash$40$4$2e$17$2e$21$2f$node_modules$2f$lodash$2f$lodash$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(messages, namespace ?? "");
            if (!nestedMessages) {
                return key; // fallback to key if namespace is missing
            }
            // Handle INVALID_MESSAGE error (locale information issue)
            if (error.code === "INVALID_MESSAGE") {
                return nestedMessages[key] ?? key; // fallback to key if message not found
            }
            // Return a default if message is missing
            if (error.code === "MISSING_MESSAGE") {
                return nestedMessages.default ?? key; // fallback to key if default is also missing
            }
            return nestedMessages[key] ?? key; // fallback to key if specific key not found
        },
        locale: validatedLocale,
        messages: messages,
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/providers/TranslateProvider.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = TranslationProvider;
var _c;
__turbopack_context__.k.register(_c, "TranslationProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/core/actions/data:f5525f [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"7f6816a44ed9c2dd9cc55984bd7f96ec74ef345552":"getCookie"},"apps/canva-web/src/core/actions/session.ts",""] */ __turbopack_context__.s([
    "getCookie",
    ()=>getCookie
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getCookie = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("7f6816a44ed9c2dd9cc55984bd7f96ec74ef345552", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getCookie"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2Vzc2lvbi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIjtcblxuaW1wb3J0IHR5cGUgeyBSZWFkb25seVJlcXVlc3RDb29raWVzIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvd2ViL3NwZWMtZXh0ZW5zaW9uL2FkYXB0ZXJzL3JlcXVlc3QtY29va2llc1wiO1xuaW1wb3J0IHsgY29va2llcyBhcyBOZXh0Q29va2llcyB9IGZyb20gXCJuZXh0L2hlYWRlcnNcIjtcbmltcG9ydCB0eXBlIHsgSXJvblNlc3Npb24gfSBmcm9tIFwiaXJvbi1zZXNzaW9uXCI7XG5pbXBvcnQgeyBnZXRJcm9uU2Vzc2lvbiB9IGZyb20gXCJpcm9uLXNlc3Npb25cIjtcbmltcG9ydCB0eXBlIHsgU2Vzc2lvbkRhdGEgfSBmcm9tIFwiQGNhbnZhLXdlYi9zcmMvdXRpbHMvc2Vzc2lvblwiO1xuaW1wb3J0IHsgc2Vzc2lvbk9wdGlvbnMgfSBmcm9tIFwiQGNhbnZhLXdlYi9zcmMvdXRpbHMvc2Vzc2lvblwiO1xuaW1wb3J0IHsgVVNFUl9NQVBQSU5HIH0gZnJvbSBcIkBjYW52YS13ZWIvc3JjL3V0aWxzL21pbmlmaWVyL21hcHBpbmdcIjtcbmltcG9ydCB7IHBhY2ssIHVucGFjayB9IGZyb20gXCJAY2FudmEtd2ViL3NyYy91dGlscy9taW5pZmllclwiO1xuaW1wb3J0IHsgVXNlck1vZGVsIH0gZnJvbSBcIkBjYW52YS13ZWIvc3JjL21vZGVscy91c2VyLm1vZGVsXCI7XG5cbmV4cG9ydCBjb25zdCBnZXRDb29raWUgPSBhc3luYyAobmFtZTogc3RyaW5nLCBjb29raWVzID0gTmV4dENvb2tpZXMpID0+IHtcbiAgY29uc3QgY29va2llU3RvcmUgPSBhd2FpdCBjb29raWVzKCk7XG4gIGNvbnN0IGNvb2tpZURhdGEgPSBjb29raWVTdG9yZS5nZXQobmFtZSk7XG4gIHJldHVybiBjb29raWVEYXRhPy52YWx1ZTtcbn07XG5cbmV4cG9ydCBjb25zdCBnZXRTZXNzaW9uID0gYXN5bmMgKGNvb2tpZVN0b3JlPzogUmVhZG9ubHlSZXF1ZXN0Q29va2llcyk6IFByb21pc2U8SXJvblNlc3Npb248U2Vzc2lvbkRhdGE+PiA9PiB7XG4gIGlmICghY29va2llU3RvcmUpIHtcbiAgICBjb29raWVTdG9yZSA9IGF3YWl0IE5leHRDb29raWVzKCk7XG4gIH1cbiAgcmV0dXJuIGF3YWl0IGdldElyb25TZXNzaW9uPFNlc3Npb25EYXRhPihjb29raWVTdG9yZSwgc2Vzc2lvbk9wdGlvbnMpO1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFNlc3Npb25EYXRhID0gYXN5bmMgKCkgPT4ge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICBjb25zdCB1c2VyID0gc2Vzc2lvbj8udXNlciA/IHVucGFjayhKU09OLnBhcnNlKHNlc3Npb24/LnVzZXIpLCBVU0VSX01BUFBJTkcpIDogbnVsbDtcbiAgcmV0dXJuIHsgLi4uc2Vzc2lvbiwgdXNlciB9O1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFNlc3Npb25Vc2VyID0gYXN5bmMgKCk6IFByb21pc2U8VXNlck1vZGVsIHwgbnVsbD4gPT4ge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICByZXR1cm4gc2Vzc2lvbj8udXNlciA/IHVucGFjayhKU09OLnBhcnNlKHNlc3Npb24/LnVzZXIpLCBVU0VSX01BUFBJTkcpIDogbnVsbDtcbn07XG5cbmV4cG9ydCBjb25zdCB1cGRhdGVTZXNzaW9uID0gYXN5bmMgKHtcbiAgdG9rZW4sXG4gIHVzZXIsIFxuICBpc0RlbW8sXG59OiB7XG4gIHRva2VuPzogc3RyaW5nO1xuICB1c2VyPzogVXNlck1vZGVsO1xuICBpc0RlbW8/OiBib29sZWFuO1xufSkgPT4ge1xuICBpZiAoIXRva2VuIHx8ICF1c2VyKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gVXBkYXRlIHNlc3Npb24gdG9rZW5cbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oKTtcbiAgY29uc3QgdXNlclBhY2tlZCA9IHBhY2sodXNlciwgVVNFUl9NQVBQSU5HKTtcbiAgXG4gIHNlc3Npb24udG9rZW4gPSB0b2tlbjtcbiAgc2Vzc2lvbi51c2VyID0gSlNPTi5zdHJpbmdpZnkodXNlclBhY2tlZFswXSk7XG4gIFxuICBpZiAoaXNEZW1vKSB7XG4gICAgc2Vzc2lvbi5pc0RlbW8gPSB0cnVlO1xuICB9XG4gIGF3YWl0IHNlc3Npb24uc2F2ZSgpO1xufTtcblxuLyoqXG4gKiBTaWduIG91dCB0aGUgdXNlclxuICovXG5leHBvcnQgY29uc3Qgc2lnbk91dCA9IGFzeW5jICgpID0+IHtcbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oKTtcbiAgc2Vzc2lvbi5kZXN0cm95KCk7XG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBTdG9yZSB0ZW1wIGRhdGEgKHNob3J0LWxpdmVkKSBpbiBzZXNzaW9uIHRvIHRyYW5zZmVyIGRhdGEgZnJvbSBjbGllbnQgdG8gc2VydmVyLlxuICogQHBhcmFtIG9ialxuICogQHJldHVybnNcbiAqL1xuZXhwb3J0IGNvbnN0IHNhdmVTZXNzaW9uVGVtcFNlY3VyZURhdGEgPSBhc3luYyAob2JqOiBhbnkpID0+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICAgIGlmICghb2JqKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNlc3Npb24udGVtcCA9IG9iajtcbiAgICBhd2FpdCBzZXNzaW9uLnNhdmUoKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUubG9nKFwiU2F2ZSB0aGUgdGVtcCBzZWN1cmUgZGF0YSBmYWlsZWQuXCIsIGUpO1xuICB9XG59O1xuXG5leHBvcnQgY29uc3QgcmVtb3ZlU2Vzc2lvblRlbXBTZWN1cmVEYXRhID0gYXN5bmMgKCkgPT4ge1xuICB0cnkge1xuICAgIGNvbnN0IHNlc3Npb24gPSBhd2FpdCBnZXRTZXNzaW9uKCk7XG4gICAgZGVsZXRlIHNlc3Npb24udGVtcDtcbiAgICBhd2FpdCBzZXNzaW9uLnNhdmUoKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUubG9nKFwiUmVtb3ZlIHRoZSB0ZW1wIHNlY3VyZSBkYXRhIGZhaWxlZC5cIiwgZSk7XG4gIH1cbn07XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjZTQVlhIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/core/actions/data:08839a [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"7f0e6530587c75d99be46b812eaa2763d2ec45ff60":"getSessionData"},"apps/canva-web/src/core/actions/session.ts",""] */ __turbopack_context__.s([
    "getSessionData",
    ()=>getSessionData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getSessionData = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("7f0e6530587c75d99be46b812eaa2763d2ec45ff60", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getSessionData"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2Vzc2lvbi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIjtcblxuaW1wb3J0IHR5cGUgeyBSZWFkb25seVJlcXVlc3RDb29raWVzIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvd2ViL3NwZWMtZXh0ZW5zaW9uL2FkYXB0ZXJzL3JlcXVlc3QtY29va2llc1wiO1xuaW1wb3J0IHsgY29va2llcyBhcyBOZXh0Q29va2llcyB9IGZyb20gXCJuZXh0L2hlYWRlcnNcIjtcbmltcG9ydCB0eXBlIHsgSXJvblNlc3Npb24gfSBmcm9tIFwiaXJvbi1zZXNzaW9uXCI7XG5pbXBvcnQgeyBnZXRJcm9uU2Vzc2lvbiB9IGZyb20gXCJpcm9uLXNlc3Npb25cIjtcbmltcG9ydCB0eXBlIHsgU2Vzc2lvbkRhdGEgfSBmcm9tIFwiQGNhbnZhLXdlYi9zcmMvdXRpbHMvc2Vzc2lvblwiO1xuaW1wb3J0IHsgc2Vzc2lvbk9wdGlvbnMgfSBmcm9tIFwiQGNhbnZhLXdlYi9zcmMvdXRpbHMvc2Vzc2lvblwiO1xuaW1wb3J0IHsgVVNFUl9NQVBQSU5HIH0gZnJvbSBcIkBjYW52YS13ZWIvc3JjL3V0aWxzL21pbmlmaWVyL21hcHBpbmdcIjtcbmltcG9ydCB7IHBhY2ssIHVucGFjayB9IGZyb20gXCJAY2FudmEtd2ViL3NyYy91dGlscy9taW5pZmllclwiO1xuaW1wb3J0IHsgVXNlck1vZGVsIH0gZnJvbSBcIkBjYW52YS13ZWIvc3JjL21vZGVscy91c2VyLm1vZGVsXCI7XG5cbmV4cG9ydCBjb25zdCBnZXRDb29raWUgPSBhc3luYyAobmFtZTogc3RyaW5nLCBjb29raWVzID0gTmV4dENvb2tpZXMpID0+IHtcbiAgY29uc3QgY29va2llU3RvcmUgPSBhd2FpdCBjb29raWVzKCk7XG4gIGNvbnN0IGNvb2tpZURhdGEgPSBjb29raWVTdG9yZS5nZXQobmFtZSk7XG4gIHJldHVybiBjb29raWVEYXRhPy52YWx1ZTtcbn07XG5cbmV4cG9ydCBjb25zdCBnZXRTZXNzaW9uID0gYXN5bmMgKGNvb2tpZVN0b3JlPzogUmVhZG9ubHlSZXF1ZXN0Q29va2llcyk6IFByb21pc2U8SXJvblNlc3Npb248U2Vzc2lvbkRhdGE+PiA9PiB7XG4gIGlmICghY29va2llU3RvcmUpIHtcbiAgICBjb29raWVTdG9yZSA9IGF3YWl0IE5leHRDb29raWVzKCk7XG4gIH1cbiAgcmV0dXJuIGF3YWl0IGdldElyb25TZXNzaW9uPFNlc3Npb25EYXRhPihjb29raWVTdG9yZSwgc2Vzc2lvbk9wdGlvbnMpO1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFNlc3Npb25EYXRhID0gYXN5bmMgKCkgPT4ge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICBjb25zdCB1c2VyID0gc2Vzc2lvbj8udXNlciA/IHVucGFjayhKU09OLnBhcnNlKHNlc3Npb24/LnVzZXIpLCBVU0VSX01BUFBJTkcpIDogbnVsbDtcbiAgcmV0dXJuIHsgLi4uc2Vzc2lvbiwgdXNlciB9O1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFNlc3Npb25Vc2VyID0gYXN5bmMgKCk6IFByb21pc2U8VXNlck1vZGVsIHwgbnVsbD4gPT4ge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICByZXR1cm4gc2Vzc2lvbj8udXNlciA/IHVucGFjayhKU09OLnBhcnNlKHNlc3Npb24/LnVzZXIpLCBVU0VSX01BUFBJTkcpIDogbnVsbDtcbn07XG5cbmV4cG9ydCBjb25zdCB1cGRhdGVTZXNzaW9uID0gYXN5bmMgKHtcbiAgdG9rZW4sXG4gIHVzZXIsIFxuICBpc0RlbW8sXG59OiB7XG4gIHRva2VuPzogc3RyaW5nO1xuICB1c2VyPzogVXNlck1vZGVsO1xuICBpc0RlbW8/OiBib29sZWFuO1xufSkgPT4ge1xuICBpZiAoIXRva2VuIHx8ICF1c2VyKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gVXBkYXRlIHNlc3Npb24gdG9rZW5cbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oKTtcbiAgY29uc3QgdXNlclBhY2tlZCA9IHBhY2sodXNlciwgVVNFUl9NQVBQSU5HKTtcbiAgXG4gIHNlc3Npb24udG9rZW4gPSB0b2tlbjtcbiAgc2Vzc2lvbi51c2VyID0gSlNPTi5zdHJpbmdpZnkodXNlclBhY2tlZFswXSk7XG4gIFxuICBpZiAoaXNEZW1vKSB7XG4gICAgc2Vzc2lvbi5pc0RlbW8gPSB0cnVlO1xuICB9XG4gIGF3YWl0IHNlc3Npb24uc2F2ZSgpO1xufTtcblxuLyoqXG4gKiBTaWduIG91dCB0aGUgdXNlclxuICovXG5leHBvcnQgY29uc3Qgc2lnbk91dCA9IGFzeW5jICgpID0+IHtcbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oKTtcbiAgc2Vzc2lvbi5kZXN0cm95KCk7XG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBTdG9yZSB0ZW1wIGRhdGEgKHNob3J0LWxpdmVkKSBpbiBzZXNzaW9uIHRvIHRyYW5zZmVyIGRhdGEgZnJvbSBjbGllbnQgdG8gc2VydmVyLlxuICogQHBhcmFtIG9ialxuICogQHJldHVybnNcbiAqL1xuZXhwb3J0IGNvbnN0IHNhdmVTZXNzaW9uVGVtcFNlY3VyZURhdGEgPSBhc3luYyAob2JqOiBhbnkpID0+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICAgIGlmICghb2JqKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNlc3Npb24udGVtcCA9IG9iajtcbiAgICBhd2FpdCBzZXNzaW9uLnNhdmUoKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUubG9nKFwiU2F2ZSB0aGUgdGVtcCBzZWN1cmUgZGF0YSBmYWlsZWQuXCIsIGUpO1xuICB9XG59O1xuXG5leHBvcnQgY29uc3QgcmVtb3ZlU2Vzc2lvblRlbXBTZWN1cmVEYXRhID0gYXN5bmMgKCkgPT4ge1xuICB0cnkge1xuICAgIGNvbnN0IHNlc3Npb24gPSBhd2FpdCBnZXRTZXNzaW9uKCk7XG4gICAgZGVsZXRlIHNlc3Npb24udGVtcDtcbiAgICBhd2FpdCBzZXNzaW9uLnNhdmUoKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUubG9nKFwiUmVtb3ZlIHRoZSB0ZW1wIHNlY3VyZSBkYXRhIGZhaWxlZC5cIiwgZSk7XG4gIH1cbn07XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6ImtUQXlCYSJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/config/Env.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const getApiUrl = ()=>{
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.API_URL || '';
};
const getNextApiUrl = ()=>{
    return (("TURBOPACK compile-time value", "http://localhost:3000") || '') + '/api';
};
const getSecretCookiePassword = ()=>{
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.SECRET_COOKIE_PASSWORD || '';
};
const getHost = ()=>{
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.HOST || 'localhost';
};
const getPort = ()=>{
    return parseInt(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.PORT || '3000', 10);
};
const getNodeEnv = ()=>{
    return ("TURBOPACK compile-time value", "development") || 'development';
};
const getGithubUrl = ()=>{
    return 'https://github.com/canva-clone/canva-clone';
};
const getDemoCredentials = ()=>{
    return {
        email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.AUTH_DEMO_USERNAME || '',
        password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.AUTH_DEMO_PASSWORD || ''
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/utils/config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/config/Env.ts [app-client] (ecmascript)");
;
const serverRuntimeConfig = {
    nodeEnv: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNodeEnv"])(),
    secretCookiePassword: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSecretCookiePassword"])(),
    apiUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getApiUrl"])()
};
const publicRuntimeConfig = {
    nextApiUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNextApiUrl"])(),
    defaultLocale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultLocale"])(),
    googleOneTapClientId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGoogleOneTapClientId"])(),
    stripeSecretKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStripeSecretKey"])(),
    stripePublishableKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStripePublishableKey"])()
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/services/helpers.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/services/base-request.service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$f5525f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/data:f5525f [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$08839a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/data:08839a [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/helpers.ts [app-client] (ecmascript)");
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
    const { token: userToken } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$08839a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getSessionData"])();
    const serverHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRequestHeaders"])(headers);
    if (userToken) {
        serverHeaders[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${userToken}`;
    }
    return baseRequest(url, {
        ...options,
        headers: serverHeaders
    });
}
async function nextRequest(url, options) {
    const { headers = {} } = options;
    // Prepare headers for client-side proxy requests
    const proxyHeaders = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRequestHeaders"])(headers);
    return baseRequest(url, {
        ...options,
        headers: proxyHeaders
    });
}
const $get = async (url, headers, revalidate)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "GET",
        headers,
        revalidate
    });
const $post = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "POST",
        body,
        headers
    });
const $put = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "PUT",
        body,
        headers
    });
const $delete = async (url, body, headers)=>serverRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "DELETE",
        body,
        headers
    });
const $upload = async (url, formData)=>{
    const headers = {};
    const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$f5525f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getCookie"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY);
    if (token) {
        headers[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${token}`;
    }
    return baseRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiUrl"] + url, {
        method: "POST",
        body: formData,
        headers
    });
};
const $nextFetch = async (url, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "GET",
        headers,
        revalidate
    });
const $nextPost = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "POST",
        body,
        headers,
        revalidate
    });
const $nextPatch = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "PATCH",
        body,
        headers,
        revalidate
    });
const $nextPut = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "PUT",
        body,
        headers,
        revalidate
    });
const $nextDelete = async (url, body, headers, revalidate)=>nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "DELETE",
        body,
        headers
    });
const $nextUpload = async (url, formData)=>{
    const headers = {};
    const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$f5525f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getCookie"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KEYS"].AUTH_COOKIE_KEY);
    if (token) {
        headers[__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KEYS"].AUTH_HEADER_TOKEN_KEY] = `Bearer ${token}`;
    }
    return nextRequest(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nextApiUrl"] + url, {
        method: "POST",
        body: formData,
        headers
    });
};
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/services/auth.service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/base-request.service.ts [app-client] (ecmascript)");
;
async function logUserIn(email, password, totpCode) {
    const body = {
        identifier: email
    };
    if (password) body.password = password;
    if (totpCode) body.totpCode = totpCode;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/local`, body);
}
async function verifyOtp(email, code, type) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/verify-code`, {
        email,
        code,
        type
    });
}
async function generateTotpData() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/generate-totp-secret`);
}
async function saveTotpSecret(secret, code) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/save-totp-secret`, {
        secret,
        code
    });
}
async function enableTwoFactor(password, totpCode) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/enable-two-factor`, {
        password,
        totpCode
    });
}
async function disableTwoFactor(password) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/disable-two-factor`, {
        password
    });
}
async function validateTotp() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextFetch"])(`/auth/totp-enabled`);
}
async function enableOTP(password) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/enable-otp`, {
        password
    });
}
async function disableOTP(password) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/disable-otp`, {
        password
    });
}
async function userLogInProvider(provider) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextFetch"])(`/auth/${provider}/callback${location.search}`);
}
async function userLogInGoogleOneTap(payload) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/google-one-tap-callback`, payload);
}
async function forgotPassword(email) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/forgot-password`, {
        email
    });
}
async function changePassword(payload) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/change-password`, payload);
}
async function resetPassword(code, password) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/reset-password`, {
        code,
        password,
        passwordConfirmation: password
    });
}
async function createUser(payload) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/auth/local/register`, payload);
}
async function getCurrentUser() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextFetch"])(`/users/me`, undefined, 0);
}
async function updateUserProfile(user) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPut"])(`/me`, user);
}
async function uploadAvatar(formData) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextUpload"])(`/upload-avatar`, formData);
}
async function updateDiscoverFrom(selection) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPut"])(`/me`, {
        discoverFrom: selection
    });
}
async function updateUsername(username) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPut"])(`/me`, {
        username
    });
}
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/store/useUserStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useUserStore",
    ()=>useUserStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.5_@types+react@_f3568ba13577c41c1469ebf7629d6981/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.5_@types+react@_f3568ba13577c41c1469ebf7629d6981/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
'use client';
;
;
const useUserStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        userData: null,
        isLoggedIn: false,
        hydrated: false,
        setUser: (user)=>set({
                userData: user,
                isLoggedIn: true
            }),
        updateUser: (user)=>set((state)=>({
                    userData: state.userData ? {
                        ...state.userData,
                        ...user
                    } : null
                })),
        logout: ()=>set({
                userData: null,
                isLoggedIn: false
            }),
        setHydrated: ()=>set({
                hydrated: true
            })
    }), {
    name: 'user-data',
    storage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createJSONStorage"])(()=>localStorage),
    skipHydration: false,
    partialize: (state)=>({
            userData: state.userData,
            isLoggedIn: state.isLoggedIn
        }),
    onRehydrateStorage: ()=>(state)=>{
            if (state) {
                state.hydrated = true;
            }
        }
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/core/actions/data:2aefac [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"7fb0511a6c6f1b1902b584f1dae5cdfff9be370223":"signOut"},"apps/canva-web/src/core/actions/session.ts",""] */ __turbopack_context__.s([
    "signOut",
    ()=>signOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var signOut = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("7fb0511a6c6f1b1902b584f1dae5cdfff9be370223", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "signOut"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2Vzc2lvbi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIjtcblxuaW1wb3J0IHR5cGUgeyBSZWFkb25seVJlcXVlc3RDb29raWVzIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvd2ViL3NwZWMtZXh0ZW5zaW9uL2FkYXB0ZXJzL3JlcXVlc3QtY29va2llc1wiO1xuaW1wb3J0IHsgY29va2llcyBhcyBOZXh0Q29va2llcyB9IGZyb20gXCJuZXh0L2hlYWRlcnNcIjtcbmltcG9ydCB0eXBlIHsgSXJvblNlc3Npb24gfSBmcm9tIFwiaXJvbi1zZXNzaW9uXCI7XG5pbXBvcnQgeyBnZXRJcm9uU2Vzc2lvbiB9IGZyb20gXCJpcm9uLXNlc3Npb25cIjtcbmltcG9ydCB0eXBlIHsgU2Vzc2lvbkRhdGEgfSBmcm9tIFwiQGNhbnZhLXdlYi9zcmMvdXRpbHMvc2Vzc2lvblwiO1xuaW1wb3J0IHsgc2Vzc2lvbk9wdGlvbnMgfSBmcm9tIFwiQGNhbnZhLXdlYi9zcmMvdXRpbHMvc2Vzc2lvblwiO1xuaW1wb3J0IHsgVVNFUl9NQVBQSU5HIH0gZnJvbSBcIkBjYW52YS13ZWIvc3JjL3V0aWxzL21pbmlmaWVyL21hcHBpbmdcIjtcbmltcG9ydCB7IHBhY2ssIHVucGFjayB9IGZyb20gXCJAY2FudmEtd2ViL3NyYy91dGlscy9taW5pZmllclwiO1xuaW1wb3J0IHsgVXNlck1vZGVsIH0gZnJvbSBcIkBjYW52YS13ZWIvc3JjL21vZGVscy91c2VyLm1vZGVsXCI7XG5cbmV4cG9ydCBjb25zdCBnZXRDb29raWUgPSBhc3luYyAobmFtZTogc3RyaW5nLCBjb29raWVzID0gTmV4dENvb2tpZXMpID0+IHtcbiAgY29uc3QgY29va2llU3RvcmUgPSBhd2FpdCBjb29raWVzKCk7XG4gIGNvbnN0IGNvb2tpZURhdGEgPSBjb29raWVTdG9yZS5nZXQobmFtZSk7XG4gIHJldHVybiBjb29raWVEYXRhPy52YWx1ZTtcbn07XG5cbmV4cG9ydCBjb25zdCBnZXRTZXNzaW9uID0gYXN5bmMgKGNvb2tpZVN0b3JlPzogUmVhZG9ubHlSZXF1ZXN0Q29va2llcyk6IFByb21pc2U8SXJvblNlc3Npb248U2Vzc2lvbkRhdGE+PiA9PiB7XG4gIGlmICghY29va2llU3RvcmUpIHtcbiAgICBjb29raWVTdG9yZSA9IGF3YWl0IE5leHRDb29raWVzKCk7XG4gIH1cbiAgcmV0dXJuIGF3YWl0IGdldElyb25TZXNzaW9uPFNlc3Npb25EYXRhPihjb29raWVTdG9yZSwgc2Vzc2lvbk9wdGlvbnMpO1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFNlc3Npb25EYXRhID0gYXN5bmMgKCkgPT4ge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICBjb25zdCB1c2VyID0gc2Vzc2lvbj8udXNlciA/IHVucGFjayhKU09OLnBhcnNlKHNlc3Npb24/LnVzZXIpLCBVU0VSX01BUFBJTkcpIDogbnVsbDtcbiAgcmV0dXJuIHsgLi4uc2Vzc2lvbiwgdXNlciB9O1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFNlc3Npb25Vc2VyID0gYXN5bmMgKCk6IFByb21pc2U8VXNlck1vZGVsIHwgbnVsbD4gPT4ge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICByZXR1cm4gc2Vzc2lvbj8udXNlciA/IHVucGFjayhKU09OLnBhcnNlKHNlc3Npb24/LnVzZXIpLCBVU0VSX01BUFBJTkcpIDogbnVsbDtcbn07XG5cbmV4cG9ydCBjb25zdCB1cGRhdGVTZXNzaW9uID0gYXN5bmMgKHtcbiAgdG9rZW4sXG4gIHVzZXIsIFxuICBpc0RlbW8sXG59OiB7XG4gIHRva2VuPzogc3RyaW5nO1xuICB1c2VyPzogVXNlck1vZGVsO1xuICBpc0RlbW8/OiBib29sZWFuO1xufSkgPT4ge1xuICBpZiAoIXRva2VuIHx8ICF1c2VyKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gVXBkYXRlIHNlc3Npb24gdG9rZW5cbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oKTtcbiAgY29uc3QgdXNlclBhY2tlZCA9IHBhY2sodXNlciwgVVNFUl9NQVBQSU5HKTtcbiAgXG4gIHNlc3Npb24udG9rZW4gPSB0b2tlbjtcbiAgc2Vzc2lvbi51c2VyID0gSlNPTi5zdHJpbmdpZnkodXNlclBhY2tlZFswXSk7XG4gIFxuICBpZiAoaXNEZW1vKSB7XG4gICAgc2Vzc2lvbi5pc0RlbW8gPSB0cnVlO1xuICB9XG4gIGF3YWl0IHNlc3Npb24uc2F2ZSgpO1xufTtcblxuLyoqXG4gKiBTaWduIG91dCB0aGUgdXNlclxuICovXG5leHBvcnQgY29uc3Qgc2lnbk91dCA9IGFzeW5jICgpID0+IHtcbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oKTtcbiAgc2Vzc2lvbi5kZXN0cm95KCk7XG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBTdG9yZSB0ZW1wIGRhdGEgKHNob3J0LWxpdmVkKSBpbiBzZXNzaW9uIHRvIHRyYW5zZmVyIGRhdGEgZnJvbSBjbGllbnQgdG8gc2VydmVyLlxuICogQHBhcmFtIG9ialxuICogQHJldHVybnNcbiAqL1xuZXhwb3J0IGNvbnN0IHNhdmVTZXNzaW9uVGVtcFNlY3VyZURhdGEgPSBhc3luYyAob2JqOiBhbnkpID0+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICAgIGlmICghb2JqKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNlc3Npb24udGVtcCA9IG9iajtcbiAgICBhd2FpdCBzZXNzaW9uLnNhdmUoKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUubG9nKFwiU2F2ZSB0aGUgdGVtcCBzZWN1cmUgZGF0YSBmYWlsZWQuXCIsIGUpO1xuICB9XG59O1xuXG5leHBvcnQgY29uc3QgcmVtb3ZlU2Vzc2lvblRlbXBTZWN1cmVEYXRhID0gYXN5bmMgKCkgPT4ge1xuICB0cnkge1xuICAgIGNvbnN0IHNlc3Npb24gPSBhd2FpdCBnZXRTZXNzaW9uKCk7XG4gICAgZGVsZXRlIHNlc3Npb24udGVtcDtcbiAgICBhd2FpdCBzZXNzaW9uLnNhdmUoKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUubG9nKFwiUmVtb3ZlIHRoZSB0ZW1wIHNlY3VyZSBkYXRhIGZhaWxlZC5cIiwgZSk7XG4gIH1cbn07XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjJTQWlFYSJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/core/actions/data:cdc7f5 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"7ff62addc80c5374c7e1ba5c668f963f0f3ba22af5":"updateSession"},"apps/canva-web/src/core/actions/session.ts",""] */ __turbopack_context__.s([
    "updateSession",
    ()=>updateSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var updateSession = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("7ff62addc80c5374c7e1ba5c668f963f0f3ba22af5", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "updateSession"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc2Vzc2lvbi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIjtcblxuaW1wb3J0IHR5cGUgeyBSZWFkb25seVJlcXVlc3RDb29raWVzIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvd2ViL3NwZWMtZXh0ZW5zaW9uL2FkYXB0ZXJzL3JlcXVlc3QtY29va2llc1wiO1xuaW1wb3J0IHsgY29va2llcyBhcyBOZXh0Q29va2llcyB9IGZyb20gXCJuZXh0L2hlYWRlcnNcIjtcbmltcG9ydCB0eXBlIHsgSXJvblNlc3Npb24gfSBmcm9tIFwiaXJvbi1zZXNzaW9uXCI7XG5pbXBvcnQgeyBnZXRJcm9uU2Vzc2lvbiB9IGZyb20gXCJpcm9uLXNlc3Npb25cIjtcbmltcG9ydCB0eXBlIHsgU2Vzc2lvbkRhdGEgfSBmcm9tIFwiQGNhbnZhLXdlYi9zcmMvdXRpbHMvc2Vzc2lvblwiO1xuaW1wb3J0IHsgc2Vzc2lvbk9wdGlvbnMgfSBmcm9tIFwiQGNhbnZhLXdlYi9zcmMvdXRpbHMvc2Vzc2lvblwiO1xuaW1wb3J0IHsgVVNFUl9NQVBQSU5HIH0gZnJvbSBcIkBjYW52YS13ZWIvc3JjL3V0aWxzL21pbmlmaWVyL21hcHBpbmdcIjtcbmltcG9ydCB7IHBhY2ssIHVucGFjayB9IGZyb20gXCJAY2FudmEtd2ViL3NyYy91dGlscy9taW5pZmllclwiO1xuaW1wb3J0IHsgVXNlck1vZGVsIH0gZnJvbSBcIkBjYW52YS13ZWIvc3JjL21vZGVscy91c2VyLm1vZGVsXCI7XG5cbmV4cG9ydCBjb25zdCBnZXRDb29raWUgPSBhc3luYyAobmFtZTogc3RyaW5nLCBjb29raWVzID0gTmV4dENvb2tpZXMpID0+IHtcbiAgY29uc3QgY29va2llU3RvcmUgPSBhd2FpdCBjb29raWVzKCk7XG4gIGNvbnN0IGNvb2tpZURhdGEgPSBjb29raWVTdG9yZS5nZXQobmFtZSk7XG4gIHJldHVybiBjb29raWVEYXRhPy52YWx1ZTtcbn07XG5cbmV4cG9ydCBjb25zdCBnZXRTZXNzaW9uID0gYXN5bmMgKGNvb2tpZVN0b3JlPzogUmVhZG9ubHlSZXF1ZXN0Q29va2llcyk6IFByb21pc2U8SXJvblNlc3Npb248U2Vzc2lvbkRhdGE+PiA9PiB7XG4gIGlmICghY29va2llU3RvcmUpIHtcbiAgICBjb29raWVTdG9yZSA9IGF3YWl0IE5leHRDb29raWVzKCk7XG4gIH1cbiAgcmV0dXJuIGF3YWl0IGdldElyb25TZXNzaW9uPFNlc3Npb25EYXRhPihjb29raWVTdG9yZSwgc2Vzc2lvbk9wdGlvbnMpO1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFNlc3Npb25EYXRhID0gYXN5bmMgKCkgPT4ge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICBjb25zdCB1c2VyID0gc2Vzc2lvbj8udXNlciA/IHVucGFjayhKU09OLnBhcnNlKHNlc3Npb24/LnVzZXIpLCBVU0VSX01BUFBJTkcpIDogbnVsbDtcbiAgcmV0dXJuIHsgLi4uc2Vzc2lvbiwgdXNlciB9O1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFNlc3Npb25Vc2VyID0gYXN5bmMgKCk6IFByb21pc2U8VXNlck1vZGVsIHwgbnVsbD4gPT4ge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICByZXR1cm4gc2Vzc2lvbj8udXNlciA/IHVucGFjayhKU09OLnBhcnNlKHNlc3Npb24/LnVzZXIpLCBVU0VSX01BUFBJTkcpIDogbnVsbDtcbn07XG5cbmV4cG9ydCBjb25zdCB1cGRhdGVTZXNzaW9uID0gYXN5bmMgKHtcbiAgdG9rZW4sXG4gIHVzZXIsIFxuICBpc0RlbW8sXG59OiB7XG4gIHRva2VuPzogc3RyaW5nO1xuICB1c2VyPzogVXNlck1vZGVsO1xuICBpc0RlbW8/OiBib29sZWFuO1xufSkgPT4ge1xuICBpZiAoIXRva2VuIHx8ICF1c2VyKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gVXBkYXRlIHNlc3Npb24gdG9rZW5cbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oKTtcbiAgY29uc3QgdXNlclBhY2tlZCA9IHBhY2sodXNlciwgVVNFUl9NQVBQSU5HKTtcbiAgXG4gIHNlc3Npb24udG9rZW4gPSB0b2tlbjtcbiAgc2Vzc2lvbi51c2VyID0gSlNPTi5zdHJpbmdpZnkodXNlclBhY2tlZFswXSk7XG4gIFxuICBpZiAoaXNEZW1vKSB7XG4gICAgc2Vzc2lvbi5pc0RlbW8gPSB0cnVlO1xuICB9XG4gIGF3YWl0IHNlc3Npb24uc2F2ZSgpO1xufTtcblxuLyoqXG4gKiBTaWduIG91dCB0aGUgdXNlclxuICovXG5leHBvcnQgY29uc3Qgc2lnbk91dCA9IGFzeW5jICgpID0+IHtcbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGdldFNlc3Npb24oKTtcbiAgc2Vzc2lvbi5kZXN0cm95KCk7XG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBTdG9yZSB0ZW1wIGRhdGEgKHNob3J0LWxpdmVkKSBpbiBzZXNzaW9uIHRvIHRyYW5zZmVyIGRhdGEgZnJvbSBjbGllbnQgdG8gc2VydmVyLlxuICogQHBhcmFtIG9ialxuICogQHJldHVybnNcbiAqL1xuZXhwb3J0IGNvbnN0IHNhdmVTZXNzaW9uVGVtcFNlY3VyZURhdGEgPSBhc3luYyAob2JqOiBhbnkpID0+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBzZXNzaW9uID0gYXdhaXQgZ2V0U2Vzc2lvbigpO1xuICAgIGlmICghb2JqKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNlc3Npb24udGVtcCA9IG9iajtcbiAgICBhd2FpdCBzZXNzaW9uLnNhdmUoKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUubG9nKFwiU2F2ZSB0aGUgdGVtcCBzZWN1cmUgZGF0YSBmYWlsZWQuXCIsIGUpO1xuICB9XG59O1xuXG5leHBvcnQgY29uc3QgcmVtb3ZlU2Vzc2lvblRlbXBTZWN1cmVEYXRhID0gYXN5bmMgKCkgPT4ge1xuICB0cnkge1xuICAgIGNvbnN0IHNlc3Npb24gPSBhd2FpdCBnZXRTZXNzaW9uKCk7XG4gICAgZGVsZXRlIHNlc3Npb24udGVtcDtcbiAgICBhd2FpdCBzZXNzaW9uLnNhdmUoKTtcbiAgfSBjYXRjaCAoZSkge1xuICAgIGNvbnNvbGUubG9nKFwiUmVtb3ZlIHRoZSB0ZW1wIHNlY3VyZSBkYXRhIGZhaWxlZC5cIiwgZSk7XG4gIH1cbn07XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6ImlUQW9DYSJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/google-one-tap/useScript.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// https://usehooks.com/useScript/
__turbopack_context__.s([
    "default",
    ()=>useScript
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
function useScript(src) {
    _s();
    // Keep track of script status ("idle", "loading", "ready", "error")
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(src ? 'loading' : 'idle');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useScript.useEffect": ()=>{
            // Allow falsy src value if waiting on other data needed for
            // constructing the script URL passed to this hook.
            if (!src) {
                setStatus('idle');
                return;
            }
            // Fetch existing script element by src
            // It may have been added by another intance of this hook
            let script = document.querySelector(`script[src="${src}"]`);
            if (!script) {
                // Create script
                script = document.createElement('script');
                script.src = src;
                script.async = true;
                script.setAttribute('data-status', 'loading');
                // Add script to document body
                document.body.appendChild(script);
                // Store status in attribute on script
                // This can be read by other instances of this hook
                const setAttributeFromEvent = {
                    "useScript.useEffect.setAttributeFromEvent": (event)=>{
                        !!script && script.setAttribute('data-status', event.type === 'load' ? 'ready' : 'error');
                    }
                }["useScript.useEffect.setAttributeFromEvent"];
                script.addEventListener('load', setAttributeFromEvent);
                script.addEventListener('error', setAttributeFromEvent);
            } else {
                // Grab existing script status from attribute and set to state.
                setStatus(script.getAttribute('data-status') || 'idle');
            }
            // Script event handler to update status in state
            // Note: Even if the script already exists we still need to add
            // event handlers to update the state for *this* hook instance.
            const setStateFromEvent = {
                "useScript.useEffect.setStateFromEvent": (event)=>{
                    setStatus(event.type === 'load' ? 'ready' : 'error');
                }
            }["useScript.useEffect.setStateFromEvent"];
            // Add event listeners
            script.addEventListener('load', setStateFromEvent);
            script.addEventListener('error', setStateFromEvent);
            // Remove event listeners on cleanup
            return ({
                "useScript.useEffect": ()=>{
                    if (script) {
                        script.removeEventListener('load', setStateFromEvent);
                        script.removeEventListener('error', setStateFromEvent);
                    }
                }
            })["useScript.useEffect"];
        }
    }["useScript.useEffect"], [
        src
    ]);
    return status;
}
_s(useScript, "cEGZA9lI27LVGINmxeKPAxFxXvI=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/google-one-tap/useGoogleOneTapLogin.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useGoogleOneTapLogin",
    ()=>useGoogleOneTapLogin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$google$2d$one$2d$tap$2f$useScript$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/google-one-tap/useScript.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const scriptFlag = '__googleOneTapScript__';
const googleClientScriptURL = 'https://accounts.google.com/gsi/client';
const oauthEndpointURL = 'https://oauth2.googleapis.com/tokeninfo?id_token=';
function callback({ data, onError, onSuccess }) {
    if (data?.credential) {
        fetch(`${oauthEndpointURL}${data.credential}`).then((resp)=>{
            if (resp?.status === 200 && resp?.json) {
                return resp.json();
            } else {
                if (onError) {
                    onError();
                }
                throw new Error('Something went wrong');
            }
        }).then((resp)=>{
            if (onSuccess) {
                onSuccess(resp);
            }
        }).catch((error)=>{
            if (onError) {
                onError(error);
            }
            throw error;
        });
    }
}
function useGoogleOneTapLogin({ onError, disabled, onSuccess, googleAccountConfigs, disableCancelOnUnmount = false }) {
    _s();
    const script = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$google$2d$one$2d$tap$2f$useScript$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(googleClientScriptURL);
    // Use the user's custom callback if they specified one; otherwise use the default one defined above:
    const callbackToUse = googleAccountConfigs.callback ? googleAccountConfigs.callback : (data)=>callback({
            data,
            onError,
            onSuccess
        });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useGoogleOneTapLogin.useEffect": ()=>{
            if (!window?.[scriptFlag] && window.google && script === 'ready') {
                window.google.accounts.id.initialize({
                    ...googleAccountConfigs,
                    callback: callbackToUse,
                    prompt_moment_notification: {
                        "useGoogleOneTapLogin.useEffect": (notification)=>{
                            if (notification.isDismissedMoment()) {
                                console.log('One Tap prompt dismissed:', notification.getDismissedReason());
                                // Optionally call onError with a custom message
                                if (onError) {
                                    onError(new Error('User dismissed the One Tap prompt'));
                                }
                            } else if (notification.isDisplayed()) {
                                console.log('One Tap prompt displayed');
                            } else if (notification.isSkippedMoment()) {
                                console.log('One Tap prompt skipped:', notification.getSkippedReason());
                            }
                        }
                    }["useGoogleOneTapLogin.useEffect"]
                });
                window[scriptFlag] = true;
            }
            if (window?.[scriptFlag] && script === 'ready' && !disabled) {
                window.google.accounts.id.prompt();
                return ({
                    "useGoogleOneTapLogin.useEffect": ()=>{
                        if (!disableCancelOnUnmount) {
                            window.google.accounts.id.cancel();
                        }
                    }
                })["useGoogleOneTapLogin.useEffect"];
            }
        }
    }["useGoogleOneTapLogin.useEffect"], [
        script,
        disabled
    ]);
    return null;
}
_s(useGoogleOneTapLogin, "/UF3zaz8lQuX65amDD7Pbcvtbmg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$google$2d$one$2d$tap$2f$useScript$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/google-one-tap/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$google$2d$one$2d$tap$2f$useGoogleOneTapLogin$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/google-one-tap/useGoogleOneTapLogin.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function GoogleOneTapLogin({ children = null, ...props }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$google$2d$one$2d$tap$2f$useGoogleOneTapLogin$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGoogleOneTapLogin"])(props);
    return children;
}
_s(GoogleOneTapLogin, "q39CZmopFB14riHen0fPz/lMlHI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$google$2d$one$2d$tap$2f$useGoogleOneTapLogin$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGoogleOneTapLogin"]
    ];
});
_c = GoogleOneTapLogin;
const __TURBOPACK__default__export__ = /*#__PURE__*/ _c1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(GoogleOneTapLogin);
;
var _c, _c1;
__turbopack_context__.k.register(_c, "GoogleOneTapLogin");
__turbopack_context__.k.register(_c1, "%default%");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/providers/AppProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AppProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/auth.service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/store/useUserStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$08839a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/data:08839a [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$2aefac__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/data:2aefac [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$cdc7f5__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/data:cdc7f5 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$google$2d$one$2d$tap$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/google-one-tap/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/config.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
function AppProvider({ children }) {
    _s();
    const setUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"])({
        "AppProvider.useUserStore[setUser]": (state)=>state.setUser
    }["AppProvider.useUserStore[setUser]"]);
    const doLogout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"])({
        "AppProvider.useUserStore[doLogout]": (state)=>state.logout
    }["AppProvider.useUserStore[doLogout]"]);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [enableGoogleOneTap, setEnableGoogleOneTap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleGoogleOneTapCallback = async (response)=>{
        try {
            const { email, given_name: firstName, family_name: lastName, picture: avatar } = response;
            const loginResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["userLogInGoogleOneTap"])({
                firstName,
                lastName,
                email,
                username: email,
                avatar
            });
            if (loginResult.data) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$cdc7f5__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["updateSession"])({
                    token: loginResult.data.jwt,
                    user: loginResult.data.user
                });
                setEnableGoogleOneTap(false);
                setUser(loginResult.data?.user);
            } else {
                throw new Error('Login failed');
            }
            router.refresh();
        } catch (err) {
            console.log('error', err);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppProvider.useEffect": ()=>{
            const getUser = {
                "AppProvider.useEffect.getUser": async ()=>{
                    try {
                        const { token } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$08839a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getSessionData"])();
                        if (!token) {
                            setEnableGoogleOneTap(true);
                            doLogout();
                            return;
                        }
                        const userData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCurrentUser"])();
                        if (userData) {
                            setUser(userData);
                        } else {
                            throw new Error('User not found');
                        }
                    } catch (error) {
                        console.error('Error getting session data', error);
                        setEnableGoogleOneTap(true);
                        doLogout();
                        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$2aefac__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["signOut"])();
                    }
                }
            }["AppProvider.useEffect.getUser"];
            getUser();
        }
    }["AppProvider.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            enableGoogleOneTap && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$google$2d$one$2d$tap$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"], {
                onError: (error)=>{
                    console.log('Google One Tap Error', error);
                },
                onSuccess: handleGoogleOneTapCallback,
                googleAccountConfigs: {
                    prompt_parent_id: 'g_id_onload',
                    client_id: __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["googleOneTapClientId"]
                }
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/providers/AppProvider.tsx",
                lineNumber: 93,
                columnNumber: 9
            }, this),
            children
        ]
    }, void 0, true);
}
_s(AppProvider, "u4WK8VIntFwnU2rBuyq3YR501KQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = AppProvider;
var _c;
__turbopack_context__.k.register(_c, "AppProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/utils/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tailwind$2d$merge$40$3$2e$3$2e$0$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tailwind-merge@3.3.0/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tailwind$2d$merge$40$3$2e$3$2e$0$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$clsx$40$2$2e$1$2e$1$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DropdownMenu",
    ()=>DropdownMenu,
    "DropdownMenuCheckboxItem",
    ()=>DropdownMenuCheckboxItem,
    "DropdownMenuContent",
    ()=>DropdownMenuContent,
    "DropdownMenuGroup",
    ()=>DropdownMenuGroup,
    "DropdownMenuItem",
    ()=>DropdownMenuItem,
    "DropdownMenuLabel",
    ()=>DropdownMenuLabel,
    "DropdownMenuPortal",
    ()=>DropdownMenuPortal,
    "DropdownMenuRadioGroup",
    ()=>DropdownMenuRadioGroup,
    "DropdownMenuRadioItem",
    ()=>DropdownMenuRadioItem,
    "DropdownMenuSeparator",
    ()=>DropdownMenuSeparator,
    "DropdownMenuShortcut",
    ()=>DropdownMenuShortcut,
    "DropdownMenuSub",
    ()=>DropdownMenuSub,
    "DropdownMenuSubContent",
    ()=>DropdownMenuSubContent,
    "DropdownMenuSubTrigger",
    ()=>DropdownMenuSubTrigger,
    "DropdownMenuTrigger",
    ()=>DropdownMenuTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-dropdown-me_620f49ac3a2216a36ae591d757d8789c/node_modules/@radix-ui/react-dropdown-menu/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRightIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRightIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/circle.js [app-client] (ecmascript) <export default as CircleIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/index.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
function DropdownMenu({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "dropdown-menu",
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
_c = DropdownMenu;
function DropdownMenuPortal({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        "data-slot": "dropdown-menu-portal",
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c1 = DropdownMenuPortal;
function DropdownMenuTrigger({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "dropdown-menu-trigger",
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c2 = DropdownMenuTrigger;
function DropdownMenuContent({ className, sideOffset = 4, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
            "data-slot": "dropdown-menu-content",
            sideOffset: sideOffset,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md", className),
            ...props
        }, void 0, false, {
            fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_c3 = DropdownMenuContent;
function DropdownMenuGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"], {
        "data-slot": "dropdown-menu-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_c4 = DropdownMenuGroup;
function DropdownMenuItem({ className, inset, variant = "default", ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Item"], {
        "data-slot": "dropdown-menu-item",
        "data-inset": inset,
        "data-variant": variant,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive-foreground data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/40 data-[variant=destructive]:focus:text-destructive-foreground data-[variant=destructive]:*:[svg]:!text-destructive-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_c5 = DropdownMenuItem;
function DropdownMenuCheckboxItem({ className, children, checked, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckboxItem"], {
        "data-slot": "dropdown-menu-checkbox-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        checked: checked,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
                        className: "size-4"
                    }, void 0, false, {
                        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
                        lineNumber: 103,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
                    lineNumber: 102,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
_c6 = DropdownMenuCheckboxItem;
function DropdownMenuRadioGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioGroup"], {
        "data-slot": "dropdown-menu-radio-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 115,
        columnNumber: 5
    }, this);
}
_c7 = DropdownMenuRadioGroup;
function DropdownMenuRadioItem({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioItem"], {
        "data-slot": "dropdown-menu-radio-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleIcon$3e$__["CircleIcon"], {
                        className: "size-2 fill-current"
                    }, void 0, false, {
                        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
                        lineNumber: 138,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 128,
        columnNumber: 5
    }, this);
}
_c8 = DropdownMenuRadioItem;
function DropdownMenuLabel({ className, inset, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
        "data-slot": "dropdown-menu-label",
        "data-inset": inset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 154,
        columnNumber: 5
    }, this);
}
_c9 = DropdownMenuLabel;
function DropdownMenuSeparator({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {
        "data-slot": "dropdown-menu-separator",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bg-border -mx-1 my-1 h-px", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 171,
        columnNumber: 5
    }, this);
}
_c10 = DropdownMenuSeparator;
function DropdownMenuShortcut({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        "data-slot": "dropdown-menu-shortcut",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-muted-foreground ml-auto text-xs tracking-widest", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 184,
        columnNumber: 5
    }, this);
}
_c11 = DropdownMenuShortcut;
function DropdownMenuSub({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
        "data-slot": "dropdown-menu-sub",
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 198,
        columnNumber: 10
    }, this);
}
_c12 = DropdownMenuSub;
function DropdownMenuSubTrigger({ className, inset, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubTrigger"], {
        "data-slot": "dropdown-menu-sub-trigger",
        "data-inset": inset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRightIcon$3e$__["ChevronRightIcon"], {
                className: "ml-auto size-4"
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
                lineNumber: 220,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 210,
        columnNumber: 5
    }, this);
}
_c13 = DropdownMenuSubTrigger;
function DropdownMenuSubContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$dropdown$2d$me_620f49ac3a2216a36ae591d757d8789c$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubContent"], {
        "data-slot": "dropdown-menu-sub-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-lg", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx",
        lineNumber: 230,
        columnNumber: 5
    }, this);
}
_c14 = DropdownMenuSubContent;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14;
__turbopack_context__.k.register(_c, "DropdownMenu");
__turbopack_context__.k.register(_c1, "DropdownMenuPortal");
__turbopack_context__.k.register(_c2, "DropdownMenuTrigger");
__turbopack_context__.k.register(_c3, "DropdownMenuContent");
__turbopack_context__.k.register(_c4, "DropdownMenuGroup");
__turbopack_context__.k.register(_c5, "DropdownMenuItem");
__turbopack_context__.k.register(_c6, "DropdownMenuCheckboxItem");
__turbopack_context__.k.register(_c7, "DropdownMenuRadioGroup");
__turbopack_context__.k.register(_c8, "DropdownMenuRadioItem");
__turbopack_context__.k.register(_c9, "DropdownMenuLabel");
__turbopack_context__.k.register(_c10, "DropdownMenuSeparator");
__turbopack_context__.k.register(_c11, "DropdownMenuShortcut");
__turbopack_context__.k.register(_c12, "DropdownMenuSub");
__turbopack_context__.k.register(_c13, "DropdownMenuSubTrigger");
__turbopack_context__.k.register(_c14, "DropdownMenuSubContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/base/button/Button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$2$2e$3_$40$types$2b$react$40$19$2e$2$2e$14_react$40$19$2e$2$2e$4$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-slot@1.2.3_@types+react@19.2.14_react@19.2.4/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/index.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
            destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
            outline: "border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-9 px-4 py-2 has-[>svg]:px-3",
            sm: "h-8 rounded-md px-3 has-[>svg]:px-2.5",
            lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
            icon: "size-9"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$2$2e$3_$40$types$2b$react$40$19$2e$2$2e$14_react$40$19$2e$2$2e$4$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/base/button/Button.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/ThemeToggle.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeToggle",
    ()=>ThemeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/moon.js [app-client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/sun.js [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$themes$40$0$2e$4$2e$6_react$2d$dom_a1781a4635338e9843bf95c5370569a6$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-themes@0.4.6_react-dom_a1781a4635338e9843bf95c5370569a6/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/base/button/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function ThemeToggle({ className }) {
    _s();
    const { setTheme, theme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$themes$40$0$2e$4$2e$6_react$2d$dom_a1781a4635338e9843bf95c5370569a6$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    const [mounted, setMounted] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](false);
    // Avoid hydration mismatch by rendering only on client-side
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "ThemeToggle.useEffect": ()=>{
            requestAnimationFrame({
                "ThemeToggle.useEffect": ()=>setMounted(true)
            }["ThemeToggle.useEffect"]);
        }
    }["ThemeToggle.useEffect"], []);
    if (!mounted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            variant: "ghost",
            size: "icon",
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("h-9 w-9 rounded-full", className),
            disabled: true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                    className: "h-[1.2rem] w-[1.2rem] opacity-70"
                }, void 0, false, {
                    fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "sr-only",
                    children: "Loading theme toggle"
                }, void 0, false, {
                    fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
            lineNumber: 27,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenu"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuTrigger"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "ghost",
                    size: "icon",
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("h-9 w-9 rounded-full bg-background transition-colors hover:bg-muted", className),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                            className: "h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0"
                        }, void 0, false, {
                            fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                            className: "absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100"
                        }, void 0, false, {
                            fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                            lineNumber: 51,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "sr-only",
                            children: "Toggle theme"
                        }, void 0, false, {
                            fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuContent"], {
                align: "end",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                        onClick: ()=>setTheme("light"),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-2 cursor-pointer", theme === "light" && "font-medium text-primary"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this),
                            "Light"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                        onClick: ()=>setTheme("dark"),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-2 cursor-pointer", theme === "dark" && "font-medium text-primary"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this),
                            "Dark"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                        onClick: ()=>setTheme("system"),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-2 cursor-pointer", (theme === "system" || !theme) && "font-medium text-primary"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                viewBox: "0 0 20 20",
                                fill: "currentColor",
                                className: "h-4 w-4",
                                "aria-hidden": "true",
                                role: "img",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                                        children: "System Theme Icon"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                                        lineNumber: 91,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        fillRule: "evenodd",
                                        d: "M3.5 2A1.5 1.5 0 002 3.5V15a3 3 0 003 3h12a1.5 1.5 0 001.5-1.5V3.5A1.5 1.5 0 0017 2H3.5zM5 5.75c0-.41.334-.75.75-.75h8.5a.75.75 0 010 1.5h-8.5a.75.75 0 01-.75-.75zM5.75 8.25a.75.75 0 00-.75.75v3.25c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75V9a.75.75 0 00-.75-.75h-8.5z",
                                        clipRule: "evenodd"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            "System"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/canva-web/src/components/ThemeToggle.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(ThemeToggle, "aaJT0BFyDBrxQfz2lFTGj3RaC58=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$themes$40$0$2e$4$2e$6_react$2d$dom_a1781a4635338e9843bf95c5370569a6$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = ThemeToggle;
var _c;
__turbopack_context__.k.register(_c, "ThemeToggle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/services/message.service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MessageService",
    ()=>MessageService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/base-request.service.ts [app-client] (ecmascript)");
;
class MessageService {
    static async getMessages(params) {
        const searchParams = new URLSearchParams();
        if (params?.page) searchParams.append('page', params.page.toString());
        if (params?.pageSize) searchParams.append('pageSize', params.pageSize.toString());
        if (params?.status) searchParams.append('status', params.status);
        const url = `/messages${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextFetch"])(url);
    }
    static async sendMessage(data) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])('/messages/send', data);
    }
    static async deleteMessage(id) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextDelete"])(`/messages/${id}`);
    }
    static async markAsRead(id) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPatch"])(`/messages/${id}`, {
            messageStatus: 'read'
        });
    }
    static async markAsUnread(id) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPatch"])(`/messages/${id}`, {
            messageStatus: 'unread'
        });
    }
    static async sendReplyMessage(data) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextPost"])(`/messages/${data.messageId}/reply`, {
            content: data.content
        });
    }
    static async getMessage(id) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$base$2d$request$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["$nextFetch"])(`/messages/${id}`);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/store/useMessageStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useMessageStore",
    ()=>useMessageStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.5_@types+react@_f3568ba13577c41c1469ebf7629d6981/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$message$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/message.service.ts [app-client] (ecmascript)");
;
;
const initialState = {
    messages: [],
    total: 0,
    page: 1,
    pageSize: 10,
    isLoading: false,
    error: null
};
const useMessageStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set)=>({
        ...initialState,
        setMessages: (messages)=>set({
                messages
            }),
        setTotal: (total)=>set({
                total
            }),
        setPage: (page)=>set({
                page
            }),
        setPageSize: (pageSize)=>set({
                pageSize
            }),
        setLoading: (isLoading)=>set({
                isLoading
            }),
        setError: (error)=>set({
                error
            }),
        addMessage: (message)=>set((state)=>({
                    messages: [
                        message,
                        ...state.messages
                    ],
                    total: state.total + 1
                })),
        removeMessage: (id)=>set((state)=>({
                    messages: state.messages.filter((msg)=>msg.documentId !== id),
                    total: state.total - 1
                })),
        updateMessage: (id, updates)=>set((state)=>({
                    messages: state.messages.map((msg)=>msg.documentId === id ? {
                            ...msg,
                            ...updates
                        } : msg)
                })),
        fetchMessages: async (status)=>{
            try {
                set({
                    isLoading: true,
                    error: null
                });
                const response = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$message$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MessageService"].getMessages({
                    page: 1,
                    pageSize: 50,
                    status
                });
                set({
                    messages: response.data?.messages || [],
                    total: response.data?.total || 0,
                    isLoading: false
                });
            } catch (err) {
                set({
                    error: 'Failed to load messages',
                    isLoading: false
                });
                console.error('Failed to load messages:', err);
            }
        },
        reset: ()=>set(initialState)
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[next]/internal/font/google/poppins_52d1e862.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "poppins_52d1e862-module__YwybXq__className",
});
}),
"[next]/internal/font/google/poppins_52d1e862.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$poppins_52d1e862$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/poppins_52d1e862.module.css [app-client] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$poppins_52d1e862$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Poppins', 'Poppins Fallback'",
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$poppins_52d1e862$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$poppins_52d1e862$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[project]/apps/canva-web/src/components/Logo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$poppins_52d1e862$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/poppins_52d1e862.js [app-client] (ecmascript)");
;
;
function Logo() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$poppins_52d1e862$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].className + ' text-2xl bg-gradient-to-r to-primary/70 bg-clip-text',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-bold",
                children: "Canva"
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/Logo.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-light bg-black text-white rounded-sm px-1 inline-block transform rotate-[-1deg]",
                children: "Clone"
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/Logo.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/canva-web/src/components/Logo.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = Logo;
const __TURBOPACK__default__export__ = Logo;
var _c;
__turbopack_context__.k.register(_c, "Logo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/Header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/shield.js [app-client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__File$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/file.js [app-client] (ecmascript) <export default as File>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/inbox.js [app-client] (ecmascript) <export default as Inbox>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$2aefac__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/canva-web/src/core/actions/data:2aefac [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/base/dropdown-menu/DropdownMenu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/ThemeToggle.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/base/button/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/store/useUserStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useMessageStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/store/useMessageStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-intl@4.5.5_@swc+helper_963d8c98ee1cae93029c5b8d254afc3e/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/Logo.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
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
const DemoBanner = ()=>{
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-orange-500 text-white text-center",
        children: t('header.demoMessage')
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(DemoBanner, "h6+q2O3NJKPY5uL0BIJGLIanww8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c = DemoBanner;
function Header({ isDemo = false }) {
    _s1();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"])({
        "Header.useUserStore[user]": (state)=>state.userData
    }["Header.useUserStore[user]"]);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isHydrated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"])({
        "Header.useUserStore[isHydrated]": (state)=>state.hydrated
    }["Header.useUserStore[isHydrated]"]);
    const doLogout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"])({
        "Header.useUserStore[doLogout]": (state)=>state.logout
    }["Header.useUserStore[doLogout]"]);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleSignOut = ()=>{
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$core$2f$actions$2f$data$3a$2aefac__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["signOut"])();
        doLogout();
        router.push('/');
    };
    const navigation = [
        {
            name: t('header.home'),
            href: '/'
        },
        {
            name: t('header.templates'),
            href: '/templates'
        },
        {
            name: t('header.documentation'),
            href: '/docs'
        },
        {
            name: t('header.blog'),
            href: '/blog'
        }
    ];
    if (!user) {
        navigation.push({
            name: 'Demo',
            href: '/demo'
        });
    }
    const messages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useMessageStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessageStore"])({
        "Header.useMessageStore[messages]": (state)=>state.messages
    }["Header.useMessageStore[messages]"]);
    const unreadCount = messages?.filter((m)=>m.messageStatus === 'unread').length || 0;
    const dropdownMenu = [
        {
            name: t('header.projects'),
            href: '/projects',
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__File$3e$__["File"], {}, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                lineNumber: 65,
                columnNumber: 60
            }, this)
        },
        {
            name: t('header.inbox'),
            href: '/inbox',
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__["Inbox"], {}, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                lineNumber: 66,
                columnNumber: 54
            }, this),
            badge: unreadCount
        },
        {
            name: t('header.profile'),
            href: '/profile',
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {}, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                lineNumber: 67,
                columnNumber: 58
            }, this)
        },
        {
            name: t('header.securitySettings'),
            href: '/profile?tab=security',
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {}, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                lineNumber: 68,
                columnNumber: 80
            }, this)
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        children: [
            isDemo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DemoBanner, {}, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                lineNumber: 73,
                columnNumber: 18
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex h-16 items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "flex items-center gap-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                        lineNumber: 78,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                    lineNumber: 77,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "hidden md:flex",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "flex items-center gap-6",
                                        children: navigation.map((item)=>{
                                            const isActive = pathname === item.href || item.href !== '/' && pathname?.startsWith(item.href);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: item.href,
                                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-sm font-medium transition-colors hover:text-primary', isActive ? 'text-primary font-semibold' : 'text-muted-foreground'),
                                                    children: item.name
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                    lineNumber: 89,
                                                    columnNumber: 23
                                                }, this)
                                            }, item.name, false, {
                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                lineNumber: 88,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                        lineNumber: 81,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                    lineNumber: 80,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: [
                                isHydrated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hidden md:block",
                                    children: user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenu"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuTrigger"], {
                                                asChild: true,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    size: "icon",
                                                    "data-testid": "user-menu-trigger",
                                                    className: "relative overflow-visible rounded-full",
                                                    children: [
                                                        user?.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                            src: user?.avatar,
                                                            alt: user?.lastName || 'User',
                                                            className: "h-9 w-9 rounded-full object-cover"
                                                        }, void 0, false, {
                                                            fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                            lineNumber: 120,
                                                            columnNumber: 27
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                            className: "h-5 w-5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                            lineNumber: 126,
                                                            columnNumber: 27
                                                        }, this),
                                                        unreadCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "absolute top-1 right-1 h-2 w-2 rounded-full bg-primary ring-2 ring-background"
                                                        }, void 0, false, {
                                                            fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                            lineNumber: 129,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                    lineNumber: 113,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                lineNumber: 112,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuContent"], {
                                                align: "end",
                                                className: "w-56",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center justify-start gap-2 p-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex h-8 w-8 items-center justify-center rounded-full bg-primary/10",
                                                                children: user?.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: user?.avatar,
                                                                    alt: user?.lastName || 'User',
                                                                    className: "h-7 w-7 rounded-full object-cover",
                                                                    "aria-label": user?.lastName || 'User'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                    lineNumber: 137,
                                                                    columnNumber: 29
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                    lineNumber: 144,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                lineNumber: 135,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-col space-y-0.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm font-medium",
                                                                        children: [
                                                                            user?.firstName || '',
                                                                            " ",
                                                                            user?.lastName || ''
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                        lineNumber: 148,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs text-muted-foreground truncate max-w-[160px]",
                                                                        children: user?.email
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                        lineNumber: 151,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                lineNumber: 147,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                        lineNumber: 134,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuSeparator"], {}, void 0, false, {
                                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                        lineNumber: 156,
                                                        columnNumber: 23
                                                    }, this),
                                                    dropdownMenu.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                                            asChild: true,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: item.href,
                                                                className: "cursor-pointer flex items-center justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            item.icon,
                                                                            item.name
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                        lineNumber: 160,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    item.badge && item.badge > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground",
                                                                        children: item.badge > 9 ? '9+' : item.badge
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                        lineNumber: 165,
                                                                        columnNumber: 31
                                                                    }, this) : null
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                lineNumber: 159,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, item.name, false, {
                                                            fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                            lineNumber: 158,
                                                            columnNumber: 25
                                                        }, this)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuSeparator"], {}, void 0, false, {
                                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                        lineNumber: 172,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$dropdown$2d$menu$2f$DropdownMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                                        onClick: handleSignOut,
                                                        "data-testid": "logout-button",
                                                        className: "cursor-pointer text-destructive focus:text-destructive",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                                className: "mr-2 h-4 w-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                                lineNumber: 178,
                                                                columnNumber: 25
                                                            }, this),
                                                            t('auth.signOut')
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                lineNumber: 133,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                        lineNumber: 111,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/sign-in",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    size: "sm",
                                                    children: t('auth.login')
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                    lineNumber: 186,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                lineNumber: 185,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/sign-up",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "outline",
                                                    size: "sm",
                                                    children: t('auth.signUp')
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                    lineNumber: 191,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                                lineNumber: 190,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                        lineNumber: 184,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                    lineNumber: 109,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeToggle"], {}, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                    lineNumber: 200,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "ghost",
                                    size: "icon",
                                    className: "md:hidden",
                                    onClick: ()=>setMobileMenuOpen(!mobileMenuOpen),
                                    children: mobileMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                        lineNumber: 210,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                        lineNumber: 212,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                    lineNumber: 203,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1 px-4 py-3 border-b",
                        children: navigation.map((item)=>{
                            const isActive = pathname === item.href || item.href !== '/' && pathname?.startsWith(item.href);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('block py-2 px-3 text-base font-medium rounded-md', isActive ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted/50 hover:text-primary'),
                                onClick: ()=>setMobileMenuOpen(false),
                                children: item.name
                            }, item.name, false, {
                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                lineNumber: 229,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                        lineNumber: 222,
                        columnNumber: 11
                    }, this),
                    isHydrated && !user && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1 px-4 py-3 border-b",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/auth/sign-in",
                                className: "block py-2 px-3 text-base font-medium rounded-md hover:bg-muted/50",
                                onClick: ()=>setMobileMenuOpen(false),
                                children: t('auth.login')
                            }, void 0, false, {
                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                lineNumber: 248,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/auth/sign-up",
                                className: "block py-2 px-3 text-base font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90",
                                onClick: ()=>setMobileMenuOpen(false),
                                children: t('auth.signUp')
                            }, void 0, false, {
                                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                                lineNumber: 255,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                        lineNumber: 247,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/canva-web/src/components/Header.tsx",
                lineNumber: 221,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/canva-web/src/components/Header.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_s1(Header, "q0YvS+0sb5JrXUR4yTumTxj5QQM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useMessageStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessageStore"]
    ];
});
_c1 = Header;
var _c, _c1;
__turbopack_context__.k.register(_c, "DemoBanner");
__turbopack_context__.k.register(_c1, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/cookie/CookieConsentConfig.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const pluginConfig = {
    guiOptions: {
        consentModal: {
            layout: 'box',
            position: 'bottom right',
            equalWeightButtons: true,
            flipButtons: false
        },
        preferencesModal: {
            layout: 'box',
            position: 'left',
            equalWeightButtons: true,
            flipButtons: false
        }
    },
    onFirstConsent: function() {
        console.log('onFirstAction fired');
    },
    onConsent: function({ cookie }) {
        console.log('onConsent fired ...');
    },
    onChange: function({ changedCategories, cookie }) {
        console.log('onChange fired ...');
    },
    categories: {
        necessary: {
            readOnly: true,
            enabled: true
        },
        analytics: {
            autoClear: {
                cookies: [
                    {
                        name: /^(_ga|_gid)/
                    }
                ]
            }
        }
    },
    language: {
        default: 'en',
        translations: {
            en: {
                consentModal: {
                    title: "Hello traveller, it's cookie time!",
                    description: 'Our website uses tracking cookies to understand how you interact with it. The tracking will be enabled only if you accept explicitly. <a href="#privacy-policy" data-cc="show-preferencesModal" class="cc__link">Manage preferences</a>',
                    acceptAllBtn: 'Accept all',
                    acceptNecessaryBtn: 'Reject all',
                    showPreferencesBtn: 'Manage preferences',
                    //closeIconLabel: 'Close',
                    footer: `
            <a href="#link">Privacy Policy</a>
            <a href="#link">Impressum</a>
          `
                },
                preferencesModal: {
                    title: 'Cookie preferences',
                    acceptAllBtn: 'Accept all',
                    acceptNecessaryBtn: 'Reject all',
                    savePreferencesBtn: 'Save preferences',
                    closeIconLabel: 'Close',
                    sections: [
                        {
                            title: 'Cookie Usage',
                            description: 'I use cookies to ensure the basic functionalities of the website and to enhance your online experience. You can choose for each category to opt-in/out whenever you want. For more details relative to cookies and other sensitive data, please read the full <a href="#" class="cc__link">privacy policy</a>.'
                        },
                        {
                            title: 'Strictly necessary cookies',
                            description: 'Description',
                            linkedCategory: 'necessary'
                        },
                        {
                            title: 'Performance and Analytics cookies',
                            linkedCategory: 'analytics',
                            cookieTable: {
                                headers: {
                                    name: 'Name',
                                    domain: 'Service',
                                    description: 'Description',
                                    expiration: 'Expiration'
                                },
                                body: [
                                    {
                                        name: '_ga',
                                        domain: 'Google Analytics',
                                        description: 'Cookie set by <a href="#das">Google Analytics</a>.',
                                        expiration: 'Expires after 12 days'
                                    },
                                    {
                                        name: '_gid',
                                        domain: 'Google Analytics',
                                        description: 'Cookie set by <a href="#das">Google Analytics</a>',
                                        expiration: 'Session'
                                    }
                                ]
                            }
                        },
                        {
                            title: 'More information',
                            description: 'For any queries in relation to my policy on cookies and your choices, please <a class="cc__link" href="#yourdomain.com">contact me</a>.'
                        }
                    ]
                }
            }
        }
    }
};
const __TURBOPACK__default__export__ = pluginConfig;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/Footer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$github$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Github$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/github.js [app-client] (ecmascript) <export default as Github>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/Logo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/base/button/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vanilla$2d$cookieconsent$40$3$2e$1$2e$0$2f$node_modules$2f$vanilla$2d$cookieconsent$2f$dist$2f$cookieconsent$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/vanilla-cookieconsent@3.1.0/node_modules/vanilla-cookieconsent/dist/cookieconsent.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$cookie$2f$CookieConsentConfig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/cookie/CookieConsentConfig.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/config/Env.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next-intl@4.5.5_@swc+helper_963d8c98ee1cae93029c5b8d254afc3e/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
const footerLinks = [
    {
        label: 'Languages',
        children: [
            {
                label: 'English',
                href: '/en'
            },
            {
                label: 'Tiếng Việt',
                href: '/vi'
            },
            {
                label: '日本語 (Coming soon)',
                href: '/ja'
            },
            {
                label: '中文 (Coming soon)',
                href: '/zh'
            },
            {
                label: '한국어 (Coming soon)',
                href: '/ko'
            }
        ]
    },
    {
        label: '\u00A0',
        children: [
            {
                label: 'Français (Coming soon)',
                href: '/fr'
            },
            {
                label: 'Deutsch (Coming soon)',
                href: '/de'
            },
            {
                label: 'Italiano (Coming soon)',
                href: '/it'
            },
            {
                label: 'Português (Coming soon)',
                href: '/pt'
            },
            {
                label: 'Русский (Coming soon)',
                href: '/ru'
            }
        ]
    },
    {
        label: '\u00A0\u00A0',
        children: [
            {
                label: 'हिन्दी (Coming soon)',
                href: '/in'
            },
            {
                label: 'Español (Coming soon)',
                href: '/es'
            },
            {
                label: 'Türkçe (Coming soon)',
                href: '/tr'
            },
            {
                label: 'العربية (Coming soon)',
                href: '/ar'
            },
            {
                label: 'ไทย (Coming soon)',
                href: '/th'
            }
        ]
    }
];
function Footer({ className }) {
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])('footer');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Footer.useEffect": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vanilla$2d$cookieconsent$40$3$2e$1$2e$0$2f$node_modules$2f$vanilla$2d$cookieconsent$2f$dist$2f$cookieconsent$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["run"](__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$cookie$2f$CookieConsentConfig$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
        }
    }["Footer.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("border-t bg-muted/50", className),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 gap-8 md:grid-cols-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "flex items-center gap-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$Logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                        lineNumber: 106,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: t('quote')
                                }, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this),
                        footerLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "mb-4 text-sm font-semibold",
                                        children: link.label
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                        lineNumber: 114,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-2 text-sm",
                                        children: link.children.map((child)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: child.href,
                                                    className: "text-muted-foreground hover:text-foreground",
                                                    "aria-label": child.label,
                                                    children: child.label
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                                    lineNumber: 118,
                                                    columnNumber: 21
                                                }, this)
                                            }, child.label, false, {
                                                fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                                lineNumber: 117,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                        lineNumber: 115,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, link.label, true, {
                                fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                lineNumber: 113,
                                columnNumber: 13
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-12 border-t pt-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center justify-between gap-4 md:flex-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-muted-foreground",
                                children: t('copyright', {
                                    year: new Date().getFullYear()
                                })
                            }, void 0, false, {
                                fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                lineNumber: 133,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4 text-sm text-muted-foreground",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$config$2f$Env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGithubUrl"])(),
                                        target: "_blank",
                                        className: "hover:text-foreground flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$github$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Github$3e$__["Github"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                                lineNumber: 142,
                                                columnNumber: 17
                                            }, this),
                                            "GitHub"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                        lineNumber: 137,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/page/privacy",
                                        className: "hover:text-foreground",
                                        children: t('privacy')
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                        lineNumber: 145,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/page/terms",
                                        className: "hover:text-foreground",
                                        children: t('terms')
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                        lineNumber: 148,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/sitemap",
                                        className: "hover:text-foreground",
                                        children: t('sitemap')
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                        lineNumber: 151,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$base$2f$button$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        onClick: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$vanilla$2d$cookieconsent$40$3$2e$1$2e$0$2f$node_modules$2f$vanilla$2d$cookieconsent$2f$dist$2f$cookieconsent$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["showPreferences"],
                                        children: t('manageCookies')
                                    }, void 0, false, {
                                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                        lineNumber: 154,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                                lineNumber: 136,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                        lineNumber: 132,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
                    lineNumber: 131,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
            lineNumber: 102,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/Footer.tsx",
        lineNumber: 101,
        columnNumber: 5
    }, this);
}
_s(Footer, "etYYvAa+NcFbn1DAUOfsAwohSEY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$5$2e$5_$40$swc$2b$helper_963d8c98ee1cae93029c5b8d254afc3e$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/MessageLoader.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MessageLoader",
    ()=>MessageLoader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useMessageStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/store/useMessageStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/store/useUserStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$message$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/services/message.service.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
// Mock messages for demonstration
const mockMessages = [
    {
        id: '1',
        subject: 'Welcome to CanvaClone!',
        content: 'Thank you for joining us. Get started by exploring our templates.',
        status: 'unread',
        createdAt: new Date().toISOString(),
        sender: {
            name: 'Admin',
            email: 'admin@canvaclone.com'
        }
    },
    {
        id: '2',
        subject: 'New features available',
        content: 'Check out our latest features including collaboration tools and export options.',
        status: 'unread',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        sender: {
            name: 'Admin',
            email: 'admin@canvaclone.com'
        }
    },
    {
        id: '3',
        subject: 'Your design is ready',
        content: 'Your recent design has been processed and is ready for download.',
        status: 'unread',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        sender: {
            name: 'System',
            email: 'noreply@canvaclone.com'
        }
    }
];
function MessageLoader() {
    _s();
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"])({
        "MessageLoader.useUserStore[user]": (state)=>state.userData
    }["MessageLoader.useUserStore[user]"]);
    const { setMessages, setTotal, setLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useMessageStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessageStore"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MessageLoader.useEffect": ()=>{
            if (!user) return;
            const loadMessages = {
                "MessageLoader.useEffect.loadMessages": async ()=>{
                    try {
                        setLoading(true);
                        // Try to load real messages, fall back to mock
                        try {
                            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$services$2f$message$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MessageService"].getMessages({
                                page: 1,
                                pageSize: 50
                            });
                            setMessages(response.data?.messages || []);
                            setTotal(response.data?.total || 0);
                        } catch (error) {
                            // Use mock messages if API fails
                            console.log('Using mock messages');
                            setMessages(mockMessages);
                            setTotal(mockMessages.length);
                        }
                    } catch (error) {
                        console.error('Failed to load messages:', error);
                    } finally{
                        setLoading(false);
                    }
                }
            }["MessageLoader.useEffect.loadMessages"];
            setTimeout({
                "MessageLoader.useEffect": ()=>{
                    loadMessages();
                }
            }["MessageLoader.useEffect"], 1000);
        }
    }["MessageLoader.useEffect"], [
        user,
        setMessages,
        setTotal,
        setLoading
    ]);
    return null;
}
_s(MessageLoader, "ASeclpGyDyMzSqBaNE4LJM7ieT4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useUserStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useMessageStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessageStore"]
    ];
});
_c = MessageLoader;
var _c;
__turbopack_context__.k.register(_c, "MessageLoader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/TopMessage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TopMessage",
    ()=>TopMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const messageTypeStyles = {
    info: 'bg-blue-500 text-white',
    success: 'bg-green-500 text-white',
    warning: 'bg-yellow-500 text-black',
    error: 'bg-red-500 text-white'
};
const SESSION_STORAGE_KEY = 'top_message_dismissed';
function TopMessage() {
    _s();
    const [config, setConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TopMessage.useEffect": ()=>{
            const fetchConfiguration = {
                "TopMessage.useEffect.fetchConfiguration": async ()=>{
                    try {
                        const response = await fetch('/api/configuration');
                        const result = await response.json();
                        if (result.data) {
                            setConfig(result.data);
                            // Check if this specific message was dismissed in this session
                            if (result.data.top_message) {
                                const dismissedMessage = sessionStorage.getItem(SESSION_STORAGE_KEY);
                                // If the message content matches the dismissed one, hide it
                                // This way, if the admin changes the message, it will show again
                                if (dismissedMessage === result.data.top_message) {
                                    setIsVisible(false);
                                }
                            }
                        }
                    } catch (error) {
                        console.error('Failed to fetch configuration:', error);
                    }
                }
            }["TopMessage.useEffect.fetchConfiguration"];
            fetchConfiguration();
        }
    }["TopMessage.useEffect"], []);
    const handleClose = ()=>{
        if (config?.top_message) {
            // Store the message content in sessionStorage
            sessionStorage.setItem(SESSION_STORAGE_KEY, config.top_message);
            setIsVisible(false);
        }
    };
    // Don't render if message is disabled, empty, or user dismissed it
    if (!config?.top_message_enabled || !config?.top_message || !isVisible) {
        return null;
    }
    const messageType = config.top_message_type || 'info';
    const bgColor = messageTypeStyles[messageType];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('w-full text-center py-1 px-4 relative', bgColor),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto flex items-center justify-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm font-medium flex-1",
                    children: config.top_message
                }, void 0, false, {
                    fileName: "[project]/apps/canva-web/src/components/TopMessage.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleClose,
                    className: "ml-4 p-1 hover:opacity-70 transition-opacity",
                    "aria-label": "Close message",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/apps/canva-web/src/components/TopMessage.tsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/canva-web/src/components/TopMessage.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/canva-web/src/components/TopMessage.tsx",
            lineNumber: 71,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/TopMessage.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(TopMessage, "fCQw81+A5XDxiAPFPgB5L5hmnzk=");
_c = TopMessage;
var _c;
__turbopack_context__.k.register(_c, "TopMessage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/toast/Toast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast,
    "ToastAction",
    ()=>ToastAction,
    "ToastClose",
    ()=>ToastClose,
    "ToastDescription",
    ()=>ToastDescription,
    "ToastProvider",
    ()=>ToastProvider,
    "ToastTitle",
    ()=>ToastTitle,
    "ToastViewport",
    ()=>ToastViewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-toast@1.2.1_4581e89c6ba13e4159ce65546c8b2a16/node_modules/@radix-ui/react-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.487.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/utils/index.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
const ToastProvider = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"];
const ToastViewport = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed top-0 right-0 z-[100] flex max-h-screen w-full flex-col p-4 md:max-w-[420px]", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/toast/Toast.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c1 = ToastViewport;
ToastViewport.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"].displayName;
const toastVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg backdrop-blur-md transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:opacity-100 data-[state=closed]:opacity-0", {
    variants: {
        variant: {
            default: "border border-border bg-background/80 text-foreground",
            destructive: "destructive group border-destructive/50 bg-destructive/10 text-destructive dark:bg-destructive/20 dark:border-destructive/40 dark:text-destructive",
            success: "success group border-chart-1/50 bg-chart-1/10 text-chart-1 dark:bg-chart-1/20 dark:border-chart-1/40 dark:text-chart-1",
            warning: "warning group border-chart-4/50 bg-chart-4/10 text-chart-4 dark:bg-chart-4/20 dark:border-chart-4/40 dark:text-chart-4",
            info: "info group border-chart-2/50 bg-chart-2/10 text-chart-2 dark:bg-chart-2/20 dark:border-chart-2/40 dark:text-chart-2"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
const Toast = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = ({ className, variant, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(toastVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/toast/Toast.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = Toast;
Toast.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ToastAction = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/toast/Toast.tsx",
        lineNumber: 68,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c5 = ToastAction;
ToastAction.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"].displayName;
const ToastClose = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100", "group-[.destructive]:text-destructive group-[.destructive]:hover:text-destructive/80 group-[.destructive]:focus:ring-destructive", "group-[.success]:text-chart-1 group-[.success]:hover:text-chart-1/80 group-[.success]:focus:ring-chart-1", "group-[.warning]:text-chart-4 group-[.warning]:hover:text-chart-4/80 group-[.warning]:focus:ring-chart-4", "group-[.info]:text-chart-2 group-[.info]:hover:text-chart-2/80 group-[.info]:focus:ring-chart-2", className),
        "toast-close": "",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$487$2e$0_react$40$19$2e$2$2e$4$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/apps/canva-web/src/components/toast/Toast.tsx",
            lineNumber: 96,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/toast/Toast.tsx",
        lineNumber: 83,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c7 = ToastClose;
ToastClose.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"].displayName;
const ToastTitle = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm font-semibold", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/toast/Toast.tsx",
        lineNumber: 105,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c9 = ToastTitle;
ToastTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const ToastDescription = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$utils$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm opacity-90", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/apps/canva-web/src/components/toast/Toast.tsx",
        lineNumber: 117,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c11 = ToastDescription;
ToastDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toast$40$1$2e$2$2e$1_4581e89c6ba13e4159ce65546c8b2a16$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "ToastViewport$React.forwardRef");
__turbopack_context__.k.register(_c1, "ToastViewport");
__turbopack_context__.k.register(_c2, "Toast$React.forwardRef");
__turbopack_context__.k.register(_c3, "Toast");
__turbopack_context__.k.register(_c4, "ToastAction$React.forwardRef");
__turbopack_context__.k.register(_c5, "ToastAction");
__turbopack_context__.k.register(_c6, "ToastClose$React.forwardRef");
__turbopack_context__.k.register(_c7, "ToastClose");
__turbopack_context__.k.register(_c8, "ToastTitle$React.forwardRef");
__turbopack_context__.k.register(_c9, "ToastTitle");
__turbopack_context__.k.register(_c10, "ToastDescription$React.forwardRef");
__turbopack_context__.k.register(_c11, "ToastDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/store/useToastStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useToastStore",
    ()=>useToastStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.5_@types+react@_f3568ba13577c41c1469ebf7629d6981/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
'use client';
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 5000;
// Store timeouts outside of Zustand state since Maps aren't serializable
const toastTimeouts = new Map();
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const useToastStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$5_$40$types$2b$react$40$_f3568ba13577c41c1469ebf7629d6981$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        toasts: [],
        addToast: (toastProps)=>{
            const id = genId();
            const toast = {
                ...toastProps,
                id,
                open: true,
                onOpenChange: (open)=>{
                    if (!open) {
                        get().dismissToast(id);
                    }
                }
            };
            set((state)=>({
                    toasts: [
                        toast,
                        ...state.toasts
                    ].slice(0, TOAST_LIMIT)
                }));
            return {
                id,
                dismiss: ()=>get().dismissToast(id),
                update: (props)=>get().updateToast(id, props)
            };
        },
        updateToast: (id, toastProps)=>{
            set((state)=>({
                    toasts: state.toasts.map((t)=>t.id === id ? {
                            ...t,
                            ...toastProps
                        } : t)
                }));
        },
        dismissToast: (toastId)=>{
            const state = get();
            if (toastId) {
                // Add to remove queue
                if (!toastTimeouts.has(toastId)) {
                    const timeout = setTimeout(()=>{
                        get().removeToast(toastId);
                    }, TOAST_REMOVE_DELAY);
                    toastTimeouts.set(toastId, timeout);
                }
                // Mark as closed
                set((state)=>({
                        toasts: state.toasts.map((t)=>t.id === toastId ? {
                                ...t,
                                open: false
                            } : t)
                    }));
            } else {
                // Dismiss all
                state.toasts.forEach((toast)=>{
                    if (!toastTimeouts.has(toast.id)) {
                        const timeout = setTimeout(()=>{
                            get().removeToast(toast.id);
                        }, TOAST_REMOVE_DELAY);
                        toastTimeouts.set(toast.id, timeout);
                    }
                });
                set((state)=>({
                        toasts: state.toasts.map((t)=>({
                                ...t,
                                open: false
                            }))
                    }));
            }
        },
        removeToast: (toastId)=>{
            // Clear timeout if exists
            const timeout = toastTimeouts.get(toastId);
            if (timeout) {
                clearTimeout(timeout);
                toastTimeouts.delete(toastId);
            }
            // Remove toast
            set((state)=>({
                    toasts: state.toasts.filter((t)=>t.id !== toastId)
                }));
        }
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/hooks/use-toast.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useToastStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/store/useToastStore.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function toast({ ...props }) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useToastStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToastStore"].getState().addToast(props);
}
function useToast() {
    _s();
    const toasts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useToastStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToastStore"])({
        "useToast.useToastStore[toasts]": (state)=>state.toasts
    }["useToast.useToastStore[toasts]"]);
    const dismissToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useToastStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToastStore"])({
        "useToast.useToastStore[dismissToast]": (state)=>state.dismissToast
    }["useToast.useToastStore[dismissToast]"]);
    return {
        toasts,
        toast,
        dismiss: dismissToast
    };
}
_s(useToast, "NfSiEPpwPY3Act2YT3kg62X2bPg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useToastStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToastStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$store$2f$useToastStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToastStore"]
    ];
});
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/canva-web/src/components/toast/Toaster.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.10_@babel+core@7._46f3570873a8480b77524ff6a0d81f01/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$toast$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/components/toast/Toast.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/canva-web/src/hooks/use-toast.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Toaster() {
    _s();
    const { toasts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$toast$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastProvider"], {
        children: [
            toasts.map(function({ id, title, description, action, ...props }) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$toast$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toast"], {
                    ...props,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-1",
                            children: [
                                title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$toast$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastTitle"], {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/toast/Toaster.tsx",
                                    lineNumber: 22,
                                    columnNumber: 25
                                }, this),
                                description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$toast$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastDescription"], {
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/apps/canva-web/src/components/toast/Toaster.tsx",
                                    lineNumber: 24,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/canva-web/src/components/toast/Toaster.tsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this),
                        action,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$toast$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastClose"], {}, void 0, false, {
                            fileName: "[project]/apps/canva-web/src/components/toast/Toaster.tsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/apps/canva-web/src/components/toast/Toaster.tsx",
                    lineNumber: 20,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$10_$40$babel$2b$core$40$7$2e$_46f3570873a8480b77524ff6a0d81f01$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$components$2f$toast$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastViewport"], {}, void 0, false, {
                fileName: "[project]/apps/canva-web/src/components/toast/Toaster.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/canva-web/src/components/toast/Toaster.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(Toaster, "1YTCnXrq2qRowe0H/LBWLjtXoYc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$canva$2d$web$2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = Toaster;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__0f0ee032._.js.map