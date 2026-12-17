
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("transactionForm");

function displayTransactions() {
    const list = document.getElementById("transactionList");

    list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction, index) => {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

        const li = document.createElement("li");

        const info = document.createElement("div");
        info.className = "transaction-info";

        const name = document.createElement("strong");
        name.textContent = transaction.title;

        const details = document.createElement("small");
        details.textContent = transaction.category + " | " + transaction.date;

        info.appendChild(name);
        info.appendChild(details);

        const amount = document.createElement("strong");

        amount.textContent =
            (transaction.type === "income" ? "+ ₹" : "- ₹") +
            transaction.amount.toFixed(2);

        amount.className =
            transaction.type === "income" ? "positive" : "negative";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";

        deleteButton.addEventListener("click", () => {
            transactions.splice(index, 1);
            saveTransactions();
        });

        li.appendChild(info);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        list.appendChild(li);
    });

    const balance = totalIncome - totalExpense;

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);

    document.getElementById("income").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("expense").textContent =
        "₹" + totalExpense.toFixed(2);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;

    if (!title || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid transaction details!");
        return;
    }

    const transaction = {
        title: title,
        amount: amount,
        type: type,
        category: category,
        date: new Date().toLocaleDateString()
    };

    transactions.push(transaction);

    saveTransactions();

    form.reset();

    alert("Transaction added successfully!");
});

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
    displayTransactions();
}

displayTransactions();

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => {
                console.log("ExpenseTracker Service Worker Registered Successfully!");
            })
            .catch(error => {
                console.log("Service Worker Error:", error);
            });
    });
}
