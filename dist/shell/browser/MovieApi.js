// projects/shell/src/app/services/movie-api.ts
import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import * as i0 from "@angular/core";
var MovieApi = class _MovieApi {
    http = inject(HttpClient);
    baseUrl = "https://api.sampleapis.com/movies";
    getMoviesByCategory(category) {
        console.log(`Fetching movies for category: ${category}`);
        return this.http.get(`${this.baseUrl}/${category}`);
    }
    static \u0275fac = function MovieApi_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || _MovieApi)();
    };
    static \u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineService({ token: _MovieApi, factory: _MovieApi.\u0275fac });
};
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(MovieApi, [{
            type: Service
        }], null, null);
})();
export { MovieApi };
//# sourceMappingURL=MovieApi.js.map
