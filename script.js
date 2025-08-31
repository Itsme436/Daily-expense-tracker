let userIncome = 0;
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const balanceEl = document.getElementById('balance');
const summaryEl = document.getElementById('summary');
const incomeSummary = document.getElementById('incomeSummary');
const historyList = document.getElementById('history');

function setIncome() {
  const mainIncome = parseFloat(document.getElementById('mainIncome').value);
  if (!isNaN(mainIncome) && mainIncome > 0) {
    userIncome = mainIncome;
    updateUI();
  }
}

function addTransaction() {
  const type = document.getElementById('type').value;
  const category = document.getElementById('category').value;
  const amount = parseFloat(document.getElementById('amount').value);

  if (isNaN(amount) || amount <= 0) return;

  transactions.push({ type, category, amount });
  updateUI();

  document.getElementById('amount').value = '';
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

function updateUI() {
  historyList.innerHTML = '';
  let extraIncome = 0, expense = 0;

  transactions.forEach((t, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${t.category}</span>
      <span class="${t.type}">${t.type === 'income' ? '+' : '-'}₹${t.amount}</span>
      <button class="delete-btn" onclick="deleteTransaction(${index})">X</button>
    `;
    historyList.appendChild(li);

    if (t.type === 'income') extraIncome += t.amount;
    else expense += t.amount;
  });

  let totalIncome = userIncome + extraIncome;
  let remaining = totalIncome - expense;
  let spentPercent = totalIncome > 0 ? Math.round((expense / totalIncome) * 100) : 0;

  if (remaining < 0) {
    balanceEl.textContent = `Remaining: -₹${Math.abs(remaining)} (⚠ Overspending)`;
    balanceEl.style.color = "red";
  } else {
    balanceEl.textContent = `Remaining: ₹${remaining} (${spentPercent}% spent)`;
    balanceEl.style.color = "green";
  }

  summaryEl.textContent = `Total Income: ₹${totalIncome} | Expenses: ₹${expense}`;
  incomeSummary.textContent = `Main Income: ₹${userIncome} | Extra Income: ₹${extraIncome}`;

  localStorage.setItem('transactions', JSON.stringify(transactions));
}

updateUI();
