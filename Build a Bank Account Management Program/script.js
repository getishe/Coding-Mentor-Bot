class BankAccount {
  constructor(balance = 0, transactions = []) {
    this.balance = balance;
    this.transactions = transactions;
  }

  deposit(amount) {
    if (!Number.isFinite(amount)) {
      return "It should be a number";
    }
    if (amount > 0) {
      this.balance += amount;
      this.transactions.push({
        type: "deposit",
        date: new Date(),
        amount: amount,
      });

      return `Successfully deposited $${amount}. New balance: $${this.balance}`;
    }

    return "Deposit amount must be greater than zero.";
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      this.transactions.push({
        type: "withdraw",
        date: new Date(),
        amount: amount,
      });
      return `Successfully withdrew $${amount}. New balance: $${this.balance}`;
    }
    return "Insufficient balance or invalid amount.";
  }

  checkBalance() {
    return `Current balance: $${this.balance}`;
  }

  listAllDeposits() {
    let deposits = this.transactions
      .filter((item) => item.type === "deposit")
      .map((item) => `${item.amount}`)
      .join();
    return `Deposits: ${deposits}`;
  }
  listAllWithdrawals() {
    let withdrawals = this.transactions
      .filter((item) => item.type === "withdraw")
      .map((item) => `${item.amount}`)
      .join();
    return `Withdrawals: ${withdrawals}`;
  }
}
let storedTransactions = JSON.parse(localStorage.getItem("transactions")) || [];

storedTransactions.forEach((transaction) => {
  transaction.date = new Date(transaction.date);
});
const balance = storedTransactions.reduce(
  (total, transaction) =>
    total +
    (transaction.type === "deposit" ? transaction.amount : -transaction.amount),
  0,
);

const myAccount = new BankAccount(balance, storedTransactions);
const amountInput = document.querySelector("#amount");
const balanceOutput = document.querySelector("#balance");
const messageOutput = document.querySelector("#message");
const depositButton = document.querySelector("#deposit-button");
const withdrawButton = document.querySelector("#withdraw-button");
const depositList = document.querySelector("#deposit-list");
const withdrawalList = document.querySelector("#withdrawal-list");
const transactionCount = document.querySelector("#transaction-count");

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function getAmount() {
  return Number(amountInput.value);
}

function renderTransactionList(listElement, type) {
  const transactions = myAccount.transactions.filter(
    (transaction) => transaction.type === type,
  );

  listElement.replaceChildren();

  if (transactions.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    emptyItem.textContent =
      type === "deposit" ? "No deposits yet" : "No withdrawals yet";
    listElement.append(emptyItem);
    return;
  }

  transactions.forEach((transaction) => {
    const item = document.createElement("li");
    item.className = "transaction-item";

    const amount = document.createElement("strong");
    amount.textContent = formatCurrency(transaction.amount);

    const date = document.createElement("span");
    date.textContent = transaction.date.toLocaleString();

    item.append(amount, date);
    listElement.append(item);
  });
}

function render() {
  balanceOutput.textContent = formatCurrency(myAccount.balance);
  renderTransactionList(depositList, "deposit");
  renderTransactionList(withdrawalList, "withdraw");

  const count = myAccount.transactions.length;
  transactionCount.textContent = `${count} transaction${count === 1 ? "" : "s"}`;
}

depositButton.addEventListener("click", () => {
  const result = myAccount.deposit(getAmount());
  messageOutput.textContent = result;
  amountInput.value = "";
  render();
  amountInput.focus();
  localStorage.setItem("transactions", JSON.stringify(myAccount.transactions));
});

withdrawButton.addEventListener("click", () => {
  const result = myAccount.withdraw(getAmount());
  messageOutput.textContent = result;
  amountInput.value = "";
  render();
  amountInput.focus();
  localStorage.setItem("transactions", JSON.stringify(myAccount.transactions));
});

render();
console.log(myAccount.listAllWithdrawals());
