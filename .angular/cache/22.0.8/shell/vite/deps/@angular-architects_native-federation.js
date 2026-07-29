import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-GOMI4DH3.js";

// node_modules/@softarc/native-federation/dist/lib/domain/core/build-notification-options.contract.js
var BuildNotificationType = ((BuildNotificationType22) => {
  BuildNotificationType22["COMPLETED"] = "federation-rebuild-complete";
  BuildNotificationType22["ERROR"] = "federation-rebuild-error";
  BuildNotificationType22["CANCELLED"] = "federation-rebuild-cancelled";
  return BuildNotificationType22;
})(BuildNotificationType || {});

// node_modules/@softarc/native-federation/dist/lib/domain/core/chunk.js
var CHUNK_PREFIX = "@nf-internal";
function toChunkImport(fileName) {
  if (fileName.startsWith("./")) {
    fileName = fileName.slice(2);
  }
  const packageName = fileName.replace(/.(m|c)?js$/, "");
  return CHUNK_PREFIX + "/" + packageName;
}

// node_modules/@softarc/native-federation-orchestrator/fesm2022/@softarc/native-federation-orchestrator.mjs
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var require_debug = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/internal/debug.js"(exports, module) {
    "use strict";
    var debug = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
    };
    module.exports = debug;
  }
});
var require_constants = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/internal/constants.js"(exports, module) {
    "use strict";
    var SEMVER_SPEC_VERSION = "2.0.0";
    var MAX_LENGTH = 256;
    var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
    9007199254740991;
    var MAX_SAFE_COMPONENT_LENGTH = 16;
    var MAX_SAFE_BUILD_LENGTH = MAX_LENGTH - 6;
    var RELEASE_TYPES = [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease"
    ];
    module.exports = {
      MAX_LENGTH,
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_SAFE_INTEGER,
      RELEASE_TYPES,
      SEMVER_SPEC_VERSION,
      FLAG_INCLUDE_PRERELEASE: 1,
      FLAG_LOOSE: 2
    };
  }
});
var require_re = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/internal/re.js"(exports, module) {
    "use strict";
    var {
      MAX_SAFE_COMPONENT_LENGTH,
      MAX_SAFE_BUILD_LENGTH,
      MAX_LENGTH
    } = require_constants();
    var debug = require_debug();
    exports = module.exports = {};
    var re = exports.re = [];
    var safeRe = exports.safeRe = [];
    var src = exports.src = [];
    var safeSrc = exports.safeSrc = [];
    var t = exports.t = {};
    var R = 0;
    var LETTERDASHNUMBER = "[a-zA-Z0-9-]";
    var safeRegexReplacements = [
      ["\\s", 1],
      ["\\d", MAX_LENGTH],
      [LETTERDASHNUMBER, MAX_SAFE_BUILD_LENGTH]
    ];
    var makeSafeRegex = (value) => {
      for (const [token, max] of safeRegexReplacements) {
        value = value.split(`${token}*`).join(`${token}{0,${max}}`).split(`${token}+`).join(`${token}{1,${max}}`);
      }
      return value;
    };
    var createToken = (name, value, isGlobal) => {
      const safe = makeSafeRegex(value);
      const index = R++;
      debug(name, index, value);
      t[name] = index;
      src[index] = value;
      safeSrc[index] = safe;
      re[index] = new RegExp(value, isGlobal ? "g" : void 0);
      safeRe[index] = new RegExp(safe, isGlobal ? "g" : void 0);
    };
    createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    createToken("NUMERICIDENTIFIERLOOSE", "\\d+");
    createToken("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${LETTERDASHNUMBER}*`);
    createToken("MAINVERSION", `(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})\\.(${src[t.NUMERICIDENTIFIER]})`);
    createToken("MAINVERSIONLOOSE", `(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})\\.(${src[t.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASEIDENTIFIER", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIER]})`);
    createToken("PRERELEASEIDENTIFIERLOOSE", `(?:${src[t.NONNUMERICIDENTIFIER]}|${src[t.NUMERICIDENTIFIERLOOSE]})`);
    createToken("PRERELEASE", `(?:-(${src[t.PRERELEASEIDENTIFIER]}(?:\\.${src[t.PRERELEASEIDENTIFIER]})*))`);
    createToken("PRERELEASELOOSE", `(?:-?(${src[t.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t.PRERELEASEIDENTIFIERLOOSE]})*))`);
    createToken("BUILDIDENTIFIER", `${LETTERDASHNUMBER}+`);
    createToken("BUILD", `(?:\\+(${src[t.BUILDIDENTIFIER]}(?:\\.${src[t.BUILDIDENTIFIER]})*))`);
    createToken("FULLPLAIN", `v?${src[t.MAINVERSION]}${src[t.PRERELEASE]}?${src[t.BUILD]}?`);
    createToken("FULL", `^${src[t.FULLPLAIN]}$`);
    createToken("LOOSEPLAIN", `[v=\\s]*${src[t.MAINVERSIONLOOSE]}${src[t.PRERELEASELOOSE]}?${src[t.BUILD]}?`);
    createToken("LOOSE", `^${src[t.LOOSEPLAIN]}$`);
    createToken("GTLT", "((?:<|>)?=?)");
    createToken("XRANGEIDENTIFIERLOOSE", `${src[t.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    createToken("XRANGEIDENTIFIER", `${src[t.NUMERICIDENTIFIER]}|x|X|\\*`);
    createToken("XRANGEPLAIN", `[v=\\s]*(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:\\.(${src[t.XRANGEIDENTIFIER]})(?:${src[t.PRERELEASE]})?${src[t.BUILD]}?)?)?`);
    createToken("XRANGEPLAINLOOSE", `[v=\\s]*(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t.XRANGEIDENTIFIERLOOSE]})(?:${src[t.PRERELEASELOOSE]})?${src[t.BUILD]}?)?)?`);
    createToken("XRANGE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAIN]}$`);
    createToken("XRANGELOOSE", `^${src[t.GTLT]}\\s*${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("COERCEPLAIN", `${"(^|[^\\d])(\\d{1,"}${MAX_SAFE_COMPONENT_LENGTH}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH}}))?`);
    createToken("COERCE", `${src[t.COERCEPLAIN]}(?:$|[^\\d])`);
    createToken("COERCEFULL", src[t.COERCEPLAIN] + `(?:${src[t.PRERELEASE]})?(?:${src[t.BUILD]})?(?:$|[^\\d])`);
    createToken("COERCERTL", src[t.COERCE], true);
    createToken("COERCERTLFULL", src[t.COERCEFULL], true);
    createToken("LONETILDE", "(?:~>?)");
    createToken("TILDETRIM", `(\\s*)${src[t.LONETILDE]}\\s+`, true);
    exports.tildeTrimReplace = "$1~";
    createToken("TILDE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAIN]}$`);
    createToken("TILDELOOSE", `^${src[t.LONETILDE]}${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("LONECARET", "(?:\\^)");
    createToken("CARETTRIM", `(\\s*)${src[t.LONECARET]}\\s+`, true);
    exports.caretTrimReplace = "$1^";
    createToken("CARET", `^${src[t.LONECARET]}${src[t.XRANGEPLAIN]}$`);
    createToken("CARETLOOSE", `^${src[t.LONECARET]}${src[t.XRANGEPLAINLOOSE]}$`);
    createToken("COMPARATORLOOSE", `^${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]})$|^$`);
    createToken("COMPARATOR", `^${src[t.GTLT]}\\s*(${src[t.FULLPLAIN]})$|^$`);
    createToken("COMPARATORTRIM", `(\\s*)${src[t.GTLT]}\\s*(${src[t.LOOSEPLAIN]}|${src[t.XRANGEPLAIN]})`, true);
    exports.comparatorTrimReplace = "$1$2$3";
    createToken("HYPHENRANGE", `^\\s*(${src[t.XRANGEPLAIN]})\\s+-\\s+(${src[t.XRANGEPLAIN]})\\s*$`);
    createToken("HYPHENRANGELOOSE", `^\\s*(${src[t.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t.XRANGEPLAINLOOSE]})\\s*$`);
    createToken("STAR", "(<|>)?=?\\s*\\*");
    createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
  }
});
var require_parse_options = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/internal/parse-options.js"(exports, module) {
    "use strict";
    var looseOption = Object.freeze({ loose: true });
    var emptyOpts = Object.freeze({});
    var parseOptions = (options) => {
      if (!options) {
        return emptyOpts;
      }
      if (typeof options !== "object") {
        return looseOption;
      }
      return options;
    };
    module.exports = parseOptions;
  }
});
var require_identifiers = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/internal/identifiers.js"(exports, module) {
    "use strict";
    var numeric = /^[0-9]+$/;
    var compareIdentifiers = (a, b) => {
      if (typeof a === "number" && typeof b === "number") {
        return a === b ? 0 : a < b ? -1 : 1;
      }
      const anum = numeric.test(a);
      const bnum = numeric.test(b);
      if (anum && bnum) {
        a = +a;
        b = +b;
      }
      return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
    };
    var rcompareIdentifiers = (a, b) => compareIdentifiers(b, a);
    module.exports = {
      compareIdentifiers,
      rcompareIdentifiers
    };
  }
});
var require_semver = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/classes/semver.js"(exports, module) {
    "use strict";
    var debug = require_debug();
    var { MAX_LENGTH, MAX_SAFE_INTEGER } = require_constants();
    var { safeRe: re, t } = require_re();
    var parseOptions = require_parse_options();
    var { compareIdentifiers } = require_identifiers();
    var isPrereleaseIdentifier = (prerelease, identifier) => {
      const identifiers = identifier.split(".");
      if (identifiers.length > prerelease.length) {
        return false;
      }
      for (let i = 0; i < identifiers.length; i++) {
        if (compareIdentifiers(prerelease[i], identifiers[i]) !== 0) {
          return false;
        }
      }
      return true;
    };
    var SemVer = class _SemVer {
      constructor(version, options) {
        options = parseOptions(options);
        if (version instanceof _SemVer) {
          if (version.loose === !!options.loose && version.includePrerelease === !!options.includePrerelease) {
            return version;
          } else {
            version = version.version;
          }
        } else if (typeof version !== "string") {
          throw new TypeError(`Invalid version. Must be a string. Got type "${typeof version}".`);
        }
        if (version.length > MAX_LENGTH) {
          throw new TypeError(
            `version is longer than ${MAX_LENGTH} characters`
          );
        }
        debug("SemVer", version, options);
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        const m = version.trim().match(options.loose ? re[t.LOOSE] : re[t.FULL]);
        if (!m) {
          throw new TypeError(`Invalid Version: ${version}`);
        }
        this.raw = version;
        this.major = +m[1];
        this.minor = +m[2];
        this.patch = +m[3];
        if (this.major > MAX_SAFE_INTEGER || this.major < 0) {
          throw new TypeError("Invalid major version");
        }
        if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) {
          throw new TypeError("Invalid minor version");
        }
        if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) {
          throw new TypeError("Invalid patch version");
        }
        if (!m[4]) {
          this.prerelease = [];
        } else {
          this.prerelease = m[4].split(".").map((id) => {
            if (/^[0-9]+$/.test(id)) {
              const num = +id;
              if (num >= 0 && num < MAX_SAFE_INTEGER) {
                return num;
              }
            }
            return id;
          });
        }
        this.build = m[5] ? m[5].split(".") : [];
        this.format();
      }
      format() {
        this.version = `${this.major}.${this.minor}.${this.patch}`;
        if (this.prerelease.length) {
          this.version += `-${this.prerelease.join(".")}`;
        }
        return this.version;
      }
      toString() {
        return this.version;
      }
      compare(other) {
        debug("SemVer.compare", this.version, this.options, other);
        if (!(other instanceof _SemVer)) {
          if (typeof other === "string" && other === this.version) {
            return 0;
          }
          other = new _SemVer(other, this.options);
        }
        if (other.version === this.version) {
          return 0;
        }
        return this.compareMain(other) || this.comparePre(other);
      }
      compareMain(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.major < other.major) {
          return -1;
        }
        if (this.major > other.major) {
          return 1;
        }
        if (this.minor < other.minor) {
          return -1;
        }
        if (this.minor > other.minor) {
          return 1;
        }
        if (this.patch < other.patch) {
          return -1;
        }
        if (this.patch > other.patch) {
          return 1;
        }
        return 0;
      }
      comparePre(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        if (this.prerelease.length && !other.prerelease.length) {
          return -1;
        } else if (!this.prerelease.length && other.prerelease.length) {
          return 1;
        } else if (!this.prerelease.length && !other.prerelease.length) {
          return 0;
        }
        let i = 0;
        do {
          const a = this.prerelease[i];
          const b = other.prerelease[i];
          debug("prerelease compare", i, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i);
      }
      compareBuild(other) {
        if (!(other instanceof _SemVer)) {
          other = new _SemVer(other, this.options);
        }
        let i = 0;
        do {
          const a = this.build[i];
          const b = other.build[i];
          debug("build compare", i, a, b);
          if (a === void 0 && b === void 0) {
            return 0;
          } else if (b === void 0) {
            return 1;
          } else if (a === void 0) {
            return -1;
          } else if (a === b) {
            continue;
          } else {
            return compareIdentifiers(a, b);
          }
        } while (++i);
      }
      // preminor will bump the version up to the next minor release, and immediately
      // down to pre-release. premajor and prepatch work the same way.
      inc(release, identifier, identifierBase) {
        if (release.startsWith("pre")) {
          if (!identifier && identifierBase === false) {
            throw new Error("invalid increment argument: identifier is empty");
          }
          if (identifier) {
            const match = `-${identifier}`.match(this.options.loose ? re[t.PRERELEASELOOSE] : re[t.PRERELEASE]);
            if (!match || match[1] !== identifier) {
              throw new Error(`invalid identifier: ${identifier}`);
            }
          }
        }
        switch (release) {
          case "premajor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor = 0;
            this.major++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "preminor":
            this.prerelease.length = 0;
            this.patch = 0;
            this.minor++;
            this.inc("pre", identifier, identifierBase);
            break;
          case "prepatch":
            this.prerelease.length = 0;
            this.inc("patch", identifier, identifierBase);
            this.inc("pre", identifier, identifierBase);
            break;
          // If the input is a non-prerelease version, this acts the same as
          // prepatch.
          case "prerelease":
            if (this.prerelease.length === 0) {
              this.inc("patch", identifier, identifierBase);
            }
            this.inc("pre", identifier, identifierBase);
            break;
          case "release":
            if (this.prerelease.length === 0) {
              throw new Error(`version ${this.raw} is not a prerelease`);
            }
            this.prerelease.length = 0;
            break;
          case "major":
            if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
              this.major++;
            }
            this.minor = 0;
            this.patch = 0;
            this.prerelease = [];
            break;
          case "minor":
            if (this.patch !== 0 || this.prerelease.length === 0) {
              this.minor++;
            }
            this.patch = 0;
            this.prerelease = [];
            break;
          case "patch":
            if (this.prerelease.length === 0) {
              this.patch++;
            }
            this.prerelease = [];
            break;
          // This probably shouldn't be used publicly.
          // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
          case "pre": {
            const base = Number(identifierBase) ? 1 : 0;
            if (this.prerelease.length === 0) {
              this.prerelease = [base];
            } else {
              let i = this.prerelease.length;
              while (--i >= 0) {
                if (typeof this.prerelease[i] === "number") {
                  this.prerelease[i]++;
                  i = -2;
                }
              }
              if (i === -1) {
                if (identifier === this.prerelease.join(".") && identifierBase === false) {
                  throw new Error("invalid increment argument: identifier already exists");
                }
                this.prerelease.push(base);
              }
            }
            if (identifier) {
              let prerelease = [identifier, base];
              if (identifierBase === false) {
                prerelease = [identifier];
              }
              if (isPrereleaseIdentifier(this.prerelease, identifier)) {
                const prereleaseBase = this.prerelease[identifier.split(".").length];
                if (isNaN(prereleaseBase)) {
                  this.prerelease = prerelease;
                }
              } else {
                this.prerelease = prerelease;
              }
            }
            break;
          }
          default:
            throw new Error(`invalid increment argument: ${release}`);
        }
        this.raw = this.format();
        if (this.build.length) {
          this.raw += `+${this.build.join(".")}`;
        }
        return this;
      }
    };
    module.exports = SemVer;
  }
});
var require_parse = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/parse.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var parse = (version, options, throwErrors = false) => {
      if (version instanceof SemVer) {
        return version;
      }
      try {
        return new SemVer(version, options);
      } catch (er) {
        if (!throwErrors) {
          return null;
        }
        throw er;
      }
    };
    module.exports = parse;
  }
});
var require_valid = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/valid.js"(exports, module) {
    "use strict";
    var parse = require_parse();
    var valid = (version, options) => {
      const v = parse(version, options);
      return v ? v.version : null;
    };
    module.exports = valid;
  }
});
var require_lrucache = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/internal/lrucache.js"(exports, module) {
    "use strict";
    var LRUCache = class {
      constructor() {
        this.max = 1e3;
        this.map = /* @__PURE__ */ new Map();
      }
      get(key) {
        const value = this.map.get(key);
        if (value === void 0) {
          return void 0;
        } else {
          this.map.delete(key);
          this.map.set(key, value);
          return value;
        }
      }
      delete(key) {
        return this.map.delete(key);
      }
      set(key, value) {
        const deleted = this.delete(key);
        if (!deleted && value !== void 0) {
          if (this.map.size >= this.max) {
            const firstKey = this.map.keys().next().value;
            this.delete(firstKey);
          }
          this.map.set(key, value);
        }
        return this;
      }
    };
    module.exports = LRUCache;
  }
});
var require_compare = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/compare.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var compare = (a, b, loose) => new SemVer(a, loose).compare(new SemVer(b, loose));
    module.exports = compare;
  }
});
var require_eq = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/eq.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var eq = (a, b, loose) => compare(a, b, loose) === 0;
    module.exports = eq;
  }
});
var require_neq = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/neq.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var neq = (a, b, loose) => compare(a, b, loose) !== 0;
    module.exports = neq;
  }
});
var require_gt = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/gt.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var gt = (a, b, loose) => compare(a, b, loose) > 0;
    module.exports = gt;
  }
});
var require_gte = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/gte.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var gte = (a, b, loose) => compare(a, b, loose) >= 0;
    module.exports = gte;
  }
});
var require_lt = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/lt.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var lt = (a, b, loose) => compare(a, b, loose) < 0;
    module.exports = lt;
  }
});
var require_lte = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/lte.js"(exports, module) {
    "use strict";
    var compare = require_compare();
    var lte = (a, b, loose) => compare(a, b, loose) <= 0;
    module.exports = lte;
  }
});
var require_cmp = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/cmp.js"(exports, module) {
    "use strict";
    var eq = require_eq();
    var neq = require_neq();
    var gt = require_gt();
    var gte = require_gte();
    var lt = require_lt();
    var lte = require_lte();
    var cmp = (a, op, b, loose) => {
      switch (op) {
        case "===":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a === b;
        case "!==":
          if (typeof a === "object") {
            a = a.version;
          }
          if (typeof b === "object") {
            b = b.version;
          }
          return a !== b;
        case "":
        case "=":
        case "==":
          return eq(a, b, loose);
        case "!=":
          return neq(a, b, loose);
        case ">":
          return gt(a, b, loose);
        case ">=":
          return gte(a, b, loose);
        case "<":
          return lt(a, b, loose);
        case "<=":
          return lte(a, b, loose);
        default:
          throw new TypeError(`Invalid operator: ${op}`);
      }
    };
    module.exports = cmp;
  }
});
var require_comparator = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/classes/comparator.js"(exports, module) {
    "use strict";
    var ANY = /* @__PURE__ */ Symbol("SemVer ANY");
    var Comparator = class _Comparator {
      static get ANY() {
        return ANY;
      }
      constructor(comp, options) {
        options = parseOptions(options);
        if (comp instanceof _Comparator) {
          if (comp.loose === !!options.loose) {
            return comp;
          } else {
            comp = comp.value;
          }
        }
        comp = comp.trim().split(/\s+/).join(" ");
        debug("comparator", comp, options);
        this.options = options;
        this.loose = !!options.loose;
        this.parse(comp);
        if (this.semver === ANY) {
          this.value = "";
        } else {
          this.value = this.operator + this.semver.version;
        }
        debug("comp", this);
      }
      parse(comp) {
        const r = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
        const m = comp.match(r);
        if (!m) {
          throw new TypeError(`Invalid comparator: ${comp}`);
        }
        this.operator = m[1] !== void 0 ? m[1] : "";
        if (this.operator === "=") {
          this.operator = "";
        }
        if (!m[2]) {
          this.semver = ANY;
        } else {
          this.semver = new SemVer(m[2], this.options.loose);
        }
      }
      toString() {
        return this.value;
      }
      test(version) {
        debug("Comparator.test", version, this.options.loose);
        if (this.semver === ANY || version === ANY) {
          return true;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er) {
            return false;
          }
        }
        return cmp(version, this.operator, this.semver, this.options);
      }
      intersects(comp, options) {
        if (!(comp instanceof _Comparator)) {
          throw new TypeError("a Comparator is required");
        }
        if (this.operator === "") {
          if (this.value === "") {
            return true;
          }
          return new Range(comp.value, options).test(this.value);
        } else if (comp.operator === "") {
          if (comp.value === "") {
            return true;
          }
          return new Range(this.value, options).test(comp.semver);
        }
        options = parseOptions(options);
        if (options.includePrerelease && (this.value === "<0.0.0-0" || comp.value === "<0.0.0-0")) {
          return false;
        }
        if (!options.includePrerelease && (this.value.startsWith("<0.0.0") || comp.value.startsWith("<0.0.0"))) {
          return false;
        }
        if (this.operator.startsWith(">") && comp.operator.startsWith(">")) {
          return true;
        }
        if (this.operator.startsWith("<") && comp.operator.startsWith("<")) {
          return true;
        }
        if (this.semver.version === comp.semver.version && this.operator.includes("=") && comp.operator.includes("=")) {
          return true;
        }
        if (cmp(this.semver, "<", comp.semver, options) && this.operator.startsWith(">") && comp.operator.startsWith("<")) {
          return true;
        }
        if (cmp(this.semver, ">", comp.semver, options) && this.operator.startsWith("<") && comp.operator.startsWith(">")) {
          return true;
        }
        return false;
      }
    };
    module.exports = Comparator;
    var parseOptions = require_parse_options();
    var { safeRe: re, t } = require_re();
    var cmp = require_cmp();
    var debug = require_debug();
    var SemVer = require_semver();
    var Range = require_range();
  }
});
var require_range = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/classes/range.js"(exports, module) {
    "use strict";
    var SPACE_CHARACTERS = /\s+/g;
    var Range = class _Range {
      constructor(range, options) {
        options = parseOptions(options);
        if (range instanceof _Range) {
          if (range.loose === !!options.loose && range.includePrerelease === !!options.includePrerelease) {
            return range;
          } else {
            return new _Range(range.raw, options);
          }
        }
        if (range instanceof Comparator) {
          this.raw = range.value;
          this.set = [[range]];
          this.formatted = void 0;
          return this;
        }
        this.options = options;
        this.loose = !!options.loose;
        this.includePrerelease = !!options.includePrerelease;
        this.raw = range.trim().replace(SPACE_CHARACTERS, " ");
        this.set = this.raw.split("||").map((r) => this.parseRange(r.trim())).filter((c) => c.length);
        if (!this.set.length) {
          throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        }
        if (this.set.length > 1) {
          const first = this.set[0];
          this.set = this.set.filter((c) => !isNullSet(c[0]));
          if (this.set.length === 0) {
            this.set = [first];
          } else if (this.set.length > 1) {
            for (const c of this.set) {
              if (c.length === 1 && isAny(c[0])) {
                this.set = [c];
                break;
              }
            }
          }
        }
        this.formatted = void 0;
      }
      get range() {
        if (this.formatted === void 0) {
          this.formatted = "";
          for (let i = 0; i < this.set.length; i++) {
            if (i > 0) {
              this.formatted += "||";
            }
            const comps = this.set[i];
            for (let k = 0; k < comps.length; k++) {
              if (k > 0) {
                this.formatted += " ";
              }
              this.formatted += comps[k].toString().trim();
            }
          }
        }
        return this.formatted;
      }
      format() {
        return this.range;
      }
      toString() {
        return this.range;
      }
      parseRange(range) {
        range = range.replace(BUILDSTRIPRE, "");
        const memoOpts = (this.options.includePrerelease && FLAG_INCLUDE_PRERELEASE) | (this.options.loose && FLAG_LOOSE);
        const memoKey = memoOpts + ":" + range;
        const cached = cache.get(memoKey);
        if (cached) {
          return cached;
        }
        const loose = this.options.loose;
        const hr = loose ? re[t.HYPHENRANGELOOSE] : re[t.HYPHENRANGE];
        range = range.replace(hr, hyphenReplace(this.options.includePrerelease));
        debug("hyphen replace", range);
        range = range.replace(re[t.COMPARATORTRIM], comparatorTrimReplace);
        debug("comparator trim", range);
        range = range.replace(re[t.TILDETRIM], tildeTrimReplace);
        debug("tilde trim", range);
        range = range.replace(re[t.CARETTRIM], caretTrimReplace);
        debug("caret trim", range);
        let rangeList = range.split(" ").map((comp) => parseComparator(comp, this.options)).join(" ").split(/\s+/).map((comp) => replaceGTE0(comp, this.options));
        if (loose) {
          rangeList = rangeList.filter((comp) => {
            debug("loose invalid filter", comp, this.options);
            return !!comp.match(re[t.COMPARATORLOOSE]);
          });
        }
        debug("range list", rangeList);
        const rangeMap = /* @__PURE__ */ new Map();
        const comparators = rangeList.map((comp) => new Comparator(comp, this.options));
        for (const comp of comparators) {
          if (isNullSet(comp)) {
            return [comp];
          }
          rangeMap.set(comp.value, comp);
        }
        if (rangeMap.size > 1 && rangeMap.has("")) {
          rangeMap.delete("");
        }
        const result = [...rangeMap.values()];
        cache.set(memoKey, result);
        return result;
      }
      intersects(range, options) {
        if (!(range instanceof _Range)) {
          throw new TypeError("a Range is required");
        }
        return this.set.some((thisComparators) => {
          return isSatisfiable(thisComparators, options) && range.set.some((rangeComparators) => {
            return isSatisfiable(rangeComparators, options) && thisComparators.every((thisComparator) => {
              return rangeComparators.every((rangeComparator) => {
                return thisComparator.intersects(rangeComparator, options);
              });
            });
          });
        });
      }
      // if ANY of the sets match ALL of its comparators, then pass
      test(version) {
        if (!version) {
          return false;
        }
        if (typeof version === "string") {
          try {
            version = new SemVer(version, this.options);
          } catch (er) {
            return false;
          }
        }
        for (let i = 0; i < this.set.length; i++) {
          if (testSet(this.set[i], version, this.options)) {
            return true;
          }
        }
        return false;
      }
    };
    module.exports = Range;
    var LRU = require_lrucache();
    var cache = new LRU();
    var parseOptions = require_parse_options();
    var Comparator = require_comparator();
    var debug = require_debug();
    var SemVer = require_semver();
    var {
      safeRe: re,
      src,
      t,
      comparatorTrimReplace,
      tildeTrimReplace,
      caretTrimReplace
    } = require_re();
    var { FLAG_INCLUDE_PRERELEASE, FLAG_LOOSE } = require_constants();
    var BUILDSTRIPRE = new RegExp(src[t.BUILD], "g");
    var isNullSet = (c) => c.value === "<0.0.0-0";
    var isAny = (c) => c.value === "";
    var isSatisfiable = (comparators, options) => {
      let result = true;
      const remainingComparators = comparators.slice();
      let testComparator = remainingComparators.pop();
      while (result && remainingComparators.length) {
        result = remainingComparators.every((otherComparator) => {
          return testComparator.intersects(otherComparator, options);
        });
        testComparator = remainingComparators.pop();
      }
      return result;
    };
    var parseComparator = (comp, options) => {
      comp = comp.replace(re[t.BUILD], "");
      debug("comp", comp, options);
      comp = replaceCarets(comp, options);
      debug("caret", comp);
      comp = replaceTildes(comp, options);
      debug("tildes", comp);
      comp = replaceXRanges(comp, options);
      debug("xrange", comp);
      comp = replaceStars(comp, options);
      debug("stars", comp);
      return comp;
    };
    var isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
    var invalidXRangeOrder = (M, m, p) => isX(M) && !isX(m) || isX(m) && p && !isX(p);
    var replaceTildes = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceTilde(c, options)).join(" ");
    };
    var replaceTilde = (comp, options) => {
      const r = options.loose ? re[t.TILDELOOSE] : re[t.TILDE];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("tilde", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
        } else if (pr) {
          debug("replaceTilde pr", pr);
          ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
        } else {
          ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
        }
        debug("tilde return", ret);
        return ret;
      });
    };
    var replaceCarets = (comp, options) => {
      return comp.trim().split(/\s+/).map((c) => replaceCaret(c, options)).join(" ");
    };
    var replaceCaret = (comp, options) => {
      debug("caret", comp, options);
      const r = options.loose ? re[t.CARETLOOSE] : re[t.CARET];
      const z = options.includePrerelease ? "-0" : "";
      return comp.replace(r, (_, M, m, p, pr) => {
        debug("caret", comp, _, M, m, p, pr);
        let ret;
        if (isX(M)) {
          ret = "";
        } else if (isX(m)) {
          ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
        } else if (isX(p)) {
          if (M === "0") {
            ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
          } else {
            ret = `>=${M}.${m}.0${z} <${+M + 1}.0.0-0`;
          }
        } else if (pr) {
          debug("replaceCaret pr", pr);
          if (M === "0") {
            if (m === "0") {
              ret = `>=${M}.${m}.${p}-${pr} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
            }
          } else {
            ret = `>=${M}.${m}.${p}-${pr} <${+M + 1}.0.0-0`;
          }
        } else {
          debug("no pr");
          if (M === "0") {
            if (m === "0") {
              ret = `>=${M}.${m}.${p} <${M}.${m}.${+p + 1}-0`;
            } else {
              ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
            }
          } else {
            ret = `>=${M}.${m}.${p} <${+M + 1}.0.0-0`;
          }
        }
        debug("caret return", ret);
        return ret;
      });
    };
    var replaceXRanges = (comp, options) => {
      debug("replaceXRanges", comp, options);
      return comp.split(/\s+/).map((c) => replaceXRange(c, options)).join(" ");
    };
    var replaceXRange = (comp, options) => {
      comp = comp.trim();
      const r = options.loose ? re[t.XRANGELOOSE] : re[t.XRANGE];
      return comp.replace(r, (ret, gtlt, M, m, p, pr) => {
        debug("xRange", comp, ret, gtlt, M, m, p, pr);
        if (invalidXRangeOrder(M, m, p)) {
          return comp;
        }
        const xM = isX(M);
        const xm = xM || isX(m);
        const xp = xm || isX(p);
        const anyX = xp;
        if (gtlt === "=" && anyX) {
          gtlt = "";
        }
        pr = options.includePrerelease ? "-0" : "";
        if (xM) {
          if (gtlt === ">" || gtlt === "<") {
            ret = "<0.0.0-0";
          } else {
            ret = "*";
          }
        } else if (gtlt && anyX) {
          if (xm) {
            m = 0;
          }
          p = 0;
          if (gtlt === ">") {
            gtlt = ">=";
            if (xm) {
              M = +M + 1;
              m = 0;
              p = 0;
            } else {
              m = +m + 1;
              p = 0;
            }
          } else if (gtlt === "<=") {
            gtlt = "<";
            if (xm) {
              M = +M + 1;
            } else {
              m = +m + 1;
            }
          }
          if (gtlt === "<") {
            pr = "-0";
          }
          ret = `${gtlt + M}.${m}.${p}${pr}`;
        } else if (xm) {
          ret = `>=${M}.0.0${pr} <${+M + 1}.0.0-0`;
        } else if (xp) {
          ret = `>=${M}.${m}.0${pr} <${M}.${+m + 1}.0-0`;
        }
        debug("xRange return", ret);
        return ret;
      });
    };
    var replaceStars = (comp, options) => {
      debug("replaceStars", comp, options);
      return comp.trim().replace(re[t.STAR], "");
    };
    var replaceGTE0 = (comp, options) => {
      debug("replaceGTE0", comp, options);
      return comp.trim().replace(re[options.includePrerelease ? t.GTE0PRE : t.GTE0], "");
    };
    var hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr) => {
      if (isX(fM)) {
        from = "";
      } else if (isX(fm)) {
        from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
      } else if (isX(fp)) {
        from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
      } else if (fpr) {
        from = `>=${from}`;
      } else {
        from = `>=${from}${incPr ? "-0" : ""}`;
      }
      if (isX(tM)) {
        to = "";
      } else if (isX(tm)) {
        to = `<${+tM + 1}.0.0-0`;
      } else if (isX(tp)) {
        to = `<${tM}.${+tm + 1}.0-0`;
      } else if (tpr) {
        to = `<=${tM}.${tm}.${tp}-${tpr}`;
      } else if (incPr) {
        to = `<${tM}.${tm}.${+tp + 1}-0`;
      } else {
        to = `<=${to}`;
      }
      return `${from} ${to}`.trim();
    };
    var testSet = (set, version, options) => {
      for (let i = 0; i < set.length; i++) {
        if (!set[i].test(version)) {
          return false;
        }
      }
      if (version.prerelease.length && !options.includePrerelease) {
        for (let i = 0; i < set.length; i++) {
          debug(set[i].semver);
          if (set[i].semver === Comparator.ANY) {
            continue;
          }
          if (set[i].semver.prerelease.length > 0) {
            const allowed = set[i].semver;
            if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) {
              return true;
            }
          }
        }
        return false;
      }
      return true;
    };
  }
});
var require_satisfies = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/functions/satisfies.js"(exports, module) {
    "use strict";
    var Range = require_range();
    var satisfies = (version, range, options) => {
      try {
        range = new Range(range, options);
      } catch (er) {
        return false;
      }
      return range.test(version);
    };
    module.exports = satisfies;
  }
});
var require_min_version = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/ranges/min-version.js"(exports, module) {
    "use strict";
    var SemVer = require_semver();
    var Range = require_range();
    var gt = require_gt();
    var minVersion = (range, loose) => {
      range = new Range(range, loose);
      let minver = new SemVer("0.0.0");
      if (range.test(minver)) {
        return minver;
      }
      minver = new SemVer("0.0.0-0");
      if (range.test(minver)) {
        return minver;
      }
      minver = null;
      for (let i = 0; i < range.set.length; ++i) {
        const comparators = range.set[i];
        let setMin = null;
        comparators.forEach((comparator) => {
          const compver = new SemVer(comparator.semver.version);
          switch (comparator.operator) {
            case ">":
              if (compver.prerelease.length === 0) {
                compver.patch++;
              } else {
                compver.prerelease.push(0);
              }
              compver.raw = compver.format();
            /* fallthrough */
            case "":
            case ">=":
              if (!setMin || gt(compver, setMin)) {
                setMin = compver;
              }
              break;
            case "<":
            case "<=":
              break;
            /* istanbul ignore next */
            default:
              throw new Error(`Unexpected operation: ${comparator.operator}`);
          }
        });
        if (setMin && (!minver || gt(minver, setMin))) {
          minver = setMin;
        }
      }
      if (minver && range.test(minver)) {
        return minver;
      }
      return null;
    };
    module.exports = minVersion;
  }
});
var require_valid2 = __commonJS({
  "node_modules/.pnpm/semver@7.8.5/node_modules/semver/ranges/valid.js"(exports, module) {
    "use strict";
    var Range = require_range();
    var validRange = (range, options) => {
      try {
        return new Range(range, options).range || "*";
      } catch (er) {
        return null;
      }
    };
    module.exports = validRange;
  }
});
var createInitFlow = ({
  flow,
  adapters,
  config
}) => {
  return (remotesOrManifestUrl) => flow.getRemoteEntries(remotesOrManifestUrl).then(flow.processRemoteEntries).then(flow.determineSharedExternals).then(flow.poolSharedExternals).then(flow.generateImportMap).then((importMap) => flow.commitChanges(importMap, { override: true })).then(flow.exposeModuleLoader).then((loadRemoteModule2) => ({
    config,
    adapters,
    loadRemoteModule: loadRemoteModule2
  }));
};
var createInitRemoteEntryFlow = ({
  flow
}) => {
  const processDynamicRemoteEntry = (remoteEntry) => flow.updateCache(remoteEntry).then(flow.poolDynamicExternals).then(flow.convertToImportMap).then(flow.commitChanges);
  return (remoteEntryUrl, remote) => flow.getRemoteEntry(remoteEntryUrl, remote).then((entry) => entry.map(processDynamicRemoteEntry).orElse(Promise.resolve())).then(() => void 0);
};
var NFError = class extends Error {
  constructor(message, cause) {
    super(message, cause);
    this.name = "NFError";
  }
};
function join(pathA, pathB) {
  pathA = pathA.endsWith("/") ? pathA.slice(0, -1) : pathA;
  pathB = pathB.startsWith("/") ? pathB.slice(1) : pathB;
  return `${pathA}/${pathB}`;
}
function getScope(path) {
  if (!path) return "";
  const parts = path.split("/");
  if (parts[parts.length - 1] === "" || parts[parts.length - 1].includes(".")) {
    parts.pop();
  }
  if (parts.length < 1) return "";
  return `${parts.join("/")}/`;
}
function createGetRemoteEntries(config, ports) {
  return (remotesOrManifestUrl = {}) => {
    const manifestPromise = config.manifestIntegrity ? ports.manifestProvider.provide(remotesOrManifestUrl, {
      integrity: config.manifestIntegrity
    }) : ports.manifestProvider.provide(remotesOrManifestUrl);
    return manifestPromise.catch((e) => {
      config.log.error(1, "Could not fetch manifest.", e);
      return Promise.reject(new NFError("Failed to fetch manifest"));
    }).then(addHostRemoteEntry).then(fetchRemoteEntries).then(removeSkippedRemotes).then(checkForSSE);
  };
  function addHostRemoteEntry(manifest) {
    if (!config.hostRemoteEntry) return manifest;
    const { name, url, integrity } = config.hostRemoteEntry;
    return __spreadProps(__spreadValues({}, manifest), {
      [name]: integrity ? { url, integrity } : url
    });
  }
  function normalizeEntry(descriptor) {
    return typeof descriptor === "string" ? { url: descriptor } : descriptor;
  }
  function withCacheTag(url, cacheTag) {
    if (!cacheTag) return url;
    return `${url}${url.includes("?") ? "&" : "?"}cacheTag=${cacheTag}`;
  }
  function resolveCacheTag(remoteName) {
    if (config.hostRemoteEntry && remoteName === config.hostRemoteEntry.name && config.hostRemoteEntry.cacheTag) {
      return config.hostRemoteEntry.cacheTag;
    }
    return config.profile.cacheTag;
  }
  async function fetchRemoteEntries(manifest) {
    const fetchPromises = Object.entries(manifest).map(
      ([remoteName, descriptor]) => fetchRemoteEntry(remoteName, descriptor)
    );
    return Promise.all(fetchPromises);
  }
  async function fetchRemoteEntry(remoteName, descriptor) {
    const { url: remoteEntryUrl, integrity } = normalizeEntry(descriptor);
    let isOverride = false;
    let skip = false;
    ports.remoteInfoRepo.tryGet(remoteName).ifPresent((cachedRemoteInfo) => {
      if (config.profile.overrideCachedRemotes !== "never" && (remoteEntryUrl !== join(cachedRemoteInfo.scopeUrl, "remoteEntry.json") || config.profile.overrideCachedRemotesIfURLMatches)) {
        config.log.debug(1, `Overriding existing remote '${remoteName}' with '${remoteEntryUrl}'.`);
        isOverride = true;
      } else {
        config.log.debug(1, `Found remote '${remoteName}' in storage, omitting fetch.`);
        skip = true;
      }
    });
    if (skip) return false;
    const fetchUrl = withCacheTag(remoteEntryUrl, resolveCacheTag(remoteName));
    try {
      const remoteEntry = integrity ? await ports.remoteEntryProvider.provide(fetchUrl, { integrity }) : await ports.remoteEntryProvider.provide(fetchUrl);
      config.log.debug(
        1,
        `Fetched '${remoteEntry.name}' from '${remoteEntry.url}', exposing: ${JSON.stringify(remoteEntry.exposes)}`
      );
      return prepareRemoteEntry(remoteEntry, remoteName, isOverride);
    } catch (error) {
      if (config.strict.strictRemoteEntry) {
        config.log.error(1, `Could not fetch remote '${remoteName}'.`, error);
        return Promise.reject(new NFError(`Could not fetch remote '${remoteName}'`));
      }
      config.log.warn(1, `Could not fetch remote '${remoteName}'. skipping init.`, error);
      return Promise.resolve(false);
    }
  }
  function prepareRemoteEntry(remoteEntry, expectedRemoteName, isOverride) {
    if (isOverride) remoteEntry.override = isOverride;
    if (!!config.hostRemoteEntry && expectedRemoteName === config.hostRemoteEntry.name) {
      remoteEntry.host = true;
      remoteEntry.name = config.hostRemoteEntry.name;
    }
    if (remoteEntry.name !== expectedRemoteName) {
      const errorDetails = `Fetched remote '${remoteEntry.name}' does not match requested '${expectedRemoteName}'.`;
      if (config.strict.strictRemoteEntry) {
        throw new NFError(errorDetails);
      }
      config.log.warn(1, `${errorDetails} Omitting expected name.`);
    }
    return remoteEntry;
  }
  function removeSkippedRemotes(remoteEntries) {
    return remoteEntries.filter((entry) => entry !== false);
  }
  function checkForSSE(remoteEntries) {
    if (config.sse) {
      remoteEntries.forEach((entry) => {
        if (entry.buildNotificationsEndpoint) {
          ports.sse.watchRemoteBuilds(
            join(getScope(entry.url), entry.buildNotificationsEndpoint)
          );
          config.log.debug(1, `Registered SSE endpoint of remote '${entry.name}' `);
          return;
        }
        config.log.debug(1, `Remote ${entry.name} has no defined 'buildNotificationsEndpoint'`);
      });
    }
    return remoteEntries;
  }
}
function createStoreRemoteEntry(config, ports, logStep) {
  return (remoteEntry, onSharedExternal) => {
    if (remoteEntry?.override) removeCachedRemoteEntry(remoteEntry);
    addRemoteInfoToStorage(remoteEntry);
    addExternalsToStorage(remoteEntry, onSharedExternal);
    addSharedChunksToStorage(remoteEntry);
  };
  function removeCachedRemoteEntry(remoteEntry) {
    ports.remoteInfoRepo.remove(remoteEntry.name);
    ports.scopedExternalsRepo.remove(remoteEntry.name);
    ports.sharedExternalsRepo.removeFromAllScopes(remoteEntry.name);
  }
  function addRemoteInfoToStorage({ name, url, exposes, integrity }) {
    ports.remoteInfoRepo.addOrUpdate(name, __spreadValues({
      scopeUrl: getScope(url),
      exposes: Object.values(exposes ?? []).map((m) => ({
        moduleName: m.key,
        file: m.outFileName
      }))
    }, integrity ? { integrity } : {}));
  }
  function addExternalsToStorage(remoteEntry, onSharedExternal) {
    remoteEntry.shared.forEach((external) => {
      const tag = resolveVersion(remoteEntry, external);
      if (tag === null) return;
      if (external.singleton) {
        if (external.pool?.trim()) ports.sharedExternalsRepo.markPoolTagPresent();
        onSharedExternal(remoteEntry, external, sharedExternalContext(remoteEntry, external, tag));
      } else {
        addScopedExternal(remoteEntry, external, tag);
      }
    });
  }
  function addSharedChunksToStorage(remoteEntry) {
    if (!remoteEntry.chunks) return;
    config.log.debug(
      logStep,
      `Adding chunks for remote "${remoteEntry.name}", bundles: [${Object.keys(remoteEntry.chunks).join(", ")}]`
    );
    Object.entries(remoteEntry.chunks).forEach(([bundleName, chunks]) => {
      ports.sharedChunksRepo.addOrReplace(remoteEntry.name, bundleName, chunks);
    });
  }
  function addScopedExternal(remoteEntry, sharedInfo, tag) {
    ports.scopedExternalsRepo.addExternal(remoteEntry.name, sharedInfo.packageName, {
      tag,
      bundle: sharedInfo.bundle,
      entries: sharedInfo.entries
    });
  }
  function resolveVersion(remoteEntry, external) {
    if (external.version && ports.versionCheck.isValidSemver(external.version)) {
      return external.version;
    }
    const errorMsg = `[${remoteEntry.name}][${external.packageName}] Version '${external.version}' is not a valid version.`;
    if (config.strict.strictExternalVersion) {
      config.log.error(logStep, errorMsg);
      throw new NFError(`Could not process remote '${remoteEntry.name}'`);
    }
    if (config.profile.skipInvalidExternalVersions) {
      config.log.warn(logStep, `${errorMsg} Skipping external.`);
      return null;
    }
    config.log.warn(logStep, errorMsg);
    return ports.versionCheck.smallestVersion(external.requiredVersion);
  }
  function sharedExternalContext(remoteEntry, sharedInfo, tag) {
    const scopeType = ports.sharedExternalsRepo.scopeType(sharedInfo.shareScope);
    const remote = __spreadProps(__spreadValues({
      name: remoteEntry.name,
      bundle: sharedInfo.bundle,
      strictVersion: sharedInfo.strictVersion,
      cached: false,
      requiredVersion: scopeType === "strict" ? tag : sharedInfo.requiredVersion || tag
    }, sharedInfo.pool?.trim() ? { pool: sharedInfo.pool } : {}), {
      entries: sharedInfo.entries
    });
    const cached = ports.sharedExternalsRepo.tryGet(sharedInfo.packageName, sharedInfo.shareScope).orElse({ dirty: false, versions: [] });
    return {
      tag,
      remote,
      cached,
      scopeType,
      assertSameVersionCompatibility(matchingVersion) {
        if (!remote.strictVersion) return;
        if (matchingVersion.remotes[0].requiredVersion === remote.requiredVersion) return;
        const errorMsg = `[${remoteEntry.name}][${sharedInfo.packageName}@${sharedInfo.version}] Required version-range '${remote.requiredVersion}' does not match cached version-range '${matchingVersion.remotes[0].requiredVersion}'`;
        if (config.strict.strictExternalSameVersionCompatibility) {
          config.log.error(logStep, errorMsg);
          throw new NFError(`Could not process remote '${remoteEntry.name}'`);
        }
        config.log.warn(logStep, errorMsg);
      },
      commit() {
        ports.sharedExternalsRepo.addOrUpdate(
          sharedInfo.packageName,
          {
            dirty: cached.dirty,
            versions: cached.versions.sort((a, b) => ports.versionCheck.compare(b.tag, a.tag))
          },
          sharedInfo.shareScope
        );
      }
    };
  }
}
function createProcessRemoteEntries(config, ports) {
  const storeRemoteEntry = createStoreRemoteEntry(config, ports, 2);
  return (remoteEntries) => {
    try {
      remoteEntries.forEach((remoteEntry) => storeRemoteEntry(remoteEntry, addSharedExternal));
      return Promise.resolve(remoteEntries);
    } catch (e) {
      return Promise.reject(e);
    }
  };
  function addSharedExternal(remoteEntry, _sharedInfo, {
    tag,
    remote,
    cached,
    scopeType,
    assertSameVersionCompatibility,
    commit
  }) {
    const matchingVersion = cached.versions.find((version) => version.tag === tag);
    if (matchingVersion) {
      assertSameVersionCompatibility(matchingVersion);
      if (!matchingVersion.host && !!remoteEntry?.host) {
        matchingVersion.host = true;
        matchingVersion.remotes.unshift(remote);
      } else matchingVersion.remotes.push(remote);
    } else {
      if (scopeType !== "strict") cached.dirty = true;
      cached.versions.push({
        tag,
        action: scopeType === "strict" ? "share" : "skip",
        host: !!remoteEntry?.host,
        remotes: [remote]
      });
    }
    commit();
  }
}
var GLOBAL_SCOPE = "__GLOBAL__";
var STRICT_SCOPE = "strict";
function createDetermineSharedExternals(config, ports) {
  return () => {
    for (const shareScope of ports.sharedExternalsRepo.getScopes()) {
      const sharedExternals = ports.sharedExternalsRepo.getFromScope(shareScope);
      try {
        Object.entries(sharedExternals).filter(([_, e]) => e.dirty).forEach(
          ([name, external]) => ports.sharedExternalsRepo.addOrUpdate(
            name,
            setVersionActions(name, external),
            shareScope
          )
        );
      } catch (error) {
        config.log.error(
          3,
          `[${shareScope ?? GLOBAL_SCOPE}] failed to determine shared externals.`,
          {
            sharedExternals,
            error
          }
        );
        return Promise.reject(
          new NFError(
            `Could not determine shared externals in scope ${shareScope}.`,
            error
          )
        );
      }
    }
    return Promise.resolve();
  };
  function uncoveredTears(external, winner) {
    const basis = winner.remotes[0].entries;
    return external.versions.reduce((sum, v) => {
      if (v === winner) return sum;
      if (!ports.versionCheck.isCompatible(winner.tag, v.remotes[0].requiredVersion)) return sum;
      return sum + v.remotes.reduce((n, r) => n + Object.keys(r.entries).filter((e) => !(e in basis)).length, 0);
    }, 0);
  }
  function setVersionActions(externalName, external) {
    if (external.versions.length === 1) {
      external.versions[0].action = "share";
      external.dirty = false;
      return external;
    }
    let sharedVersion = external.versions.find((v) => v.host);
    if (!sharedVersion && config.profile.latestSharedExternal) {
      sharedVersion = external.versions[0];
    }
    if (!sharedVersion) {
      let leastExtraDownloads = Number.MAX_VALUE;
      let leastTears = Number.MAX_VALUE;
      external.versions.forEach((vA) => {
        const extraDownloads = external.versions.filter(
          (vB) => !vB.remotes[0].cached && vB.remotes[0].strictVersion && !ports.versionCheck.isCompatible(vA.tag, vB.remotes[0].requiredVersion)
        ).length;
        const tears = uncoveredTears(external, vA);
        if (extraDownloads < leastExtraDownloads || extraDownloads === leastExtraDownloads && tears < leastTears) {
          leastExtraDownloads = extraDownloads;
          leastTears = tears;
          sharedVersion = vA;
        }
      });
    }
    if (!sharedVersion) {
      throw new NFError(`[${externalName}] Could not determine shared version!`);
    }
    external.versions.forEach((v) => {
      if (ports.versionCheck.isCompatible(sharedVersion.tag, v.remotes[0].requiredVersion)) {
        v.action = "skip";
        return;
      }
      if (config.strict.strictExternalCompatibility && v.remotes[0].strictVersion) {
        config.log.error(
          3,
          `[${v.remotes[0].name}][${externalName}@${v.tag}] Is not compatible with requiredRange '${sharedVersion.remotes[0]?.requiredVersion}' from remote '${sharedVersion.remotes[0].name}'.`
        );
        throw new NFError(`External ${externalName}@${v.tag} could not be shared.`);
      }
      v.action = v.remotes[0].strictVersion ? "scope" : "skip";
    });
    sharedVersion.action = "share";
    if (config.strict.strictEntryPointCoverage) {
      const basis = sharedVersion.remotes[0].entries;
      external.versions.forEach((v) => {
        if (v.action !== "skip") return;
        const uncovered = v.remotes.some(
          (r) => Object.keys(r.entries).some((entrypoint) => !(entrypoint in basis))
        );
        if (uncovered) {
          v.action = "scope";
          config.log.debug(
            3,
            `[${externalName}@${v.tag}] Scoped: entrypoints not covered by shared ${externalName}@${sharedVersion.tag}.`
          );
        }
      });
    }
    external.dirty = false;
    return external;
  }
}
var SCOPED_PACKAGE = /^@([^/]+)\//;
function createDSU() {
  const ids = /* @__PURE__ */ new Map();
  const parent = [];
  const size = [];
  const intern = (key) => {
    let id = ids.get(key);
    if (id === void 0) {
      id = parent.length;
      ids.set(key, id);
      parent.push(id);
      size.push(1);
    }
    return id;
  };
  const findRoot = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  return {
    union(a, b) {
      let rootA = findRoot(intern(a));
      let rootB = findRoot(intern(b));
      if (rootA === rootB) return;
      if (size[rootA] < size[rootB]) [rootA, rootB] = [rootB, rootA];
      parent[rootB] = rootA;
      size[rootA] = size[rootA] + size[rootB];
    },
    // Interns the key if unseen — an isolated key is its own component.
    component(key) {
      return findRoot(intern(key));
    }
  };
}
var extNode = (name) => `ext\0${name}`;
var tagNode = (remote, tag) => `tag\0${remote}\0${tag}`;
var scopeNode = (scope) => `scope\0${scope}`;
function autoScope(name, useAutoExternalPooling) {
  return useAutoExternalPooling ? SCOPED_PACKAGE.exec(name)?.[1] : void 0;
}
function groupByMembership(candidates, log) {
  const dsu = createDSU();
  const tagged = /* @__PURE__ */ new Set();
  const poolable = [];
  for (const candidate of candidates) {
    let joined = false;
    if (candidate.scope !== void 0) {
      dsu.union(extNode(candidate.name), scopeNode(candidate.scope));
      joined = true;
    }
    for (const edge of candidate.tags) {
      dsu.union(extNode(candidate.name), tagNode(edge.remote, edge.tag));
      tagged.add(candidate.name);
      joined = true;
    }
    if (joined) poolable.push({ name: candidate.name, value: candidate.value });
  }
  const byComponent = /* @__PURE__ */ new Map();
  for (const entry of poolable) {
    const root = dsu.component(extNode(entry.name));
    (byComponent.get(root) ?? byComponent.set(root, []).get(root)).push(entry);
  }
  const pools = [];
  for (const members of byComponent.values()) {
    members.sort((a, b) => a.name.localeCompare(b.name));
    if (members.length < 2) {
      const only = members[0];
      if (tagged.has(only.name)) {
        log?.warn(
          3,
          `[${only.name}] declares a 'pool' tag but no other external joined its pool; likely a typo or a missing sibling.`
        );
      }
      continue;
    }
    pools.push(members);
  }
  pools.sort((a, b) => a[0].name.localeCompare(b[0].name));
  return new Map(pools.map((members) => [members[0].name, members.map((m) => m.value)]));
}
function buildPools(sharedExternals, useAutoExternalPooling, log) {
  const candidates = Object.entries(sharedExternals).map(
    ([name, external]) => ({
      name,
      scope: autoScope(name, useAutoExternalPooling),
      tags: external.versions.flatMap(
        (v) => v.remotes.flatMap((r) => {
          const tag = r.pool?.trim();
          return tag ? [{ remote: r.name, tag }] : [];
        })
      ),
      value: { name, external }
    })
  );
  return groupByMembership(candidates, log);
}
function remotesInPool(members) {
  return [
    ...new Set(members.flatMap((m) => m.external.versions.flatMap((v) => v.remotes.map((r) => r.name))))
  ];
}
function islandedRemotes(members) {
  const islanded = /* @__PURE__ */ new Set();
  for (const member of members)
    for (const version of member.external.versions)
      if (version.action === "scope") for (const remote of version.remotes) islanded.add(remote.name);
  return islanded;
}
function createPoolSharedExternals(config, ports) {
  return () => {
    const { useAutoExternalPooling } = config.feature;
    if (!useAutoExternalPooling && !ports.sharedExternalsRepo.hasPoolTag()) {
      return Promise.resolve();
    }
    for (const scope of ports.sharedExternalsRepo.getScopes()) {
      if (ports.sharedExternalsRepo.scopeType(scope) === "strict") continue;
      const sharedExternals = ports.sharedExternalsRepo.getFromScope(scope);
      try {
        for (const [poolName, members] of buildPools(
          sharedExternals,
          useAutoExternalPooling,
          config.log
        )) {
          poolFamily(poolName, members, scope);
        }
      } catch (error) {
        if (error instanceof NFError) return Promise.reject(error);
        config.log.error(3, `[${scope}] failed to pool shared externals.`, {
          sharedExternals,
          error
        });
        return Promise.reject(
          new NFError(`Could not pool shared externals in scope ${scope}.`, error)
        );
      }
    }
    return Promise.resolve();
  };
  function poolFamily(poolName, members, scope) {
    if (members.length < 2) return;
    const allRemotes = remotesInPool(members);
    if (allRemotes.length < 2) return;
    const islanded = islandedRemotes(members);
    config.log.debug(
      3,
      `[${scope}][pool:${poolName}] ${members.length} members across ${allRemotes.length} remotes, islanded={${[...islanded].join(", ") || "∅"}}
` + members.map((m) => `  - ${m.name}`).join("\n")
    );
    if (islanded.size > 0 && config.strict.strictExternalCompatibility) {
      config.log.error(
        3,
        `[${scope}][pool:${poolName}] version-incompatible remotes cannot be pooled: {${[...islanded].join(", ")}}.`
      );
      throw new NFError(`Could not pool '${poolName}' in scope ${scope}.`);
    }
    for (const member of members) {
      const rebuilt = rebuildMember(member, islanded);
      warnIfScopedOnly(poolName, member.name, rebuilt, scope);
      ports.sharedExternalsRepo.addOrUpdate(member.name, rebuilt, scope);
    }
  }
  function warnIfScopedOnly(poolName, memberName, rebuilt, scope) {
    if (rebuilt.versions.some((v) => v.action === "share")) return;
    const consumers = new Set(rebuilt.versions.flatMap((v) => v.remotes.map((r) => r.name))).size;
    if (consumers < 2) return;
    config.log.warn(
      3,
      `[${scope}][pool:${poolName}] '${memberName}' is scoped-only — no coherent shared build provides it; ${consumers} remotes download their own copy.`
    );
  }
  function rebuildMember(member, islanded) {
    const entries = member.external.versions.flatMap(
      (v) => v.remotes.map((meta) => ({ remote: meta.name, tag: v.tag, host: v.host, action: v.action, meta }))
    );
    const isScoped = (e) => islanded.has(e.remote) || e.action === "scope";
    let scoped = entries.filter(isScoped);
    let clean = entries.filter((e) => !isScoped(e));
    if (!clean.some((e) => e.action === "share")) {
      scoped = [...scoped, ...clean];
      clean = [];
    }
    const shareEntries = clean.filter((e) => e.action === "share");
    const shareVersion = shareEntries.length > 0 ? [
      {
        tag: shareEntries[0].tag,
        host: shareEntries[0].host,
        action: "share",
        remotes: shareEntries.map((e) => e.meta)
      }
    ] : [];
    const skipByTag = /* @__PURE__ */ new Map();
    for (const e of clean) {
      if (e.action !== "skip") continue;
      const version = skipByTag.get(e.tag) ?? {
        tag: e.tag,
        host: e.host,
        action: "skip",
        remotes: []
      };
      version.remotes.push(e.meta);
      skipByTag.set(e.tag, version);
    }
    const scopeByTag = /* @__PURE__ */ new Map();
    for (const e of scoped) {
      const version = scopeByTag.get(e.tag) ?? {
        tag: e.tag,
        host: false,
        action: "scope",
        remotes: []
      };
      version.remotes.push(e.meta);
      scopeByTag.set(e.tag, version);
    }
    return {
      dirty: false,
      versions: [...shareVersion, ...skipByTag.values(), ...scopeByTag.values()]
    };
  }
}
var BuildNotificationType2 = ((BuildNotificationType22) => {
  BuildNotificationType22["COMPLETED"] = "federation-rebuild-complete";
  BuildNotificationType22["ERROR"] = "federation-rebuild-error";
  BuildNotificationType22["CANCELLED"] = "federation-rebuild-cancelled";
  return BuildNotificationType22;
})(BuildNotificationType2 || {});
var CHUNK_PREFIX2 = "@nf-internal";
function toChunkImport2(fileName) {
  if (fileName.startsWith("./")) {
    fileName = fileName.slice(2);
  }
  const packageName = fileName.replace(/.(m|c)?js$/, "");
  return CHUNK_PREFIX2 + "/" + packageName;
}
function createGenerateImportMap(config, ports) {
  return () => {
    const importMap = { imports: {} };
    const chunkBundles = {};
    try {
      addScopedExternals(importMap, chunkBundles);
      addshareScopeExternals(importMap, chunkBundles);
      addGlobalSharedExternals(importMap, chunkBundles);
      addRemoteInfos(importMap, chunkBundles);
      addChunkImports(importMap, chunkBundles);
      return Promise.resolve(importMap);
    } catch (e) {
      return Promise.reject(e);
    }
  };
  function addScopedExternals(importMap, chunkBundles) {
    const scopedExternals = ports.scopedExternalsRepo.getAll();
    for (const [remoteName, externals] of Object.entries(scopedExternals)) {
      const remote = ports.remoteInfoRepo.tryGet(remoteName).orThrow(() => {
        config.log.error(4, `[scoped][${remoteName}] Remote name not found in cache.`);
        return new NFError("Could not create ImportMap.");
      });
      addToScope(importMap, remote.scopeUrl, createScopeModules(externals, remote.scopeUrl));
      for (const version of Object.values(externals)) {
        for (const file of Object.values(version.entries)) {
          addIntegrity(importMap, join(remote.scopeUrl, file), remoteName, file);
        }
      }
      Object.values(externals).filter((e) => !!e.bundle).forEach((e) => registerBundleChunks(chunkBundles, remoteName, e.bundle));
    }
    return importMap;
  }
  function createScopeModules(externals, scope) {
    const modules = {};
    for (const version of Object.values(externals)) {
      for (const [packageName, file] of Object.entries(version.entries)) {
        modules[packageName] = join(scope, file);
      }
    }
    return modules;
  }
  function addshareScopeExternals(importMap, chunkBundles) {
    const shareScopes = ports.sharedExternalsRepo.getScopes({ includeGlobal: false });
    for (const shareScope of shareScopes) {
      processshareScope(importMap, shareScope, chunkBundles);
    }
    return importMap;
  }
  function processshareScope(importMap, shareScope, chunkBundles) {
    const sharedExternals = ports.sharedExternalsRepo.getFromScope(shareScope);
    for (const [externalName, external] of Object.entries(sharedExternals)) {
      let override = void 0;
      let overrideScope = void 0;
      for (const version of external.versions) {
        if (version.action === "scope") {
          for (const remote of version.remotes) {
            const remoteScope = getScope2(shareScope, remote.name, externalName);
            for (const [packageName, file] of Object.entries(remote.entries)) {
              const url = join(remoteScope, file);
              addToScope(importMap, remoteScope, { [packageName]: url });
              addIntegrity(importMap, url, remote.name, file);
            }
            registerBundleChunks(chunkBundles, remote.name, remote.bundle);
            remote.cached = true;
          }
          continue;
        }
        version.remotes[0].cached = true;
        let source = version.remotes[0];
        let sourceScope = getScope2(shareScope, source.name, externalName);
        if (version.action === "share") {
          registerBundleChunks(chunkBundles, source.name, source.bundle);
        } else if (version.action === "skip") {
          if (!override) {
            override = findOverride(external, shareScope, externalName) ?? "NOT_AVAILABLE";
          }
          if (override !== "NOT_AVAILABLE") {
            if (!overrideScope)
              overrideScope = getScope2(shareScope, override.remotes[0].name, externalName);
            source = override.remotes[0];
            sourceScope = overrideScope;
            override.remotes[0].cached = true;
            version.remotes[0].cached = false;
          }
        }
        const mappings = Object.entries(source.entries).map(([packageName, file]) => ({
          packageName,
          url: join(sourceScope, file),
          name: source.name,
          file
        }));
        version.remotes.forEach((r) => {
          const rScope = getScope2(shareScope, r.name, externalName);
          for (const m of mappings) {
            addToScope(importMap, rScope, { [m.packageName]: m.url });
          }
          for (const [packageName, file] of Object.entries(r.entries)) {
            if (packageName in source.entries) continue;
            if (config.strict.strictEntryPointCoverage) {
              warnUncoveredEntrypoint(shareScope, externalName, r.name, packageName);
              continue;
            }
            const url = join(rScope, file);
            addToScope(importMap, rScope, { [packageName]: url });
            addIntegrity(importMap, url, r.name, file);
            r.cached = true;
          }
        });
        for (const m of mappings) {
          addIntegrity(importMap, m.url, m.name, m.file);
        }
      }
      ports.sharedExternalsRepo.addOrUpdate(externalName, external, shareScope);
    }
  }
  function findOverride(external, shareScope, externalName) {
    const sharedVersions = external.versions.filter((v) => v.action === "share");
    const scopedExternalName = `${shareScope}.${externalName}`;
    if (sharedVersions.length > 1) {
      handleMultipleSharedVersions(scopedExternalName);
    }
    if (sharedVersions.length < 1) {
      if (config.strict.strictImportMap) {
        config.log.error(4, `[${shareScope}][${externalName}] shareScope has no override version.`);
        throw new NFError("Could not create ImportMap.");
      }
      config.log.debug(
        4,
        `[${shareScope}][${externalName}] shareScope has no override version, scoping override versions.`
      );
    }
    return sharedVersions[0];
  }
  function handleMultipleSharedVersions(scopedExternalName) {
    if (config.strict.strictImportMap) {
      config.log.error(
        4,
        `[${scopedExternalName}] ShareScope external has multiple shared versions.`
      );
      throw new NFError("Could not create ImportMap.");
    }
    config.log.warn(4, `ShareScope external ${scopedExternalName} has multiple shared versions.`);
  }
  function addGlobalSharedExternals(importMap, chunkBundles) {
    const sharedExternals = ports.sharedExternalsRepo.getFromScope();
    for (const [externalName, external] of Object.entries(sharedExternals)) {
      for (const version of external.versions) {
        if (version.action === "skip") continue;
        if (version.action === "scope") {
          for (const remote of version.remotes) {
            const remoteScope = getScope2(GLOBAL_SCOPE, remote.name, externalName);
            for (const [packageName, file] of Object.entries(remote.entries)) {
              const url = join(remoteScope, file);
              addToScope(importMap, remoteScope, { [packageName]: url });
              addIntegrity(importMap, url, remote.name, file);
            }
            remote.cached = true;
            registerBundleChunks(chunkBundles, remote.name, remote.bundle);
          }
          continue;
        }
        if (importMap.imports[externalName]) {
          notifyDuplicateGlobalExternal(externalName);
          continue;
        }
        const scope = getScope2(GLOBAL_SCOPE, version.remotes[0].name, externalName);
        for (const [packageName, file] of Object.entries(version.remotes[0].entries)) {
          const url = join(scope, file);
          addToGlobal(importMap, { [packageName]: url });
          addIntegrity(importMap, url, version.remotes[0].name, file);
        }
        registerBundleChunks(chunkBundles, version.remotes[0].name, version.remotes[0].bundle);
        version.remotes[0].cached = true;
      }
      for (const version of external.versions) {
        if (version.action !== "skip") continue;
        const remote = version.remotes[0];
        for (const [packageName, file] of Object.entries(remote.entries)) {
          if (importMap.imports[packageName]) continue;
          if (config.strict.strictEntryPointCoverage) {
            warnUncoveredEntrypoint(GLOBAL_SCOPE, externalName, remote.name, packageName);
            continue;
          }
          const scope = getScope2(GLOBAL_SCOPE, remote.name, externalName);
          const url = join(scope, file);
          addToGlobal(importMap, { [packageName]: url });
          addIntegrity(importMap, url, remote.name, file);
          registerBundleChunks(chunkBundles, remote.name, remote.bundle);
          remote.cached = true;
        }
      }
      ports.sharedExternalsRepo.addOrUpdate(externalName, external);
    }
    return importMap;
  }
  function warnUncoveredEntrypoint(scope, externalName, remoteName, packageName) {
    const msg = `[${scope}][${externalName}][${remoteName}] Entrypoint '${packageName}' is not covered by the shared version.`;
    if (config.strict.strictImportMap) {
      config.log.error(4, msg);
      throw new NFError("Could not create ImportMap.");
    }
    config.log.warn(4, msg);
  }
  function notifyDuplicateGlobalExternal(externalName) {
    if (config.strict.strictImportMap) {
      config.log.error(4, `[${externalName}] Shared external has multiple shared versions.`);
      throw new NFError("Could not create ImportMap.");
    }
    config.log.warn(4, `Singleton external ${externalName} has multiple shared versions.`);
  }
  function addToScope(importMap, scope, imports) {
    if (!importMap.scopes) importMap.scopes = {};
    if (!importMap.scopes[scope]) importMap.scopes[scope] = {};
    importMap.scopes[scope] = Object.assign(importMap.scopes[scope], imports);
  }
  function addToGlobal(importMap, imports) {
    importMap.imports = Object.assign(importMap.imports, imports);
  }
  function addRemoteInfos(importMap, chunkBundles) {
    const remotes = ports.remoteInfoRepo.getAll();
    for (const [remoteName, remote] of Object.entries(remotes)) {
      addRemoteExposedModules(importMap, remoteName, remote);
      registerBundleChunks(chunkBundles, remoteName, "mapping-or-exposed");
    }
  }
  function addRemoteExposedModules(importMap, remoteName, remote) {
    for (const exposed of remote.exposes) {
      const moduleName = join(remoteName, exposed.moduleName);
      const moduleUrl = join(remote.scopeUrl, exposed.file);
      importMap.imports[moduleName] = moduleUrl;
      addIntegrity(importMap, moduleUrl, remoteName, exposed.file);
    }
  }
  function registerBundleChunks(chunkBundles, remoteName, bundleName) {
    if (!bundleName) return chunkBundles;
    if (!chunkBundles[remoteName]) chunkBundles[remoteName] = /* @__PURE__ */ new Set();
    chunkBundles[remoteName].add(bundleName);
    return chunkBundles;
  }
  function addChunkImports(importMap, chunkBundles) {
    Object.entries(chunkBundles).forEach(([remoteName, bundles]) => {
      const baseUrl = getScope2("CHUNKS", remoteName);
      const imports = Array.from(bundles).reduce((_imports, bundleName) => {
        ports.sharedChunksRepo.tryGet(remoteName, bundleName).ifPresent((files) => {
          files.forEach((file) => {
            const url = join(baseUrl, file);
            _imports[toChunkImport2(file)] = url;
            addIntegrity(importMap, url, remoteName, file);
          });
        });
        return _imports;
      }, {});
      if (Object.keys(imports).length > 0) addToScope(importMap, baseUrl, imports);
    });
    return importMap;
  }
  function addIntegrity(importMap, url, remoteName, file) {
    const hash = ports.remoteInfoRepo.tryGet(remoteName).get()?.integrity?.[file];
    if (!hash) return;
    if (!importMap.integrity) importMap.integrity = {};
    importMap.integrity[url] = hash;
  }
  function getScope2(ctx, remoteName, externalName) {
    return ports.remoteInfoRepo.tryGet(remoteName).map((remote) => remote.scopeUrl).orThrow(() => {
      if (externalName) {
        config.log.error(
          4,
          `[${ctx}][${externalName}][${remoteName}] Remote name not found in cache.`
        );
      } else {
        config.log.error(4, `[${ctx}][${remoteName}] Remote name not found in cache.`);
      }
      return new NFError("Could not create ImportMap.");
    });
  }
}
function createCommitChanges(config, ports) {
  return (importMap, opts = {}) => Promise.resolve(importMap).then((map) => addToBrowser(map, opts)).then(persistRepositoryChanges);
  function addToBrowser(importMap, opts) {
    ports.browser.setImportMapFn(importMap, opts);
    config.log.debug(5, "Added import map to browser.", importMap);
    return importMap;
  }
  function persistRepositoryChanges() {
    ports.remoteInfoRepo.commit();
    ports.scopedExternalsRepo.commit();
    ports.sharedExternalsRepo.commit();
    ports.sharedChunksRepo.commit();
    return;
  }
}
function createExposeModuleLoader(config, ports) {
  const loadRemoteModule2 = (remoteName, exposedModule) => {
    try {
      if (!ports.remoteInfoRepo.contains(remoteName)) {
        throw new NFError(`Remote '${remoteName}' is not initialized.`);
      }
      const remoteModuleUrl = ports.remoteInfoRepo.tryGetModule(remoteName, exposedModule).orThrow(
        new NFError(
          `Exposed module '${exposedModule}' from remote '${remoteName}' not found in storage.`
        )
      );
      config.log.debug(6, `Loading initialized module '${remoteModuleUrl}'`);
      return ports.browser.importModule(remoteModuleUrl);
    } catch (error) {
      config.log.error(6, `Failed to load module ${join(remoteName, exposedModule)}: `, {
        error
      });
      return Promise.reject(
        new NFError(`Failed to load module ${join(remoteName, exposedModule)}`)
      );
    }
  };
  return () => Promise.resolve(loadRemoteModule2);
}
var Optional = class _Optional {
  constructor(item) {
    this.item = item;
  }
  item;
  static of(item) {
    return new _Optional(item);
  }
  static empty() {
    return _Optional.of(void 0);
  }
  isPresent() {
    return typeof this.item !== "undefined" && this.item !== null;
  }
  set(other) {
    return _Optional.of(other);
  }
  ifPresent(callback) {
    if (this.isPresent()) callback(this.item);
  }
  map(callback) {
    if (!this.isPresent()) return _Optional.empty();
    const result = callback(this.item);
    return result instanceof _Optional ? result : _Optional.of(result);
  }
  orElse(other) {
    return this.isPresent() ? this.item : other;
  }
  orThrow(error) {
    if (this.isPresent()) return this.item;
    if (typeof error === "function") throw error();
    throw typeof error === "string" ? new Error(error) : error;
  }
  get() {
    return this.item;
  }
};
var normalizeRemoteRef = (remote) => {
  if (!remote) return {};
  if (typeof remote === "string") return { name: remote };
  return remote;
};
function createGetRemoteEntry(config, ports) {
  return async (remoteEntryUrl, remote) => {
    const { name: remoteName, integrity } = normalizeRemoteRef(remote);
    if (!!remoteName && shouldSkipCachedRemote(remoteEntryUrl, remoteName)) {
      config.log.debug(7, `Found remote '${remoteName}' in storage, omitting fetch.`);
      return Optional.empty();
    }
    try {
      const remoteEntry = integrity ? await ports.remoteEntryProvider.provide(remoteEntryUrl, { integrity }) : await ports.remoteEntryProvider.provide(remoteEntryUrl);
      config.log.debug(
        7,
        `[${remoteEntry.name}] Fetched from '${remoteEntry.url}', exposing: ${JSON.stringify(remoteEntry.exposes)}`
      );
      if (!!remoteName && remoteEntry.name !== remoteName) {
        const errorMsg = `Fetched remote '${remoteEntry.name}' does not match requested '${remoteName}'.`;
        if (config.strict.strictRemoteEntry) {
          config.log.error(7, errorMsg);
          throw new NFError("Could not fetch remote entry");
        }
        config.log.warn(7, errorMsg + " Omitting expected name.");
      }
      if (ports.remoteInfoRepo.contains(remoteEntry.name)) {
        remoteEntry.override = true;
        config.log.debug(7, `Overriding existing remote '${remoteName}' with '${remoteEntryUrl}'.`);
      }
      return Optional.of(checkForSSE(remoteEntry));
    } catch (error) {
      config.log.error(
        7,
        `[${remoteName ?? "unknown"}] Could not fetch remoteEntry from ${remoteEntryUrl}.`,
        error
      );
      return Promise.reject(
        new NFError(`[${remoteName ?? remoteEntryUrl}] Could not fetch remoteEntry.`)
      );
    }
  };
  function shouldSkipCachedRemote(remoteEntryUrl, remoteName) {
    return ports.remoteInfoRepo.tryGet(remoteName).map(
      (cachedRemoteInfo) => config.profile.overrideCachedRemotes !== "always" || !config.profile.overrideCachedRemotesIfURLMatches && remoteEntryUrl === join(cachedRemoteInfo.scopeUrl, "remoteEntry.json")
    ).orElse(false);
  }
  function checkForSSE(entry) {
    if (config.sse) {
      if (entry.buildNotificationsEndpoint) {
        ports.sse.watchRemoteBuilds(
          join(getScope(entry.url), entry.buildNotificationsEndpoint)
        );
        config.log.debug(7, `Registered SSE endpoint of remote '${entry.name}' `);
      } else {
        config.log.debug(7, `Remote ${entry.name} has no defined 'buildNotificationsEndpoint'`);
      }
    }
    return entry;
  }
}
function createUpdateCache(config, ports) {
  const storeRemoteEntry = createStoreRemoteEntry(config, ports, 8);
  return (remoteEntry) => {
    try {
      const actions = {};
      storeRemoteEntry(remoteEntry, (entry, external, ctx) => {
        const { action, sharedVersion } = resolveSharedExternal(entry, external, ctx);
        actions[external.packageName] = { action };
        if (action === "skip" && external.shareScope && sharedVersion?.remotes[0]?.entries) {
          actions[external.packageName].override = resolveOverrideEntries(
            entry,
            external,
            sharedVersion
          );
        }
      });
      return Promise.resolve({ entry: remoteEntry, actions });
    } catch (error) {
      return Promise.reject(error);
    }
  };
  function resolveSharedExternal(remoteEntry, sharedInfo, {
    tag,
    remote,
    cached,
    scopeType,
    assertSameVersionCompatibility,
    commit
  }) {
    let action = scopeType === "strict" ? "share" : "skip";
    const sharedVersion = cached.versions.find((c) => c.action === "share");
    const isCompatible = !sharedVersion || ports.versionCheck.isCompatible(sharedVersion.tag, remote.requiredVersion);
    if (action === "skip" && !isCompatible && remote.strictVersion) {
      action = "scope";
      const errorMsg = `[${sharedInfo.shareScope ?? GLOBAL_SCOPE}][${remoteEntry.name}] ${sharedInfo.packageName}@${sharedInfo.version} Is not compatible with existing ${sharedInfo.packageName}@${sharedVersion.tag} requiredRange '${sharedVersion.remotes[0]?.requiredVersion}'`;
      if (config.strict.strictExternalCompatibility) {
        config.log.error(8, errorMsg);
        throw new NFError(`Could not process remote '${remoteEntry.name}'`);
      }
      config.log.warn(8, errorMsg);
    }
    if (action === "skip" && config.strict.strictEntryPointCoverage && sharedVersion && Object.keys(remote.entries).some((e) => !(e in sharedVersion.remotes[0].entries))) {
      action = "scope";
    }
    const matchingVersion = cached.versions.find((cached2) => cached2.tag === tag);
    if (matchingVersion) {
      assertSameVersionCompatibility(matchingVersion);
      matchingVersion.remotes.push(remote);
    } else {
      if (!sharedVersion) action = "share";
      remote.cached = action !== "skip";
      cached.versions.push({ tag, action, host: false, remotes: [remote] });
    }
    commit();
    return { action, sharedVersion };
  }
  function resolveOverrideEntries(remoteEntry, external, sharedVersion) {
    return ports.remoteInfoRepo.tryGet(sharedVersion.remotes[0].name).map(
      (remote) => Object.fromEntries(
        Object.entries(sharedVersion.remotes[0].entries).map(([packageName, file]) => [
          packageName,
          join(remote.scopeUrl, file)
        ])
      )
    ).orThrow(() => {
      config.log.error(
        8,
        `[${external.shareScope ?? GLOBAL_SCOPE}][${remoteEntry.name}][${external.packageName}@${external.version}][override] Remote name not found in cache.`
      );
      return new NFError(
        `Could not find override url from remote ${sharedVersion.remotes[0].name}`
      );
    });
  }
}
function createPoolDynamicExternals(config) {
  return ({ entry, actions }) => {
    const { useAutoExternalPooling } = config.feature;
    if (!useAutoExternalPooling && !(entry.shared ?? []).some((e) => e.pool?.trim())) {
      return Promise.resolve({ entry, actions });
    }
    const byScope = /* @__PURE__ */ new Map();
    for (const external of entry.shared ?? []) {
      const name = external.packageName;
      if (!external.singleton || !actions[name]) continue;
      if (external.shareScope === STRICT_SCOPE) continue;
      const tag = external.pool?.trim();
      const shareScope = external.shareScope ?? GLOBAL_SCOPE;
      const candidates = byScope.get(shareScope) ?? [];
      candidates.push({
        name,
        scope: autoScope(name, useAutoExternalPooling),
        tags: tag ? [{ remote: entry.name, tag }] : [],
        value: name
      });
      byScope.set(shareScope, candidates);
    }
    const scope = (name) => {
      actions[name].action = "scope";
      delete actions[name].override;
    };
    for (const candidates of byScope.values()) {
      for (const members of groupByMembership(candidates).values()) {
        const memberActions = members.map((name) => actions[name].action);
        if (memberActions.includes("scope")) {
          members.forEach(scope);
        }
      }
    }
    return Promise.resolve({ entry, actions });
  };
}
function createConvertToImportMap(config, ports) {
  const { log } = config;
  return async ({ entry, actions }) => {
    const importMap = { imports: {} };
    addExternals(entry, actions, importMap);
    addRemoteInfos(entry, importMap);
    log.debug(9, `[${entry.name}] Processed actions:`, actions);
    return importMap;
  };
  function addExternals(remoteEntry, actions, importMap) {
    if (!remoteEntry.shared) {
      return;
    }
    const remoteEntryScope = getScope(remoteEntry.url);
    const integrityMap = remoteEntry.integrity;
    const chunkBundles = /* @__PURE__ */ new Set(["mapping-or-exposed"]);
    remoteEntry.shared.forEach((external) => {
      if (!external.singleton) {
        Object.entries(external.entries).forEach(([packageName, fileName]) => {
          const url = join(remoteEntryScope, fileName);
          addToScopes(remoteEntryScope, packageName, url, importMap);
          addIntegrity(importMap, url, integrityMap, fileName);
        });
        if (external?.bundle) chunkBundles.add(external?.bundle);
        return;
      }
      if (!actions[external.packageName]) {
        log.warn(
          9,
          `[${remoteEntry.name}] No action defined for shared external '${external.packageName}', skipping.`
        );
        return;
      }
      if (actions[external.packageName].action === "skip") {
        const override = actions[external.packageName].override;
        if (!external.shareScope) return;
        if (override) {
          Object.entries(override).forEach(([packageName, url]) => {
            addToScopes(remoteEntryScope, packageName, url, importMap);
          });
          Object.entries(external.entries).forEach(([packageName, fileName]) => {
            if (packageName in override) return;
            if (config.strict.strictEntryPointCoverage) {
              warnUncoveredEntrypoint(remoteEntry.name, external.packageName, packageName);
              return;
            }
            const url = join(remoteEntryScope, fileName);
            addToScopes(remoteEntryScope, packageName, url, importMap);
            addIntegrity(importMap, url, integrityMap, fileName);
          });
          return;
        }
        log.error(
          9,
          `[${remoteEntry.name}][${external.packageName}] shareScope skip has no override.`
        );
        if (config.strict.strictImportMap) throw new NFError("Could not create ImportMap.");
        Object.entries(external.entries).forEach(([packageName, fileName]) => {
          const url = join(remoteEntryScope, fileName);
          addToScopes(remoteEntryScope, packageName, url, importMap);
          addIntegrity(importMap, url, integrityMap, fileName);
        });
        return;
      }
      if (external?.bundle) chunkBundles.add(external?.bundle);
      if (actions[external.packageName].action === "scope") {
        Object.entries(external.entries).forEach(([packageName, fileName]) => {
          const url = join(remoteEntryScope, fileName);
          addToScopes(remoteEntryScope, packageName, url, importMap);
          addIntegrity(importMap, url, integrityMap, fileName);
        });
        return;
      }
      if (external.shareScope) {
        Object.entries(external.entries).forEach(([packageName, fileName]) => {
          const url = join(remoteEntryScope, fileName);
          addToScopes(remoteEntryScope, packageName, url, importMap);
          addIntegrity(importMap, url, integrityMap, fileName);
        });
        return;
      }
      Object.entries(external.entries).forEach(([packageName, fileName]) => {
        const url = join(remoteEntryScope, fileName);
        importMap.imports[packageName] = url;
        addIntegrity(importMap, url, integrityMap, fileName);
      });
    });
    addChunkImports(importMap, remoteEntry, remoteEntryScope, chunkBundles);
  }
  function addToScopes(scope, packageName, url, importMap) {
    if (!importMap.scopes) importMap.scopes = {};
    if (!importMap.scopes[scope]) importMap.scopes[scope] = {};
    importMap.scopes[scope][packageName] = url;
  }
  function addRemoteInfos(remoteEntry, importMap) {
    if (!remoteEntry.exposes) return;
    const scope = getScope(remoteEntry.url);
    remoteEntry.exposes.forEach((exposed) => {
      const moduleName = join(remoteEntry.name, exposed.key);
      const moduleUrl = join(scope, exposed.outFileName);
      importMap.imports[moduleName] = moduleUrl;
      addIntegrity(importMap, moduleUrl, remoteEntry.integrity, exposed.outFileName);
    });
  }
  function addChunkImports(importMap, remoteEntry, remoteEntryScope, chunkBundles) {
    Array.from(chunkBundles).forEach((bundleName) => {
      ports.sharedChunksRepo.tryGet(remoteEntry.name, bundleName).ifPresent((files) => {
        files.forEach((file) => {
          const url = join(remoteEntryScope, file);
          addToScopes(remoteEntryScope, toChunkImport2(file), url, importMap);
          addIntegrity(importMap, url, remoteEntry.integrity, file);
        });
      });
    });
    return importMap;
  }
  function warnUncoveredEntrypoint(remoteName, externalName, packageName) {
    const msg = `[${remoteName}][${externalName}] Entrypoint '${packageName}' is not covered by the override.`;
    if (config.strict.strictImportMap) {
      log.error(9, msg);
      throw new NFError("Could not create ImportMap.");
    }
    log.warn(9, msg);
  }
  function addIntegrity(importMap, url, integrityMap, file) {
    const hash = integrityMap?.[file];
    if (!hash) return;
    if (!importMap.integrity) importMap.integrity = {};
    importMap.integrity[url] = hash;
  }
}
var createInitDrivers = ({
  config,
  adapters
}) => ({
  getRemoteEntries: createGetRemoteEntries(config, adapters),
  processRemoteEntries: createProcessRemoteEntries(config, adapters),
  determineSharedExternals: createDetermineSharedExternals(config, adapters),
  poolSharedExternals: createPoolSharedExternals(config, adapters),
  generateImportMap: createGenerateImportMap(config, adapters),
  commitChanges: createCommitChanges(config, adapters),
  exposeModuleLoader: createExposeModuleLoader(config, adapters),
  getRemoteEntry: createGetRemoteEntry(config, adapters),
  updateCache: createUpdateCache(config, adapters),
  poolDynamicExternals: createPoolDynamicExternals(config),
  convertToImportMap: createConvertToImportMap(config, adapters)
});
var INIT_FLOW_FACTORY = ({
  config,
  adapters
}) => {
  const flow = createInitDrivers({ config, adapters });
  return {
    flow,
    adapters,
    config
  };
};
var createBrowser = (config) => {
  return {
    setImportMapFn: config.setImportMapFn,
    importModule: config.loadModuleFn
  };
};
var import_valid = __toESM(require_valid());
var import_satisfies = __toESM(require_satisfies());
var import_compare = __toESM(require_compare());
var import_min_version = __toESM(require_min_version());
var import_valid2 = __toESM(require_valid2());
var createVersionCheck = () => {
  return {
    isValidSemver: function(version) {
      return (0, import_valid.default)(version) !== null;
    },
    isCompatible: function(version, range) {
      return (0, import_satisfies.default)(version, range);
    },
    compare: function(versionA, versionB) {
      return (0, import_compare.default)(versionA, versionB, true);
    },
    smallestVersion: function(versionRange) {
      if (!(0, import_valid2.default)(versionRange)) return "0.0.0";
      const minVersion = (0, import_min_version.default)(versionRange);
      return minVersion?.raw ?? "0.0.0";
    }
  };
};
var SUPPORTED_ALGORITHMS = {
  "sha256-": "SHA-256",
  "sha384-": "SHA-384",
  "sha512-": "SHA-512"
};
var parseIntegrity = (integrity) => {
  for (const prefix of Object.keys(SUPPORTED_ALGORITHMS)) {
    if (integrity.startsWith(prefix)) {
      return { algorithm: SUPPORTED_ALGORITHMS[prefix], expected: integrity };
    }
  }
  return null;
};
var toBase64 = (bytes) => {
  const view = new Uint8Array(bytes);
  let bin = "";
  for (let i = 0; i < view.length; i++) bin += String.fromCharCode(view[i]);
  return btoa(bin);
};
var verifyIntegrity = async (bytes, integrity) => {
  const parsed = parseIntegrity(integrity);
  if (!parsed) {
    throw new TypeError(
      `Unsupported integrity prefix in '${integrity}'. Expected sha256-, sha384-, or sha512-.`
    );
  }
  const subtle = typeof crypto !== "undefined" && crypto.subtle ? crypto.subtle : void 0;
  if (!subtle) {
    throw new Error("SubtleCrypto is not available in this environment.");
  }
  const digest = await subtle.digest(parsed.algorithm, bytes);
  const actual = integrity.substring(0, integrity.indexOf("-") + 1) + toBase64(digest);
  if (actual !== parsed.expected) {
    throw new Error(`Integrity mismatch: expected ${parsed.expected}, got ${actual}`);
  }
};
var createManifestProvider = () => {
  const ensureOk = (response) => {
    if (!response.ok)
      return Promise.reject(new NFError(`${response.status} - ${response.statusText}`));
    return response;
  };
  const formatError = (manifestUrl) => (err) => {
    const msg = err instanceof Error ? err.message : String(err);
    throw new NFError(`Fetch of '${manifestUrl}' returned ${msg}`);
  };
  return {
    provide: async function(remotesOrManifestUrl, opts = {}) {
      if (typeof remotesOrManifestUrl !== "string") return Promise.resolve(remotesOrManifestUrl);
      const parse = async (response) => {
        if (!opts.integrity) return response.json();
        const bytes = await response.arrayBuffer();
        await verifyIntegrity(bytes, opts.integrity);
        return JSON.parse(new TextDecoder().decode(bytes));
      };
      return fetch(remotesOrManifestUrl).then(ensureOk).then(parse).catch(formatError(remotesOrManifestUrl));
    }
  };
};
function inferPackageFromSecondary(secondary) {
  const parts = secondary.split("/");
  if (secondary.startsWith("@") && parts.length >= 2) {
    return parts[0] + "/" + parts[1];
  }
  return parts[0];
}
function isDense(entry) {
  return "entries" in entry;
}
function isFlatChunk(entry) {
  return entry.packageName.startsWith(CHUNK_PREFIX2);
}
function densifyExternals(shared) {
  const result = [];
  const groupIndex = /* @__PURE__ */ new Map();
  for (const entry of shared) {
    if (isDense(entry)) {
      result.push(entry);
      continue;
    }
    if (isFlatChunk(entry)) {
      const _a = entry, { outFileName } = _a, rest = __objRest(_a, ["outFileName"]);
      result.push(__spreadProps(__spreadValues({}, rest), { entries: { [entry.packageName]: outFileName } }));
      continue;
    }
    const parent = inferPackageFromSecondary(entry.packageName);
    const sig = JSON.stringify({
      singleton: entry.singleton,
      strictVersion: entry.strictVersion,
      requiredVersion: entry.requiredVersion,
      version: entry.version,
      shareScope: entry.shareScope
    });
    const key = parent + " " + sig;
    const existing = groupIndex.get(key);
    if (existing === void 0) {
      const dense = {
        singleton: entry.singleton,
        strictVersion: entry.strictVersion,
        requiredVersion: entry.requiredVersion,
        packageName: parent,
        entries: { [entry.packageName]: entry.outFileName }
      };
      if (entry.version !== void 0) dense.version = entry.version;
      if (entry.shareScope !== void 0) dense.shareScope = entry.shareScope;
      if (entry.bundle !== void 0) dense.bundle = entry.bundle;
      if (entry.pool !== void 0) dense.pool = entry.pool;
      if (entry.dev !== void 0) dense.dev = entry.dev;
      groupIndex.set(key, result.length);
      result.push(dense);
    } else {
      result[existing].entries[entry.packageName] = entry.outFileName;
    }
  }
  return result;
}
function toDenseSharedInfoFormat(shared) {
  return shared.map((external) => {
    if ("entries" in external) return external;
    const _a = external, { outFileName } = _a, baseSharedInfoProps = __objRest(_a, ["outFileName"]);
    return __spreadProps(__spreadValues({}, baseSharedInfoProps), {
      entries: { [external.packageName]: outFileName }
    });
  });
}
var createRemoteEntryProvider = (config) => {
  const ensureOk = (response) => {
    if (!response.ok)
      return Promise.reject(new Error(`${response.status} - ${response.statusText}`));
    return response;
  };
  const fillEmptyFields = (remoteEntryUrl) => (remoteEntry) => {
    if (!remoteEntry.exposes) remoteEntry.exposes = [];
    if (!remoteEntry.shared) remoteEntry.shared = [];
    if (!remoteEntry.url) remoteEntry.url = remoteEntryUrl;
    return remoteEntry;
  };
  const normalizeRemoteEntry = (raw) => {
    const shared = config.feature.convertFlatSharedInfo ? densifyExternals(raw.shared ?? []) : toDenseSharedInfoFormat(raw.shared ?? []);
    return __spreadProps(__spreadValues({}, raw), { shared });
  };
  const formatError = (remoteEntryUrl) => (err) => {
    const msg = err instanceof Error ? err.message : String(err);
    throw new NFError(`Fetch of '${remoteEntryUrl}' returned ${msg}`);
  };
  return {
    provide: async function(remoteEntryUrl, opts = {}) {
      const parse = async (response) => {
        if (!opts.integrity) return response.json();
        const bytes = await response.arrayBuffer();
        await verifyIntegrity(bytes, opts.integrity);
        return JSON.parse(new TextDecoder().decode(bytes));
      };
      return fetch(remoteEntryUrl).then(ensureOk).then(parse).then(normalizeRemoteEntry).then(fillEmptyFields(remoteEntryUrl)).catch(formatError(remoteEntryUrl));
    }
  };
};
var createRemoteInfoRepository = (config) => {
  const STORAGE = config.storage("remotes", {});
  if (config.clearStorage) STORAGE.clear();
  const _cache = STORAGE.get() ?? {};
  return {
    contains: function(remoteName) {
      return !!_cache[remoteName];
    },
    remove: function(remoteName) {
      delete _cache[remoteName];
      return this;
    },
    addOrUpdate: function(remoteName, remote) {
      _cache[remoteName] = remote;
      return this;
    },
    tryGet: function(remoteName) {
      return Optional.of(_cache[remoteName]);
    },
    tryGetModule: function(remoteName, exposedModule) {
      return Optional.of(_cache[remoteName]?.exposes.find((m) => m.moduleName === exposedModule)).map(
        (m) => join(_cache[remoteName].scopeUrl, m.file)
      );
    },
    getAll: function() {
      return _cache;
    },
    commit: function() {
      STORAGE.set(_cache);
      return this;
    }
  };
};
var createScopedExternalsRepository = (config) => {
  const STORAGE = config.storage("scoped-externals", {});
  if (config.clearStorage) STORAGE.clear();
  const _cache = STORAGE.get() ?? {};
  return {
    addExternal: function(remoteName, external, version) {
      if (!_cache[remoteName]) _cache[remoteName] = {};
      _cache[remoteName][external] = version;
      return this;
    },
    remove: function(remoteName) {
      delete _cache[remoteName];
      return this;
    },
    getAll: function() {
      return _cache;
    },
    tryGet: function(remoteName) {
      return Optional.of(_cache[remoteName]);
    },
    commit: function() {
      STORAGE.set(_cache);
      return this;
    }
  };
};
var createSharedExternalsRepository = (config) => {
  const STORAGE = config.storage(
    "shared-externals",
    { [GLOBAL_SCOPE]: {} }
  );
  if (config.clearStorage) STORAGE.clear();
  const _cache = STORAGE.get();
  let _sawPoolTag = false;
  return {
    markPoolTagPresent: function() {
      _sawPoolTag = true;
    },
    hasPoolTag: function() {
      return _sawPoolTag;
    },
    getFromScope: function(shareScope) {
      return __spreadValues({}, _cache[shareScope ?? GLOBAL_SCOPE]);
    },
    addOrUpdate: function(externalName, external, shareScope) {
      if (!_cache[shareScope ?? GLOBAL_SCOPE]) _cache[shareScope ?? GLOBAL_SCOPE] = {};
      _cache[shareScope ?? GLOBAL_SCOPE][externalName] = external;
      return this;
    },
    getScopes: function(o = { includeGlobal: true }) {
      if (o.includeGlobal) return Object.keys(_cache);
      return Object.keys(_cache).filter((s) => s !== GLOBAL_SCOPE);
    },
    removeFromAllScopes: function(remoteName) {
      Object.values(_cache).forEach((scope) => {
        const removeExternals = [];
        Object.entries(scope).forEach(([name, external]) => {
          const removeVersionIdx = [];
          external.versions.forEach((version, i) => {
            const versionRemoteIDX = version.remotes.findIndex((r) => r.name === remoteName);
            if (~versionRemoteIDX) {
              version.remotes.splice(versionRemoteIDX, 1);
            }
            if (version.remotes.length === 0) removeVersionIdx.push(i);
          });
          if (removeVersionIdx.length > 0) {
            for (let i = removeVersionIdx.length - 1; i >= 0; i--) {
              external.versions.splice(removeVersionIdx[i], 1);
            }
            external.dirty = true;
            if (external.versions.length === 0) removeExternals.push(name);
          }
        });
        removeExternals.forEach((name) => delete scope[name]);
      });
    },
    scopeType: function(shareScope) {
      switch (shareScope) {
        case GLOBAL_SCOPE:
        case null:
        case void 0:
          return "global";
        case STRICT_SCOPE:
          return "strict";
        default:
          return "shareScope";
      }
    },
    tryGet: function(external, shareScope) {
      return Optional.of(_cache[shareScope ?? GLOBAL_SCOPE]?.[external]);
    },
    commit: function() {
      STORAGE.set(_cache);
      return this;
    }
  };
};
var createSSEHandler = (config) => {
  const subscribers = [];
  return {
    watchRemoteBuilds: function(endpoint) {
      const eventSource = new EventSource(endpoint);
      eventSource.onmessage = function(event) {
        const data = JSON.parse(event.data);
        if (data.type === BuildNotificationType2.COMPLETED) {
          subscribers.forEach((sub) => sub.close());
          config.log.debug(0, "[SSE] Rebuild completed, reloading...");
          config.reloadBrowserFn();
        }
      };
      eventSource.onerror = function(event) {
        config.log.error(0, "[SSE] Connection error:", event);
      };
      subscribers.push(eventSource);
    },
    closeAll: function() {
      subscribers.forEach((sub) => sub.close());
      subscribers.length = 0;
    }
  };
};
var createChunkRepository = (config) => {
  const STORAGE = config.storage("shared-chunks", {});
  if (config.clearStorage) STORAGE.clear();
  const _cache = STORAGE.get() ?? {};
  return {
    addOrReplace: function(remoteName, bundleName, chunks) {
      if (!_cache[remoteName]) _cache[remoteName] = {};
      _cache[remoteName][bundleName] = chunks;
      return this;
    },
    tryGet: function(remoteName, bundleName) {
      return Optional.of(_cache[remoteName]?.[bundleName]);
    },
    commit: function() {
      STORAGE.set(_cache);
      return this;
    }
  };
};
var createDriving = (config) => {
  const adapters = {
    versionCheck: createVersionCheck(),
    manifestProvider: createManifestProvider(),
    remoteEntryProvider: createRemoteEntryProvider(config),
    remoteInfoRepo: createRemoteInfoRepository(config),
    scopedExternalsRepo: createScopedExternalsRepository(config),
    sharedExternalsRepo: createSharedExternalsRepository(config),
    sharedChunksRepo: createChunkRepository(config),
    browser: createBrowser(config),
    sse: createSSEHandler(config)
  };
  return { adapters, config };
};
var IMPORT_MAP_KEYS = /* @__PURE__ */ new Set(["imports", "scopes", "integrity"]);
var validateImportMapJSON = (input) => {
  let parsed;
  try {
    parsed = JSON.parse(input);
  } catch {
    throw new TypeError("[nf-orchestrator] trusted-types: import map is not valid JSON");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new TypeError("[nf-orchestrator] trusted-types: import map must be a plain object");
  }
  for (const key of Object.keys(parsed)) {
    if (!IMPORT_MAP_KEYS.has(key)) {
      throw new TypeError(`[nf-orchestrator] trusted-types: unexpected key "${key}" in import map`);
    }
  }
  return input;
};
var validateScriptURL = (input) => {
  const base = typeof location !== "undefined" ? location.href : "http://localhost/";
  let url;
  try {
    url = new URL(input, base);
  } catch {
    throw new TypeError(`[nf-orchestrator] trusted-types: invalid script URL "${input}"`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new TypeError(
      `[nf-orchestrator] trusted-types: disallowed protocol "${url.protocol}" for script URL`
    );
  }
  return input;
};
var passThroughPolicy = {
  createScript: (input) => input,
  createScriptURL: (input) => input
};
var cachedPolicy = null;
var getTrustedTypesPolicy = (name = "nfo") => {
  if (name === false) return passThroughPolicy;
  if (cachedPolicy) return cachedPolicy;
  const factory = globalThis.trustedTypes;
  if (!factory) {
    cachedPolicy = passThroughPolicy;
    return cachedPolicy;
  }
  const native = factory.createPolicy(name, {
    createScript: validateImportMapJSON,
    createScriptURL: validateScriptURL
  });
  cachedPolicy = {
    createScript: (input) => native.createScript(input),
    createScriptURL: (input) => String(native.createScriptURL(input))
  };
  return cachedPolicy;
};
var replaceInDOM = (mapType, trustedTypesPolicyName = "nfo") => (importMap, opts = {}) => {
  if (opts?.override) {
    document.head.querySelectorAll(`script[type="${mapType}"]`).forEach((importMap2) => importMap2.remove());
  }
  const policy = getTrustedTypesPolicy(trustedTypesPolicyName);
  document.head.appendChild(
    Object.assign(document.createElement("script"), {
      type: mapType,
      text: policy.createScript(JSON.stringify(importMap))
    })
  );
  return Promise.resolve(importMap);
};
var useDefaultImportMap = (trustedTypesPolicyName = "nfo") => ({
  loadModuleFn: (url) => {
    const trusted = getTrustedTypesPolicy(trustedTypesPolicyName).createScriptURL(url);
    return import(
      /* @vite-ignore */
      trusted
    );
  },
  setImportMapFn: replaceInDOM("importmap", trustedTypesPolicyName),
  reloadBrowserFn: () => {
    window.location.reload();
  }
});
var createImportMapConfig = (o) => {
  const fallback = useDefaultImportMap(o.trustedTypesPolicyName);
  return {
    setImportMapFn: o.setImportMapFn ?? fallback.setImportMapFn,
    loadModuleFn: o.loadModuleFn ?? fallback.loadModuleFn,
    reloadBrowserFn: o.reloadBrowserFn ?? fallback.reloadBrowserFn
  };
};
var createHostConfig = (override) => {
  const extras = override?.manifestIntegrity ? { manifestIntegrity: override.manifestIntegrity } : {};
  if (!override?.hostRemoteEntry) {
    return __spreadValues({ hostRemoteEntry: false }, extras);
  }
  if (typeof override.hostRemoteEntry === "string") {
    return __spreadValues({
      hostRemoteEntry: {
        name: "__NF-HOST__",
        url: override.hostRemoteEntry
      }
    }, extras);
  }
  return __spreadValues({
    hostRemoteEntry: __spreadValues({
      name: "__NF-HOST__"
    }, override.hostRemoteEntry)
  }, extras);
};
var noopLogger = {
  debug: () => {
  },
  error: () => {
  },
  warn: () => {
  }
};
var LogLevel = {
  debug: 0,
  warn: 1,
  error: 2
};
var createLogHandler = (logger, logLevel) => {
  const logTypes = Object.keys(LogLevel).filter((key) => isNaN(Number(key)));
  return logTypes.reduce(
    (acc, logMessageType) => {
      return __spreadProps(__spreadValues({}, acc), {
        [logMessageType]: (step, message, details) => {
          if (LogLevel[logMessageType] >= LogLevel[logLevel]) {
            logger[logMessageType](step, message, details);
          }
        }
      });
    },
    { level: logLevel }
  );
};
var createLogConfig = ({ logger, logLevel, sse }) => ({
  log: createLogHandler(logger ?? noopLogger, logLevel ?? "error"),
  sse: !!sse
});
var cloneEntry = (name, raw) => {
  try {
    if (typeof structuredClone === "function") {
      return structuredClone(raw);
    }
  } catch {
  }
  try {
    return JSON.parse(JSON.stringify(raw));
  } catch {
  }
  throw new NFError(`Could not clone entry '${String(name)}'`);
};
var globalThisStorageEntry = (namespace) => (key, initialValue) => {
  if (!globalThis[namespace]) {
    globalThis[namespace] = {};
  }
  const storage = globalThis[namespace];
  if (!storage[key]) storage[key] = initialValue;
  const entry = {
    get() {
      return cloneEntry(key, storage[key]);
    },
    set(value) {
      storage[key] = cloneEntry(key, value);
      return entry;
    },
    clear() {
      storage[key] = cloneEntry(key, initialValue);
      return this;
    }
  };
  return entry;
};
var createStorageConfig = (override) => ({
  storage: override.storage ? override.storage(override.storageNamespace ?? "__NATIVE_FEDERATION__") : globalThisStorageEntry(override.storageNamespace ?? "__NATIVE_FEDERATION__"),
  clearStorage: override.clearStorage ?? false
});
var defaultProfile = {
  latestSharedExternal: false,
  skipInvalidExternalVersions: false,
  overrideCachedRemotes: "init-only",
  overrideCachedRemotesIfURLMatches: false
};
var createModeConfig = (override) => {
  const strictnessConfig = typeof override.strict === "boolean" ? {
    strictRemoteEntry: override.strict,
    strictExternalCompatibility: override.strict,
    strictExternalSameVersionCompatibility: override.strict,
    strictExternalVersion: override.strict,
    strictImportMap: override.strict,
    strictEntryPointCoverage: override.strict
  } : {
    strictRemoteEntry: override.strict?.strictRemoteEntry ?? false,
    strictExternalCompatibility: override.strict?.strictExternalCompatibility ?? false,
    strictExternalSameVersionCompatibility: override.strict?.strictExternalSameVersionCompatibility ?? false,
    strictExternalVersion: override.strict?.strictExternalVersion ?? false,
    strictImportMap: override.strict?.strictImportMap ?? false,
    strictEntryPointCoverage: override.strict?.strictEntryPointCoverage ?? false
  };
  return {
    strict: strictnessConfig,
    profile: __spreadValues(__spreadValues({}, defaultProfile), override.profile ?? {}),
    feature: {
      convertFlatSharedInfo: override.feature?.convertFlatSharedInfo ?? false,
      useAutoExternalPooling: override.feature?.useAutoExternalPooling ?? false
    }
  };
};
var createConfigHandlers = (overrides) => __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, createImportMapConfig(overrides)), createHostConfig(overrides)), createLogConfig(overrides)), createStorageConfig(overrides)), createModeConfig(overrides));
var createStateDump = (config, adapters) => (msg) => config.log.debug(0, msg, {
  remotes: __spreadValues({}, adapters.remoteInfoRepo.getAll()),
  "shared-externals": adapters.sharedExternalsRepo.getScopes({ includeGlobal: true }).reduce(
    (acc, scope) => __spreadProps(__spreadValues({}, acc), { [scope]: adapters.sharedExternalsRepo.getFromScope(scope) }),
    {}
  ),
  "scoped-externals": adapters.scopedExternalsRepo.getAll()
});
var createFederationResult = ({
  config,
  adapters,
  loadRemoteModule: loadRemoteModule2,
  initRemoteEntryFlow,
  afterInitRemoteEntry
}) => {
  const stateDump = createStateDump(config, adapters);
  const initRemoteEntry = async (remoteEntryUrl, remote) => {
    const remoteName = typeof remote === "string" ? remote : remote?.name;
    return initRemoteEntryFlow(remoteEntryUrl, remote).catch((e) => {
      stateDump(`[dynamic-init][${remoteName ?? remoteEntryUrl}] STATE DUMP`);
      if (config.strict.strictRemoteEntry) return Promise.reject(e);
      else console.warn("Failed to initialize remote entry, continuing anyway.");
      return Promise.resolve();
    }).then(() => afterInitRemoteEntry?.()).then(() => result);
  };
  const result = {
    config,
    adapters,
    loadRemoteModule: loadRemoteModule2,
    load: loadRemoteModule2,
    as: () => ({
      loadRemoteModule: loadRemoteModule2,
      load: loadRemoteModule2
    }),
    initRemoteEntry
  };
  return result;
};
var initFederation = (remotesOrManifestUrl, options = {}) => {
  const { adapters, config } = createDriving(createConfigHandlers(options));
  const factory = INIT_FLOW_FACTORY({ adapters, config });
  const initFlow = createInitFlow(factory);
  const initRemoteEntryFlow = createInitRemoteEntryFlow(factory);
  return initFlow(remotesOrManifestUrl).then(
    ({ loadRemoteModule: loadRemoteModule2 }) => createFederationResult({ config, adapters, loadRemoteModule: loadRemoteModule2, initRemoteEntryFlow })
  ).catch((e) => {
    createStateDump(config, adapters)(`[init] STATE DUMP`);
    return Promise.reject(e);
  });
};

