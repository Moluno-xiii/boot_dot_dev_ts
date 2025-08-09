function getTicketInfo(id: string | number): string {
  if (typeof id === "string") {
    return `Processing ticket: ${parseInt(id.split("-")[1])}`;
  }

  return `Processing ticket: ${id}`;
}

function averageScore(ratings: number[]) {
  return ratings.length < 1
    ? 0
    : ratings.reduce((acc, cur) => acc + cur, 0) / ratings.length;
}

console.log(averageScore([17, 76, 17, 87, 18, 61]));

function formatLabels(...labels: string[]) {
  if (!labels.length) return "No Labels";
  if (labels.length === 1) return `Label: ${labels[0]}`;

  return `Labels : ${labels.join(", ")}`;
}
