"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTicket = createTicket;
exports.formatTicket = formatTicket;
function createTicket(prevTicket, comment) {
  return [prevTicket + 1, comment, comment.toLowerCase().includes("critical")];
}
function formatTicket(ticket) {
  var id = ticket[0],
    comment = ticket[1],
    label = ticket[2];
  return "#"
    .concat(id ? id : "", " ")
    .concat(comment, " [")
    .concat(label, "]");
}
console.log(formatTicket([2, "Cats are everywhere!", "WONTFIX"]));
