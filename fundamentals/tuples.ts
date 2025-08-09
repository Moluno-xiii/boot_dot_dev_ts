export function createTicket(
  prevTicket: number,
  comment: string
): [number, string, boolean] {
  return [prevTicket + 1, comment, comment.toLowerCase().includes("critical")];
}

// export type Ticket = readonly [number, string, boolean, boolean];

// export function resolveTicket(ticket: Ticket) {
//     const ticketCopy = [...ticket];
//     ticketCopy[3] = true;
//     return ticketCopy;
// }

export type Ticket = readonly [comment: string, label: string, id?: number];

export function formatTicket(ticket: Ticket): string {
  const [id, comment, label] = ticket;
  return `#${id ? id : ""} ${comment} [${label}]`;
}
