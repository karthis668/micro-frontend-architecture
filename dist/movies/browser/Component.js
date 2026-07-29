var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
        var fulfilled = (value) => {
            try {
                step(generator.next(value));
            }
            catch (e) {
                reject(e);
            }
        };
        var rejected = (value) => {
            try {
                step(generator.throw(value));
            }
            catch (e) {
                reject(e);
            }
        };
        var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
        step((generator = generator.apply(__this, __arguments)).next());
    });
};
// projects/movies/src/app/app.ts
import { Component as Component2, inject as inject2, Injector, signal as signal2 } from "@angular/core";
import { RouterOutlet } from "@angular/router";
// projects/shell/src/app/movie-card/movie-card.ts
import { Component, input, output, signal } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import * as i0 from "@angular/core";
import * as i1 from "@angular/material/card";
import * as i2 from "@angular/material/button";
import * as i3 from "@angular/material/icon";
function MovieCard_Conditional_0_Template(rf, ctx) {
    if (rf & 1) {
        const _r1 = i0.\u0275\u0275getCurrentView();
        i0.\u0275\u0275elementStart(0, "mat-card", 0)(1, "img", 1);
        i0.\u0275\u0275listener("error", function MovieCard_Conditional_0_Template_img_error_1_listener() {
            i0.\u0275\u0275restoreView(_r1);
            const ctx_r1 = i0.\u0275\u0275nextContext();
            return i0.\u0275\u0275resetView(ctx_r1.handleImageError());
        });
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(2, "mat-card-content", 2)(3, "h3", 3);
        i0.\u0275\u0275text(4);
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(5, "mat-card-actions", 4)(6, "button", 5);
        i0.\u0275\u0275listener("click", function MovieCard_Conditional_0_Template_button_click_6_listener() {
            i0.\u0275\u0275restoreView(_r1);
            const ctx_r1 = i0.\u0275\u0275nextContext();
            return i0.\u0275\u0275resetView(ctx_r1.onWatch());
        });
        i0.\u0275\u0275elementStart(7, "mat-icon");
        i0.\u0275\u0275text(8, "play_arrow");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275text(9, " Watch Now ");
        i0.\u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
        const ctx_r1 = i0.\u0275\u0275nextContext();
        i0.\u0275\u0275advance();
        i0.\u0275\u0275property("src", ctx_r1.movie().posterURL, i0.\u0275\u0275sanitizeUrl)("alt", ctx_r1.movie().title + " Poster");
        i0.\u0275\u0275advance(3);
        i0.\u0275\u0275textInterpolate(ctx_r1.movie().title);
    }
}
var MovieCard = class _MovieCard {
    movie = input.required(...ngDevMode ? [{ debugName: "movie" }] : (
    /* istanbul ignore next */
    []));
    wartchnow = output();
    isImageValid = signal(true, ...ngDevMode ? [{ debugName: "isImageValid" }] : (
    /* istanbul ignore next */
    []));
    handleImageError() {
        this.isImageValid.set(false);
    }
    onWatch() {
        this.wartchnow.emit(this.movie().id);
    }
    static \u0275fac = function MovieCard_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || _MovieCard)();
    };
    static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _MovieCard, selectors: [["app-shell-movie-card"]], inputs: { movie: [1, "movie"] }, outputs: { wartchnow: "wartchnow" }, decls: 1, vars: 1, consts: [[1, "movie-card"], ["mat-card-image", "", 1, "movie-poster", 3, "error", "src", "alt"], [1, "movie-info"], [1, "movie-title"], [1, "movie-actions"], ["mat-flat-button", "", "color", "primary", 3, "click"]], template: function MovieCard_Template(rf, ctx) {
            if (rf & 1) {
                i0.\u0275\u0275conditionalCreate(0, MovieCard_Conditional_0_Template, 10, 3, "mat-card", 0);
            }
            if (rf & 2) {
                i0.\u0275\u0275conditional(ctx.isImageValid() ? 0 : -1);
            }
        }, dependencies: [MatCardModule, i1.MatCard, i1.MatCardActions, i1.MatCardContent, i1.MatCardImage, MatButtonModule, i2.MatButton, MatIconModule, i3.MatIcon], styles: ["\n.movie-card[_ngcontent-%COMP%] {\n  width: 94%;\n  max-width: none;\n  height: 100%;\n  background-color: #1a1a1a;\n  color: #ffffff;\n  border-radius: 8px;\n  overflow: hidden;\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n}\n.movie-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);\n}\n.movie-poster[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 360px;\n  object-fit: fill !important;\n}\n.movie-info[_ngcontent-%COMP%] {\n  padding: 12px 16px 4px 16px;\n}\n.movie-info[_ngcontent-%COMP%]   .movie-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 600;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.movie-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 8px 16px 12px 16px;\n}\n.movie-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex-grow: 1;\n  margin-right: 8px;\n}\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n[_nghost-%COMP%]:not(:has(mat-card)) {\n  display: none !important;\n}\n/*# sourceMappingURL=movie-card.css.map */"] });
};
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(MovieCard, [{
            type: Component,
            args: [{ selector: "app-shell-movie-card", imports: [MatCardModule, MatButtonModule, MatIconModule], template: `<!-- projects/shell/src/app/movie-card/movie-card.component.html -->
@if (isImageValid()) {
  <mat-card class="movie-card">
    
    <!-- \u{1F534} Listen to the error event to trigger your logic -->
    <img mat-card-image 
         [src]="movie().posterURL" 
         [alt]="movie().title + ' Poster'" 
         (error)="handleImageError()" 
         class="movie-poster">
    
    <mat-card-content class="movie-info">
      <!-- This will now be safely hidden along with the broken image -->
      <h3 class="movie-title">{{ movie().title }}</h3>
    </mat-card-content>

    <mat-card-actions class="movie-actions">
      <button mat-flat-button color="primary" (click)="onWatch()">
        <mat-icon>play_arrow</mat-icon> Watch Now
      </button>
    </mat-card-actions>
  </mat-card>
}`, styles: ["/* projects/shell/src/app/movie-card/movie-card.scss */\n.movie-card {\n  width: 94%;\n  max-width: none;\n  height: 100%;\n  background-color: #1a1a1a;\n  color: #ffffff;\n  border-radius: 8px;\n  overflow: hidden;\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n}\n.movie-card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);\n}\n.movie-poster {\n  width: 100%;\n  height: 360px;\n  object-fit: fill !important;\n}\n.movie-info {\n  padding: 12px 16px 4px 16px;\n}\n.movie-info .movie-title {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 600;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.movie-actions {\n  display: flex;\n  justify-content: space-between;\n  padding: 8px 16px 12px 16px;\n}\n.movie-actions button {\n  flex-grow: 1;\n  margin-right: 8px;\n}\n:host {\n  display: block;\n  width: 100%;\n}\n:host:not(:has(mat-card)) {\n  display: none !important;\n}\n/*# sourceMappingURL=movie-card.css.map */\n"] }]
        }], null, { movie: [{ type: i0.Input, args: [{ isSignal: true, alias: "movie", required: true }] }], wartchnow: [{ type: i0.Output, args: ["wartchnow"] }] });
})();
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(MovieCard, { className: "MovieCard", filePath: "projects/shell/src/app/movie-card/movie-card.ts", lineNumber: 20 });
})();
// projects/shell/src/app/services/movie-api.ts
import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import * as i02 from "@angular/core";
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
    static \u0275prov = /* @__PURE__ */ i02.\u0275\u0275defineService({ token: _MovieApi, factory: _MovieApi.\u0275fac });
};
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(MovieApi, [{
            type: Service
        }], null, null);
})();
// projects/movies/src/app/app.ts
import { MatGridListModule } from "@angular/material/grid-list";
import * as i03 from "@angular/core";
import * as i12 from "@angular/material/grid-list";
var _forTrack0 = ($index, $item) => $item.id;
function App_For_2_Template(rf, ctx) {
    if (rf & 1) {
        const _r1 = i03.\u0275\u0275getCurrentView();
        i03.\u0275\u0275elementStart(0, "mat-grid-tile")(1, "app-shell-movie-card", 2);
        i03.\u0275\u0275listener("watchNow", function App_For_2_Template_app_shell_movie_card_watchNow_1_listener() {
            const item_r2 = i03.\u0275\u0275restoreView(_r1).$implicit;
            const ctx_r2 = i03.\u0275\u0275nextContext();
            return i03.\u0275\u0275resetView(ctx_r2.playVideo(item_r2.id));
        });
        i03.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
        const item_r2 = ctx.$implicit;
        i03.\u0275\u0275advance();
        i03.\u0275\u0275property("movie", item_r2);
    }
}
function App_ForEmpty_3_Template(rf, ctx) {
    if (rf & 1) {
        i03.\u0275\u0275elementStart(0, "p", 1);
        i03.\u0275\u0275text(1, "No movies found in this collection.");
        i03.\u0275\u0275elementEnd();
    }
}
var App = class _App {
    title = signal2("movies", ...ngDevMode ? [{ debugName: "title" }] : (
    /* istanbul ignore next */
    []));
    horrorMoviesList = signal2([], ...ngDevMode ? [{ debugName: "horrorMoviesList" }] : (
    /* istanbul ignore next */
    []));
    injector = inject2(Injector);
    movieService = inject2(MovieApi);
    ngOnInit() {
        return __async(this, null, function* () {
            yield this.movieService.getMoviesByCategory("animation").subscribe((movies) => {
                console.log("Movies fetched:", movies);
                const validMovies = [];
                movies.forEach((movie) => {
                    const img = new Image();
                    img.src = movie.posterURL;
                    img.onload = () => {
                        validMovies.push(movie);
                        this.horrorMoviesList.set([...validMovies]);
                    };
                    img.onerror = () => {
                        console.warn(`Hiding movie "${movie.title}" due to broken poster 404.`);
                    };
                });
            });
        });
    }
    watchNow(movie) {
    }
    playVideo(movieId) {
        console.log(`Playing video for movie ID: ${movieId}`);
    }
    static \u0275fac = function App_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || _App)();
    };
    static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _App, selectors: [["app-movies-root"]], decls: 4, vars: 1, consts: [["cols", "7", "rowHeight", "480px", "gutterSize", "24px", 1, "movie-grid-container"], [2, "color", "#aaa", "padding", "20px"], [2, "width", "100%", "height", "100%", 3, "watchNow", "movie"]], template: function App_Template(rf, ctx) {
            if (rf & 1) {
                i03.\u0275\u0275elementStart(0, "mat-grid-list", 0);
                i03.\u0275\u0275repeaterCreate(1, App_For_2_Template, 2, 1, "mat-grid-tile", null, _forTrack0, false, App_ForEmpty_3_Template, 2, 0, "p", 1);
                i03.\u0275\u0275elementEnd();
            }
            if (rf & 2) {
                i03.\u0275\u0275advance();
                i03.\u0275\u0275repeater(ctx.horrorMoviesList());
            }
        }, dependencies: [MovieCard, MatGridListModule, i12.MatGridList, i12.MatGridTile], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.movie-card[_ngcontent-%COMP%] {\n  width: 100%;\n  background-color: #1a1a1a;\n  color: #ffffff;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.movie-card[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 360px;\n  object-fit: fill !important;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(App, [{
            type: Component2,
            args: [{ selector: "app-movies-root", imports: [RouterOutlet, MovieCard, MatGridListModule], template: '\n<mat-grid-list cols="7" rowHeight="480px" gutterSize="24px" class="movie-grid-container">\n  \n  @for (item of horrorMoviesList(); track item.id) {\n    <!-- Wrap each movie card item inside a mat-grid-tile element -->\n    <mat-grid-tile>\n      <app-shell-movie-card \n        [movie]="item" \n        (watchNow)="playVideo(item.id)" \n        style="width: 100%; height: 100%;" />\n    </mat-grid-tile>\n  } @empty {\n    <p style="color: #aaa; padding: 20px;">No movies found in this collection.</p>\n  }\n\n</mat-grid-list>\n', styles: ["/* projects/movies/src/app/app.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.movie-card {\n  width: 100%;\n  background-color: #1a1a1a;\n  color: #ffffff;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.movie-card img {\n  width: 100%;\n  height: 360px;\n  object-fit: fill !important;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
        }], null, null);
})();
(() => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(App, { className: "App", filePath: "projects/movies/src/app/app.ts", lineNumber: 13 });
})();
export { App };
//# sourceMappingURL=Component.js.map
