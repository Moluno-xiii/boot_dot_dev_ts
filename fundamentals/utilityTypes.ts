export interface User {
  id: string;
  readonly email: string;
}

export function updateUser(user: Partial<User>) {
  if (user.id) {
    return "can't update id";
  }
  if (user.email) {
    return `updating email to ${user.email}`;
  }
  return "nothing to update";
}

export interface ContactInfo {
  email?: string;
  phoneNumber?: string;
}

export function addBillingInfo(info: Required<ContactInfo>) {
  `Billing infor : ${info.email}, ${info.phoneNumber}`;
}

export type ModelStatus = "waiting" | "thinking" | "responding";

const waitingMessage = "Awaiting prompt";
const thinkingMessage = "Cooking";
const respondingMessage = "Sending response";

export function getStatusMessage(status: ModelStatus) {
  const map: Record<ModelStatus, string> = {
    waiting: waitingMessage,
    thinking: thinkingMessage,
    responding: respondingMessage,
  };

  return map[status];
}

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  inStock: boolean;
  images: string[];
  reviews: { user: string; rating: number; text: string }[];
}

type ProductSummary = Pick<Product, "id" | "name" | "price">;
type ProductOmit = Omit<Product, "id" | "images" | "inStock">;
