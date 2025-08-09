interface User {
  firstName: string;
  lastName: string;

  getFullName(): string;
}

interface Customer {
  getBalance(): number;
}

// export abstract class Customer {
//   firstName: string;
//   lastName: string;
//   protected balance: number;

//   constructor(firstName: string, lastName: string, balance: number) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.balance = balance;
//   }

//   getFullName() {
//     return `${this.firstName} ${this.lastName}`;
//   }

//   purchase(cost: number): number {
//     return (this.balance -= cost);
//   }
// }

export class RegularCustomer implements Customer, User {
  // firstName: string;
  // lastName: string;
  #balanceQueries: number;
  protected balance: number;

  constructor(
    public firstName: string,
    public lastName: string,
    balance: number
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.balance = balance;
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  getBalance() {
    this.#balanceQueries++;
    return this.balance;
  }

  getBalanceQueries(): number {
    return this.#balanceQueries;
  }
}
