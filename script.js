
// Get HTML elements
const form = document.getElementById("transaction-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transaction-list");
const errorMessage = document.getElementById("error-message");

const totalIncome = document.getElementById("total-income");
const totalExpenses = document.getElementById("total-expenses");
const balance = document.getElementById("balance");

// Store transactions
let transactions = [];

// Add transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const desc = description.value.trim();
    const money = Number(amount.value);
    const transactionType = type.value;
    const transactionCategory = category.value;
    const transactionDate = date.value;

    // Validate inputs
    if (
        desc === "" ||
        amount.value.trim() === "" ||
        !Number.isFinite(money) ||
        money <= 0 ||
        transactionType === "" ||
        transactionCategory === "" ||
        transactionDate === ""
    ) {
        errorMessage.textContent = "Please fill all fields correctly!";
        return;
    }

    errorMessage.textContent = "";

    // Create transaction object
    const transaction = {
        id: Date.now(),
        description: desc,
        amount: money,
        type: transactionType,
        category: transactionCategory,
        date: transactionDate
    };

    // Add to array
    transactions.push(transaction);

    // Update page
    displayTransactions();
    updateSummary();

    // Clear form
    form.reset();
});

// Display transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            "<p>No transactions yet. Add your first transaction!</p>";
        return;
    }

    transactions.forEach((transaction) => {

        const item = document.createElement("div");

        item.className = `transaction-item ${transaction.type}`;

        item.innerHTML = `
            <div>
                <strong>${transaction.description}</strong>
                <p>${transaction.category} | ${transaction.date}</p>
            </div>

            <div>
                <strong>
                    ${transaction.type === "income" ? "+" : "-"}
                    ₹${transaction.amount.toFixed(2)}
                </strong>

                <button class="delete-btn"
                    data-id="${transaction.id}">
                    Delete
                </button>
            </div>
        `;

        transactionList.appendChild(item);
    });
}

// Update summary
function updateSummary() {

    const income = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const currentBalance = income - expenses;

    totalIncome.textContent = `₹${income.toFixed(2)}`;
    totalExpenses.textContent = `₹${expenses.toFixed(2)}`;
    balance.textContent = `₹${currentBalance.toFixed(2)}`;
}

// Delete transaction
transactionList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const id = Number(event.target.dataset.id);

        transactions = transactions.filter(
            transaction => transaction.id !== id
        );

        displayTransactions();
        updateSummary();
    }
});

// Initial display
displayTransactions();
updateSummary();