"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleSlashCommand = handleSlashCommand;
exports.getReviewMethod = getReviewMethod;
exports.getTicketCount = getTicketCount;
var greetMessage = "Hello! How can I assist you?";
var infoMessage = "Sure! Here’s a list of things I can do...";
var helpMessage = "I can help you with that!";
function handleSlashCommand(command) {
    if (command === "greet") {
        return greetMessage;
    }
    if (command === "info") {
        return infoMessage;
    }
    if (command === "help") {
        return helpMessage;
    }
    var err = command;
    return err;
}
function getReviewMethod(metadata) {
    var needsReview = metadata.sentiment.flagged ||
        !metadata.channel.verified ||
        metadata.channel.type === "phone";
    return needsReview ? "manual_review" : "auto_process";
}
function getTicketCount(user) {
    if (user.role === "agent" || user.role === "admin") {
        return user.assignedTickets;
    }
    return user.submittedTickets;
}
