let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let editIndex = null;

const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const balanceEl = document.getElementById('balance');
const transactionList = document.getElementById('transactionList');
const transactionForm = document.getElementById('transactionForm');
const resetBtn = document.getElementById('resetBtn');
const filterRadios = document.querySelectorAll('input[name="filter"]');

function updateSummary() {
    let income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    let expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    totalIncomeEl.textContent = income;
    totalExpenseEl.textContent = expense;
    balanceEl.textContent = income - expense;
}

function renderTransactions(filter = 'all') {
    transactionList.innerHTML = '';
    let filtered = filter === 'all' ? transactions : transactions.filter(t => t.type === filter);

    filtered.forEach((t, index) => {
        const li = document.createElement('li');
        li.className = `transaction ${t.type}`;
        li.innerHTML = `
            <span>${t.description} - ₹${t.amount}</span>
            <div class="actions">
                <button class="edit" onclick="editTransaction(${index})">Edit</button>
                <button class="delete" onclick="deleteTransaction(${index})">Delete</button>
            </div>
        `;
        transactionList.appendChild(li);
    });
    updateSummary();
}

function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

transactionForm.addEventListener('submit', e => {
    e.preventDefault();
    const description = document.getElementById('description').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    if (!description || isNaN(amount)) return;

    if (editIndex !== null) {
        transactions[editIndex] = { description, amount, type };
        editIndex = null;
    } else {
        transactions.push({ description, amount, type });
    }

    saveTransactions();
    renderTransactions(document.querySelector('input[name="filter"]:checked').value);
    transactionForm.reset();
});

function editTransaction(index) {
    const t = transactions[index];
    document.getElementById('description').value = t.description;
    document.getElementById('amount').value = t.amount;
    document.getElementById('type').value = t.type;
    editIndex = index;
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions();
    renderTransactions(document.querySelector('input[name="filter"]:checked').value);
}

resetBtn.addEventListener('click', () => {
    transactionForm.reset();
    editIndex = null;
});

filterRadios.forEach(radio => {
    radio.addEventListener('change', e => {
        renderTransactions(e.target.value);
    });
});

// Initial render
renderTransactions();
