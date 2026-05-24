const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalElement = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function updateUI() {
  expenseList.innerHTML = "";

  let total = 0;

  expenses.forEach((expense, index) => {
    total += expense.amount;

    const li = document.createElement("li");

    li.innerHTML = `
      ${expense.title} - ₹${expense.amount} (${expense.category})
      <button class="delete-btn" onclick="deleteExpense(${index})">
        Delete
      </button>
    `;

    expenseList.appendChild(li);
  });

  totalElement.textContent = total;

  localStorage.setItem("expenses", JSON.stringify(expenses));
}

form.addEventListener("submit", function(e){
  e.preventDefault();

  const title = document.getElementById("title").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  expenses.push({
    title,
    amount,
    category
  });

  form.reset();

  updateUI();
});

function deleteExpense(index){
  expenses.splice(index, 1);
  updateUI();
}

updateUI();