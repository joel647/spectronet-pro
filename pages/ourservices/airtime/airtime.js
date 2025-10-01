import User from "../../signin/user.js"; 

let userData = localStorage.getItem("user") || sessionStorage.getItem("user");
if (!userData) {
  alert("Please log in first!");
  window.location.href = "../../signin/sign.html";
}
let user = Object.assign(new User(), JSON.parse(userData));

document.getElementById("airtimeForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const provider = document.getElementById("provider").value;
  const phone = document.getElementById("phone").value;
  const amount = Number(document.getElementById("amount").value);

  if (!provider || !phone || !amount) {
    document.getElementById("message").textContent = "Please fill in all fields.";
    return;
  }

  try {
    user.withdraw(amount, `airtime - ${provider}`);
    localStorage.setItem("user", JSON.stringify(user));

    document.getElementById("message").textContent =
      `${amount}airtime top up on ${provider}, go to dashboard for details`;
  } catch (err) {
    document.getElementById("message").textContent = `${err.message}, go to dashboard for detail `;
  }
});
