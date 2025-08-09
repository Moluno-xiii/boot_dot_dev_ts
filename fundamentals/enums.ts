export type SupportRequest = {
  id: string;
  severity: RequestSeverity;
  description: string;
};

enum RequestSeverity {
  Low = "LOW",
  Medium = "MEDIUM",
  High = "HIGH",
  Critical = "CRITICAL",
}

const enum Direction {
  North = "NORTH",
  East = "EAST",
  South = "SOUTH",
  West = "WEST",
}

const whereWinterComesFrom = Direction.North;

export function isCritical(request: SupportRequest) {
  return request.severity === "CRITICAL";
}

export function convertSeverityToLabel(severity: number) {
  // ?
  return RequestSeverity[severity] ?? "Unknown severity";
}
