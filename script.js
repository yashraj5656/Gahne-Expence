// ===== INVESTMENT DATA =====
const yashrajInvestment = 1;
const divyanshInvestment = 1;

// ===== EXPENSE DATA =====
const expenses = [
  { title: "Website Domain", amount: 0 },
  { title: "Hosting Charges", amount: 2 },
  { title: "Marketing", amount: 0 },
  { title: "Packaging Material", amount: 0 },
  { title: "Product", amount: 0 },
  { title: "Printer", amount: 0 },
];

// ===== CALCULATIONS =====
const totalInvestment = yashrajInvestment + divyanshInvestment;

const yashrajShare = ((yashrajInvestment / totalInvestment) * 100).toFixed(2);
const divyanshShare = ((divyanshInvestment / totalInvestment) * 100).toFixed(2);

const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

// ===== DOM ELEMENTS =====
const totalInvestmentEl = document.getElementById("totalInvestment");
const yashrajShareEl = document.getElementById("yashrajShare");
const divyanshShareEl = document.getElementById("divyanshShare");
const totalSpentEl = document.getElementById("totalSpent");
const expenseListEl = document.getElementById("expenseList");

// ===== DISPLAY =====
totalInvestmentEl.textContent = totalInvestment;
totalSpentEl.textContent = totalSpent;

expenses.forEach((expense) => {
  const li = document.createElement("li");
  li.innerHTML = `<span>${expense.title}</span><span>₹${expense.amount}</span>`;
  expenseListEl.appendChild(li);
});

// Update shares to show money amount alongside percentage
const yashrajP = yashrajShareEl.closest('p');
yashrajP.innerHTML = `Yashraj Share: <strong>₹${yashrajInvestment} (${yashrajShare}%)</strong>`;

const divyanshP = divyanshShareEl.closest('p');
divyanshP.innerHTML = `Divyansh Share: <strong>₹${divyanshInvestment} (${divyanshShare}%)</strong>`;