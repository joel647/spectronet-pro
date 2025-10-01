import User from "../signin/user.js";



// Load user from storage
const saved = JSON.parse(sessionStorage.getItem("user"));
console.log(saved)
if (!saved) {
  // No user found → go sign in
  window.location.href = "../signin/sign.html";
} else {
  // Restore user instance
  const user = Object.assign(new User(), saved);

  document.getElementById("welcomeMessage").textContent = `Welcome back: ${user.username}`;
  document.getElementById("showBalance").textContent = `₦${user.getBalance()}`;

  // Render all transaction history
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

  // ✅ NEW: show latest transaction separately
  function showLatestTransaction() {
    const last = user.getHistory().slice(-1)[0]; // get most recent
    if (last) {
      document.getElementById("tracsanction").textContent =
        ` ${last.type}: ₦${last.amount}`;
    }
  }

  // Deposit
  document.getElementById("depositBtn").addEventListener("click", () => {
    const amount = Number(document.getElementById("depositAmount").value);
    if (amount > 0) {
      user.deposit(amount);
      localStorage.setItem("user", JSON.stringify(user));

      document.getElementById("showBalance").style.display = "block";
      document.getElementById("showBalanc").style.display = "none";
      document.getElementById("showBalance").textContent = `₦${user.getBalance()}`;

      renderHistory();           // refresh full list
      showLatestTransaction();   // ✅ show just latest one
    }
  });

  // Withdraw
  document.getElementById("withdrawBtn").addEventListener("click", () => {
    const amount = Number(document.getElementById("withdrawAmount").value);
    try {
      user.withdraw(amount);
      localStorage.setItem("user", JSON.stringify(user));

      document.getElementById("showBalance").style.display = "block";
      document.getElementById("showBalanc").style.display = "none";
      document.getElementById("showBalance").textContent = `₦${user.getBalance()}`;

      renderHistory();           // refresh full list
      showLatestTransaction();   // ✅ show just latest one
    } catch (err) {
      alert(err.message);
    }
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    window.location.href = "../signin/sign.html";
  });
}


