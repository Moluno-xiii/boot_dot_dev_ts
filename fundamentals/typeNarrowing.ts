type RegularCustomer = {
  plan: "regular";
  tickets: number;
  aboveLimit: boolean;
};

type PremiumCustomer = {
  plan: "premium";
  tickets: number;
};

type CustomerMessage = {
  content: string;
  source: "chat" | "email" | "unknown";
};

type Customer = RegularCustomer | PremiumCustomer;

type PositiveSentiment = "happy" | "satisfied";
type NegativeSentiment = "dissatisfied" | "angry";

type Sentiment = PositiveSentiment | NegativeSentiment;
type Response = { message: string; notify: Boolean };

type ImageAttachment = {
  fileSize: number;
  width: number;
  height: number;
};

type DocumentAttachment = {
  fileSize: number;
  numPages: number;
};

type FileAttachment = {
  fileSize: number;
};

type Attachment = ImageAttachment | DocumentAttachment | FileAttachment;

export function openTicket(customer: Customer): number {
  //   if (customer.plan === "regular" && customer.aboveLimit) {
  if ("aboveLimit" in customer) {
    return -1;
  }
  return customer.tickets + 1;
}

export function parseCustomerMessage(input: unknown): CustomerMessage {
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

export function respondToSentiment(sentiment: Sentiment): Response {
  if (sentiment === "happy" || sentiment === "satisfied") {
    return handlePositiveSentiment(sentiment);
  }
  if (sentiment === "angry" || sentiment === "dissatisfied") {
    return handleNegativeSentiment(sentiment);
  }

  return { message: "We don't understand", notify: false };
}

function handlePositiveSentiment(sentiment: PositiveSentiment): Response {
  if (sentiment === "happy") {
    return {
      message: "Hooray!",
      notify: false,
    };
  }

  return { message: "We are glad.", notify: false };
}

function handleNegativeSentiment(sentiment: NegativeSentiment): Response {
  if (sentiment === "dissatisfied") {
    return {
      message: "We are sorry.",
      notify: false,
    };
  }

  return { message: "We apologize, A manager will contact you.", notify: true };
}

export function processAttachment(attachment: Attachment) {
  if ("width" in attachment) {
    return `Attached image, size: ${attachment.fileSize}, dimensions:${attachment.width}X${attachment.height}`;
  } else if ("numPages" in attachment) {
    return `Attached document, size : ${attachment.fileSize}, pages: ${attachment.numPages}`;
  } else {
    return `Attached file, size:${attachment.fileSize}`;
  }
}

type ModelSkippity = {
  version: "3.5" | "4" | "4s";
  search: boolean;
};

type ModelJean = {
  version: "2" | "3" | "3.14";
  think: boolean;
};

export type Model = ModelSkippity | ModelJean;

function isModelSkippity(model: Model) {
  return "search" in model;
}

function isModelJean(model: Model) {
  return "think" in model;
}

export function activateModel(model: Model) {
  if (isModelSkippity(model)) {
    return `Activated model Skippity version ${model.version} with searching ${
      model.search ? "enabled" : "disabled"
    }`;
  }

  if (isModelJean(model)) {
    return `Activatedd model jean version ${model.version} think is ${
      model.think ? "enabled" : "disabled"
    }`;
  }
}

export type Topic = "question" | "complaint" | "upgrade" | "refund";

type Chat = {
  topic: Topic;
  userId: string;
};

type CountReport = {
  questions: number;
  complaints: number;
  upgrades: number;
  refunds: number;
};

export function countComplaints(chats: Chat[]): CountReport {
  let counts = { questions: 0, complaints: 0, upgrades: 0, refunds: 0 };
  for (const chat of chats) {
    counts = incrementCount(chat, counts);
  }
  return counts;
}

function incrementCount(chat: Chat, counts: CountReport): CountReport {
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

export type OrderData = {
  id: string;
  accountType: "free" | "premium";
  amount: number;
  contact: {
    email: string;
    phone: string;
  };
};

function sumOrders(orders: OrderData[]): number {
  return orders.reduce((acc, cur) => acc + cur.amount, 0);
}

// Non null assertion by adding the '!' symbol to show ts that the property exists.
export function reportOrders(orders: OrderData[] | null): string {
  const sumOfOrders = sumOrders(orders!);
  return `Total amount for orders : ${sumOfOrders}`;
}
