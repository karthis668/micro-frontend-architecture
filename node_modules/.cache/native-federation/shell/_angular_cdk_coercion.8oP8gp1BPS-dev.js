import { _isNumberValue, coerceElement, coerceNumberProperty } from "@nf-internal/chunk-KEMGX7ES";
import { coerceArray } from "@nf-internal/chunk-G7PURZ4K";
import "@nf-internal/chunk-VUJOFXKG";
// node_modules/@angular/cdk/fesm2022/_css-pixel-value-chunk.mjs
function coerceCssPixelValue(value) {
    if (value == null) {
        return "";
    }
    return typeof value === "string" ? value : `${value}px`;
}
// node_modules/@angular/cdk/fesm2022/coercion.mjs
import "@angular/core";
function coerceBooleanProperty(value) {
    return value != null && `${value}` !== "false";
}
function coerceStringArray(value, separator = /\s+/) {
    const result = [];
    if (value != null) {
        const sourceValues = Array.isArray(value) ? value : `${value}`.split(separator);
        for (const sourceValue of sourceValues) {
            const trimmedString = `${sourceValue}`.trim();
            if (trimmedString) {
                result.push(trimmedString);
            }
        }
    }
    return result;
}
export { _isNumberValue, coerceArray, coerceBooleanProperty, coerceCssPixelValue, coerceElement, coerceNumberProperty, coerceStringArray };
//# sourceMappingURL=_angular_cdk_coercion.8oP8gp1BPS-dev.js.map
