"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHighPriorityEvents = getHighPriorityEvents;
exports.getEmailDescription = getEmailDescription;
exports.getTextMessageDescription = getTextMessageDescription;
function getHighPriorityEvents(events) {
  return events.filter(function (event) {
    return event.severity === "high" || event.severity === "critical";
  });
}
function getEmailDescription(email) {
  return "[EMAIL] ".concat(email.subject, ": ").concat(email.body);
}
function getTextMessageDescription(text) {
  return "[TEXT] ".concat(text.text) + " - Sent via ".concat(text.carrier);
}

console.log(
  getHighPriorityEvents([
    {
      type: "error",
      timestamp: 1291954900,
      payload: "Minor timeout",
      affectedService: "chat",
      severity: "low",
      code: 408,
    },
    {
      type: "error",
      timestamp: 1058510394,
      payload: "Auth failure",
      affectedService: "auth",
      severity: "high",
      code: 401,
    },
    {
      type: "outage",
      timestamp: 1291954900,
      payload: {},
      affectedService: "billing",
      severity: "critical",
      durationSeconds: 600,
    },
  ])
);
