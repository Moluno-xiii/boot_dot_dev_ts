"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isCritical = isCritical;
exports.convertSeverityToLabel = convertSeverityToLabel;
var RequestSeverity;
(function (RequestSeverity) {
  RequestSeverity["Low"] = "LOW";
  RequestSeverity["Medium"] = "MEDIUM";
  RequestSeverity["High"] = "HIGH";
  RequestSeverity["Critical"] = "CRITICAL";
})(RequestSeverity || (RequestSeverity = {}));
function isCritical(request) {
  // ?
  return request.severity === "CRITICAL";
}
function convertSeverityToLabel(severity) {
  var _a;
  // ?
  return (_a = RequestSeverity[severity]) !== null && _a !== void 0
    ? _a
    : "Unknown severity";
}

console.log(
  convertSeverityToLabel({
    id: "t-500",
    severity: 2,
  })
);
