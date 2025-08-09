"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openTicket = openTicket;
exports.parseCustomerMessage = parseCustomerMessage;
exports.respondToSentiment = respondToSentiment;
exports.processAttachment = processAttachment;
exports.activateModel = activateModel;
exports.countComplaints = countComplaints;
exports.reportOrders = reportOrders;
function openTicket(customer) {
    //   if (customer.plan === "regular" && customer.aboveLimit) {
    if ("aboveLimit" in customer) {
        return -1;
    }
    return customer.tickets + 1;
}
function parseCustomerMessage(input) {
    if (typeof input === "string") {
        return {
            content: input,
            source: "email",
        };
    }
    if (Array.isArray(input)) {
        return {
            content: input.join("\n"),
            source: "chat",
        };
    }
    return {
        content: "",
        source: "unknown",
    };
}
function respondToSentiment(sentiment) {
    if (sentiment === "happy" || sentiment === "satisfied") {
        return handlePositiveSentiment(sentiment);
    }
    if (sentiment === "angry" || sentiment === "dissatisfied") {
        return handleNegativeSentiment(sentiment);
    }
    return { message: "We don't understand", notify: false };
}
function handlePositiveSentiment(sentiment) {
    if (sentiment === "happy") {
        return {
            message: "Hooray!",
            notify: false,
        };
    }
    return { message: "We are glad.", notify: false };
}
function handleNegativeSentiment(sentiment) {
    if (sentiment === "dissatisfied") {
        return {
            message: "We are sorry.",
            notify: false,
        };
    }
    return { message: "We apologize, A manager will contact you.", notify: true };
}
function processAttachment(attachment) {
    if ("width" in attachment) {
        return "Attached image, size: ".concat(attachment.fileSize, ", dimensions:").concat(attachment.width, "X").concat(attachment.height);
    }
    else if ("numPages" in attachment) {
        return "Attached document, size : ".concat(attachment.fileSize, ", pages: ").concat(attachment.numPages);
    }
    else {
        return "Attached file, size:".concat(attachment.fileSize);
    }
}
function isModelSkippity(model) {
    return "search" in model;
}
function isModelJean(model) {
    return "think" in model;
}
function activateModel(model) {
    if (isModelSkippity(model)) {
        return "Activated model Skippity version ".concat(model.version, " with searching ").concat(model.search ? "enabled" : "disabled");
    }
    if (isModelJean(model)) {
        return "Activatedd model jean version ".concat(model.version, " think is ").concat(model.think ? "enabled" : "disabled");
    }
}
function countComplaints(chats) {
    var counts = { questions: 0, complaints: 0, upgrades: 0, refunds: 0 };
    for (var _i = 0, chats_1 = chats; _i < chats_1.length; _i++) {
        var chat = chats_1[_i];
        counts = incrementCount(chat, counts);
    }
    return counts;
}
function incrementCount(chat, counts) {
    switch (chat.topic) {
        case "question":
            counts.questions++;
            return counts;
        case "complaint":
            counts.complaints++;
            return counts;
        case "refund":
            counts.refunds++;
            return counts;
        case "upgrade":
            counts.upgrades++;
            return counts;
    }
}
function sumOrders(orders) {
    return orders.reduce(function (acc, cur) { return acc + cur.amount; }, 0);
}
// Non null assertion by adding the '!' symbol to show ts that the property exists.
function reportOrders(orders) {
    var sumOfOrders = sumOrders(orders);
    return "Total amount for orders : ".concat(sumOfOrders);
}
