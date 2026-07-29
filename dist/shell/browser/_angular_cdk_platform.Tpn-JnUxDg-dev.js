import { _getEventTarget, _getFocusedElementPierceShadowDom, _getShadowRoot, _supportsShadowDom, normalizePassiveListenerOptions, supportsPassiveEventListeners } from "@nf-internal/chunk-62TR4Z4U";
import { Platform } from "@nf-internal/chunk-MPEL5ETD";
import "@nf-internal/chunk-VUJOFXKG";
// node_modules/@angular/cdk/fesm2022/platform.mjs
import * as i0 from "@angular/core";
import { NgModule } from "@angular/core";
// node_modules/@angular/cdk/fesm2022/_scrolling-chunk.mjs
var RtlScrollAxisType;
(function (RtlScrollAxisType2) {
    RtlScrollAxisType2[RtlScrollAxisType2["NORMAL"] = 0] = "NORMAL";
    RtlScrollAxisType2[RtlScrollAxisType2["NEGATED"] = 1] = "NEGATED";
    RtlScrollAxisType2[RtlScrollAxisType2["INVERTED"] = 2] = "INVERTED";
})(RtlScrollAxisType || (RtlScrollAxisType = {}));
var rtlScrollAxisType;
var scrollBehaviorSupported;
function supportsScrollBehavior() {
    if (scrollBehaviorSupported == null) {
        if (typeof document !== "object" || !document || typeof Element !== "function" || !Element) {
            scrollBehaviorSupported = false;
            return scrollBehaviorSupported;
        }
        if (document.documentElement?.style && "scrollBehavior" in document.documentElement.style) {
            scrollBehaviorSupported = true;
        }
        else {
            const scrollToFunction = Element.prototype.scrollTo;
            if (scrollToFunction) {
                scrollBehaviorSupported = !/\{\s*\[native code\]\s*\}/.test(scrollToFunction.toString());
            }
            else {
                scrollBehaviorSupported = false;
            }
        }
    }
    return scrollBehaviorSupported;
}
function getRtlScrollAxisType() {
    if (typeof document !== "object" || !document) {
        return RtlScrollAxisType.NORMAL;
    }
    if (rtlScrollAxisType == null) {
        const scrollContainer = document.createElement("div");
        const containerStyle = scrollContainer.style;
        scrollContainer.dir = "rtl";
        containerStyle.width = "1px";
        containerStyle.overflow = "auto";
        containerStyle.visibility = "hidden";
        containerStyle.pointerEvents = "none";
        containerStyle.position = "absolute";
        const content = document.createElement("div");
        const contentStyle = content.style;
        contentStyle.width = "2px";
        contentStyle.height = "1px";
        scrollContainer.appendChild(content);
        document.body.appendChild(scrollContainer);
        rtlScrollAxisType = RtlScrollAxisType.NORMAL;
        if (scrollContainer.scrollLeft === 0) {
            scrollContainer.scrollLeft = 1;
            rtlScrollAxisType = scrollContainer.scrollLeft === 0 ? RtlScrollAxisType.NEGATED : RtlScrollAxisType.INVERTED;
        }
        scrollContainer.remove();
    }
    return rtlScrollAxisType;
}
// node_modules/@angular/cdk/fesm2022/_test-environment-chunk.mjs
function _isTestEnvironment() {
    return typeof __karma__ !== "undefined" && !!__karma__ || typeof jasmine !== "undefined" && !!jasmine || typeof jest !== "undefined" && !!jest || typeof Mocha !== "undefined" && !!Mocha;
}
// node_modules/@angular/cdk/fesm2022/platform.mjs
import "@angular/common";
var PlatformModule = class _PlatformModule {
    static \u0275fac = function PlatformModule_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || _PlatformModule)();
    };
    static \u0275mod = /* @__PURE__ */ i0.\u0275\u0275defineNgModule({
        type: _PlatformModule
    });
    static \u0275inj = /* @__PURE__ */ i0.\u0275\u0275defineInjector({});
};
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(PlatformModule, [{
            type: NgModule,
            args: [{}]
        }], null, null);
})();
var supportedInputTypes;
var candidateInputTypes = ["color", "button", "checkbox", "date", "datetime-local", "email", "file", "hidden", "image", "month", "number", "password", "radio", "range", "reset", "search", "submit", "tel", "text", "time", "url", "week"];
function getSupportedInputTypes() {
    if (supportedInputTypes) {
        return supportedInputTypes;
    }
    if (typeof document !== "object" || !document) {
        supportedInputTypes = new Set(candidateInputTypes);
        return supportedInputTypes;
    }
    let featureTestInput = document.createElement("input");
    supportedInputTypes = new Set(candidateInputTypes.filter((value) => {
        featureTestInput.setAttribute("type", value);
        return featureTestInput.type === value;
    }));
    return supportedInputTypes;
}
export { Platform, PlatformModule, RtlScrollAxisType, _getEventTarget, _getFocusedElementPierceShadowDom, _getShadowRoot, _isTestEnvironment, _supportsShadowDom, getRtlScrollAxisType, getSupportedInputTypes, normalizePassiveListenerOptions, supportsPassiveEventListeners, supportsScrollBehavior };
//# sourceMappingURL=_angular_cdk_platform.Tpn-JnUxDg-dev.js.map
