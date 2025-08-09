export function getFirst<T>(arr: T[]): T | undefined {
  return arr[0] ?? undefined;
}

async function getSomething<T>(url: string): Promise<T | undefined> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("REsponse not okay");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching data", error);
    return undefined;
    // throw new Error(error);
  }
}

// const something = await getSomething<Array<{ name: string; value: number }>>(
//   "nothing to see here"
// );

export function pair<A, B>(a: A[], b: B[]): [A, B][] {
  const parentList: [A, B][] = [];
  const minLength = Math.min(a.length, b.length);
  for (let i: number = 0; i < minLength; i++) {
    parentList.push([a[i], b[i]]);
  }
  return parentList;
}

export function pluckEmails<T extends { email: string }>(arr: T[]) {
  const newArray: Array<string> = [];

  for (const item of arr) {
    newArray.push(item.email);
  }
  return newArray;
}

console.log(pair(["shitpost", "james"], ["lonely"]));
console.log(
  pluckEmails([
    { email: "gandalf@valinor.io" },
    { email: "aragorn@gondor.gov" },
    { email: "legolas@woodland.elves" },
  ])
);

export function summarizeFeedback<T extends { text: string }>(
  data: T[]
): string[] {
  return transform(data, (item) => item.text);
}

function transform<T, R>(inputs: T[], fn: (item: T) => R): R[] {
  const result: R[] = [];
  for (const item of inputs) {
    result.push(fn(item));
  }
  return result;
}

export class FeatureFlag<T extends string> {
  private flags: Set<T>;

  constructor() {
    this.flags = new Set<T>();
  }

  enable(flag: T): void {
    this.flags.add(flag);
  }

  isEnabled(flag: T) {
    return this.flags.has(flag);
  }
}

type BG3Flag = "shadowheart" | "lae'zel" | "wyll";

const flags = new FeatureFlag<BG3Flag>();

flags.enable("shadowheart");

flags.isEnabled("shadowheart");
flags.isEnabled("lae'zel");