// node_modules/@softarc/native-federation-orchestrator/fesm2022/options.mjs
var consoleLogger = {
  /* eslint no-console: "off", curly: "error" */
  debug: (step, msg, err) => !!err ? console.log(`[DEBUG][${step}]: ${msg}`, err) : console.log(`[DEBUG][${step}]: ${msg}`),
  error: (step, msg, err) => !!err ? console.error(`[NF][${step}]: ${msg}`, err) : console.error(`[NF][${step}]: ${msg}`),
  warn: (step, msg, err) => !!err ? console.warn(`[NF][${step}]: ${msg}`, err) : console.warn(`[NF][${step}]: ${msg}`)
};
var IMPORT_MAP_KEYS2 = /* @__PURE__ */ new Set(["imports", "scopes", "integrity"]);
var validateImportMapJSON2 = (input) => {
  let parsed;
  try {
    parsed = JSON.parse(input);
  } catch {
    throw new TypeError("[nf-orchestrator] trusted-types: import map is not valid JSON");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new TypeError("[nf-orchestrator] trusted-types: import map must be a plain object");
  }
  for (const key of Object.keys(parsed)) {
    if (!IMPORT_MAP_KEYS2.has(key)) {
      throw new TypeError(`[nf-orchestrator] trusted-types: unexpected key "${key}" in import map`);
    }
  }
  return input;
};
var validateScriptURL2 = (input) => {
  const base = typeof location !== "undefined" ? location.href : "http://localhost/";
  let url;
  try {
    url = new URL(input, base);
  } catch {
    throw new TypeError(`[nf-orchestrator] trusted-types: invalid script URL "${input}"`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new TypeError(
      `[nf-orchestrator] trusted-types: disallowed protocol "${url.protocol}" for script URL`
    );
  }
  return input;
};
var passThroughPolicy2 = {
  createScript: (input) => input,
  createScriptURL: (input) => input
};
var cachedPolicy2 = null;
var getTrustedTypesPolicy2 = (name = "nfo") => {
  if (name === false) return passThroughPolicy2;
  if (cachedPolicy2) return cachedPolicy2;
  const factory = globalThis.trustedTypes;
  if (!factory) {
    cachedPolicy2 = passThroughPolicy2;
    return cachedPolicy2;
  }
  const native = factory.createPolicy(name, {
    createScript: validateImportMapJSON2,
    createScriptURL: validateScriptURL2
  });
  cachedPolicy2 = {
    createScript: (input) => native.createScript(input),
    createScriptURL: (input) => String(native.createScriptURL(input))
  };
  return cachedPolicy2;
};
var replaceInDOM2 = (mapType, trustedTypesPolicyName = "nfo") => (importMap, opts = {}) => {
  if (opts?.override) {
    document.head.querySelectorAll(`script[type="${mapType}"]`).forEach((importMap2) => importMap2.remove());
  }
  const policy = getTrustedTypesPolicy2(trustedTypesPolicyName);
  document.head.appendChild(
    Object.assign(document.createElement("script"), {
      type: mapType,
      text: policy.createScript(JSON.stringify(importMap))
    })
  );
  return Promise.resolve(importMap);
};
var useShimImportMap = (cfg = { shimMode: false }, trustedTypesPolicyName = "nfo") => ({
  loadModuleFn: (url) => {
    const trusted = getTrustedTypesPolicy2(trustedTypesPolicyName).createScriptURL(url);
    return importShim(trusted);
  },
  setImportMapFn: replaceInDOM2(
    cfg.shimMode ? "importmap-shim" : "importmap",
    trustedTypesPolicyName
  ),
  reloadBrowserFn: () => {
    window.location.reload();
  }
});
var useDefaultImportMap2 = (trustedTypesPolicyName = "nfo") => ({
  loadModuleFn: (url) => {
    const trusted = getTrustedTypesPolicy2(trustedTypesPolicyName).createScriptURL(url);
    return import(
      /* @vite-ignore */
      trusted
    );
  },
  setImportMapFn: replaceInDOM2("importmap", trustedTypesPolicyName),
  reloadBrowserFn: () => {
    window.location.reload();
  }
});

// node_modules/@angular-architects/native-federation/src/index.js
var resolveFirstInit;
var rejectFirstInit;
var firstInitCaptured = false;
var federationPromise = new Promise((resolve, reject) => {
  resolveFirstInit = resolve;
  rejectFirstInit = reject;
});
function initFederation2(remotesOrManifestUrl, options = {}) {
  const _a = options, { cacheTag, shimMode } = _a, nfOpts = __objRest(_a, ["cacheTag", "shimMode"]);
  const importMapProvider = shimMode === false ? useDefaultImportMap2() : useShimImportMap({ shimMode: true });
  const p = initFederation(remotesOrManifestUrl ?? {}, __spreadValues(__spreadProps(__spreadValues({}, importMapProvider), {
    logger: consoleLogger,
    hostRemoteEntry: { url: "./remoteEntry.json", cacheTag }
  }), nfOpts));
  if (!firstInitCaptured) {
    firstInitCaptured = true;
    p.then(resolveFirstInit, rejectFirstInit);
  }
  federationPromise = p;
  return p;
}
function normalizeOptions(optionsOrRemoteName, exposedModule) {
  if (typeof optionsOrRemoteName === "string" && exposedModule) {
    return { remoteName: optionsOrRemoteName, exposedModule };
  }
  if (typeof optionsOrRemoteName === "object" && !exposedModule) {
    return optionsOrRemoteName;
  }
  throw new Error("unexpected arguments: please pass options or a remoteName/exposedModule-pair");
}
function logClientError(error) {
  if (typeof window !== "undefined") {
    console.error(error);
  }
}
async function resolveRemoteNameFromEntry(remoteEntry) {
  const res = await fetch(remoteEntry);
  if (!res.ok) {
    throw new Error(`Failed to fetch remoteEntry at ${remoteEntry}: ${res.status} ${res.statusText}`);
  }
  const info = await res.json();
  if (!info.name) {
    throw new Error(`remoteEntry at ${remoteEntry} does not declare a 'name'`);
  }
  return info.name;
}
async function loadRemoteModule(optionsOrRemoteName, exposedModule) {
  const options = normalizeOptions(optionsOrRemoteName, exposedModule);
  const { fallback } = options;
  try {
    let federation = await federationPromise;
    if (!options.remoteName && options.remoteEntry) {
      options.remoteName = await resolveRemoteNameFromEntry(options.remoteEntry);
    }
    if (options.remoteEntry) {
      federation = await federation.initRemoteEntry(options.remoteEntry, options.remoteName);
    }
    if (!options.remoteName) {
      const err = "unexpected arguments: Please pass remoteName or remoteEntry";
      if (!fallback)
        throw new Error(err);
      logClientError(err);
      return fallback;
    }
    return await federation.loadRemoteModule(options.remoteName, options.exposedModule);
  } catch (err) {
    if (fallback) {
      logClientError("error loading remote module: " + (err instanceof Error ? err.message : String(err)));
      return fallback;
    }
    throw err;
  }
}
export {
  BuildNotificationType,
  CHUNK_PREFIX,
  initFederation2 as initFederation,
  loadRemoteModule,
  toChunkImport
};
//# sourceMappingURL=@angular-architects_native-federation.js.map
