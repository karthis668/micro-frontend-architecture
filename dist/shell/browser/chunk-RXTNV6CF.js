// node_modules/@angular/cdk/fesm2022/_style-loader-chunk.mjs
import * as i0 from "@angular/core";
import { inject, Injector, EnvironmentInjector, ApplicationRef, createComponent, Service } from "@angular/core";
var appsWithLoaders = /* @__PURE__ */ new WeakMap();
var _CdkPrivateStyleLoader = class __CdkPrivateStyleLoader {
    _appRef;
    _injector = inject(Injector);
    _environmentInjector = inject(EnvironmentInjector);
    load(loader) {
        const appRef = this._appRef = this._appRef || this._injector.get(ApplicationRef);
        let data = appsWithLoaders.get(appRef);
        if (!data) {
            data = {
                loaders: /* @__PURE__ */ new Set(),
                refs: []
            };
            appsWithLoaders.set(appRef, data);
            appRef.onDestroy(() => {
                appsWithLoaders.get(appRef)?.refs.forEach((ref) => ref.destroy());
                appsWithLoaders.delete(appRef);
            });
        }
        if (!data.loaders.has(loader)) {
            data.loaders.add(loader);
            data.refs.push(createComponent(loader, {
                environmentInjector: this._environmentInjector
            }));
        }
    }
    static \u0275fac = function _CdkPrivateStyleLoader_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || __CdkPrivateStyleLoader)();
    };
    static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineService({
        token: __CdkPrivateStyleLoader,
        factory: __CdkPrivateStyleLoader.\u0275fac
    });
};
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(_CdkPrivateStyleLoader, [{
            type: Service
        }], null, null);
})();
// node_modules/@angular/cdk/fesm2022/private.mjs
import * as i02 from "@angular/core";
import { ViewEncapsulation, Component, SecurityContext } from "@angular/core";
var _VisuallyHiddenLoader = class __VisuallyHiddenLoader {
    static \u0275fac = function _VisuallyHiddenLoader_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || __VisuallyHiddenLoader)();
    };
    static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({
        type: __VisuallyHiddenLoader,
        selectors: [["ng-component"]],
        exportAs: ["cdkVisuallyHidden"],
        decls: 0,
        vars: 0,
        template: function _VisuallyHiddenLoader_Template(rf, ctx) {
        },
        styles: [".cdk-visually-hidden {\n  border: 0;\n  clip: rect(0 0 0 0);\n  height: 1px;\n  margin: -1px;\n  overflow: hidden;\n  padding: 0;\n  position: absolute;\n  width: 1px;\n  white-space: nowrap;\n  outline: 0;\n  -webkit-appearance: none;\n  -moz-appearance: none;\n  left: 0;\n}\n[dir=rtl] .cdk-visually-hidden {\n  left: auto;\n  right: 0;\n}\n"],
        encapsulation: 2
    });
};
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(_VisuallyHiddenLoader, [{
            type: Component,
            args: [{
                    exportAs: "cdkVisuallyHidden",
                    encapsulation: ViewEncapsulation.None,
                    template: "",
                    styles: [".cdk-visually-hidden {\n  border: 0;\n  clip: rect(0 0 0 0);\n  height: 1px;\n  margin: -1px;\n  overflow: hidden;\n  padding: 0;\n  position: absolute;\n  width: 1px;\n  white-space: nowrap;\n  outline: 0;\n  -webkit-appearance: none;\n  -moz-appearance: none;\n  left: 0;\n}\n[dir=rtl] .cdk-visually-hidden {\n  left: auto;\n  right: 0;\n}\n"]
                }]
        }], null, null);
})();
var policy;
function getPolicy() {
    if (policy === void 0) {
        policy = null;
        if (typeof window !== "undefined") {
            const ttWindow = window;
            if (ttWindow.trustedTypes !== void 0) {
                try {
                    policy = ttWindow.trustedTypes.createPolicy("angular#components", {
                        createHTML: (s) => s
                    });
                }
                catch (error) {
                    console.error(error);
                }
            }
        }
    }
    return policy;
}
function trustedHTMLFromString(html) {
    return getPolicy()?.createHTML(html) || html;
}
function _setInnerHtml(element, html, sanitizer) {
    const cleanHtml = sanitizer.sanitize(SecurityContext.HTML, html);
    if (cleanHtml === null && (typeof ngDevMode === "undefined" || ngDevMode)) {
        throw new Error(`Could not sanitize HTML: ${html}`);
    }
    element.innerHTML = trustedHTMLFromString(cleanHtml || "");
}
export { _CdkPrivateStyleLoader, _VisuallyHiddenLoader, trustedHTMLFromString, _setInnerHtml };
//# sourceMappingURL=chunk-RXTNV6CF.js.map
