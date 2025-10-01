import User from "../signin/user.js";

// Load user from storage
const saved = JSON.parse(localStorage.getItem("user"));
const user = Object.assign(new User(), saved);

document.getElementById("welcome").textContent = `Welcome, ${user.fullName()}`;
document.getElementById("balance").textContent = `Balance: ₦${user.getBalance()}`;

function renderHistory() {
  const historyEl = document.getElementById("history");
  historyEl.innerHTML = "";
  user.getHistory().forEach(tx => {
    const li = document.createElement("li");
    li.textContent = `${tx.date} - ${tx.type}: ₦${tx.amount}`;
    historyEl.appendChild(li);
  });
}
renderHistory();

// Deposit
document.getElementById("depositBtn").addEventListener("click", () => {
  const amount = Number(document.getElementById("depositAmount").value);
  if (amount > 0) {
    user.deposit(amount);
    localStorage.setItem("user", JSON.stringify(user));
    document.getElementById("balance").textContent = `Balance: ₦${user.getBalance()}`;
    renderHistory();
  }
});

// Withdraw
document.getElementById("withdrawBtn").addEventListener("click", () => {
  const amount = Number(document.getElementById("withdrawAmount").value);
  try {
    user.withdraw(amount);
    localStorage.setItem("user", JSON.stringify(user));
    document.getElementById("balance").textContent = `Balance: ₦${user.getBalance()}`;
    renderHistory();
  } catch (err) {
    alert(err.message);
  }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "../signin/sign.html";
});
