// projects/products/src/app/app.ts
import { Component, signal } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import * as i0 from "@angular/core";
import * as i1 from "@angular/material/card";
var App = class _App {
    title = signal("products", ...ngDevMode ? [{ debugName: "title" }] : (
    /* istanbul ignore next */
    []));
    static \u0275fac = function App_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || _App)();
    };
    static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _App, selectors: [["app-products-root"]], decls: 3, vars: 0, consts: [["appearance", "outlined"]], template: function App_Template(rf, ctx) {
            if (rf & 1) {
                i0.\u0275\u0275elementStart(0, "mat-card", 0)(1, "mat-card-content");
                i0.\u0275\u0275text(2, "Products App");
                i0.\u0275\u0275elementEnd()();
            }
        }, dependencies: [MatCardModule, i1.MatCard, i1.MatCardContent], encapsulation: 2 });
};
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(App, [{
            type: Component,
            args: [{ selector: "app-products-root", imports: [MatCardModule], template: '<mat-card appearance="outlined">\n      <mat-card-content>Products App</mat-card-content>\n    </mat-card>' }]
        }], null, null);
})();
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(App, { className: "App", filePath: "projects/products/src/app/app.ts", lineNumber: 11 });
})();
export { App };
//# sourceMappingURL=Component.js.map
