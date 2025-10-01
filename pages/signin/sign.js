import User from "../signin/user.js";
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPassword(password) {
  return password.length >= 8;
}

export function signIn() {
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const username = document.getElementById("username").value.trim();
  const passwordError = document.getElementById("passwordError");

  if (!firstName || !lastName || !email || !password || !username) {
    passwordError.textContent = "Enter all fields";
    passwordError.style.color = "red";
    return;
  }


  if (!isValidEmail(email)) {
    passwordError.textContent = "Invalid email address";
    passwordError.style.color = "red";
    return;
  }

  if (!isValidPassword(password)) {
    passwordError.textContent = "Password must be at least 8 characters";
    passwordError.style.color = "red";
    return;
  }

  // Create user
  const user = new User(firstName, lastName, username, email,password);
  // console.log(username)
  sessionStorage.setItem("user", JSON.stringify(user));
  window.location.href = "../spectronet/spectronet.html";
}

  // attach listeners only if page has the elements
  document.addEventListener("DOMContentLoaded", () => {
    const signInBtn = document.getElementById("signIn");
    const checkbox = document.getElementById("checkbox");
  
    if (checkbox) {
      checkbox.addEventListener("change", (e) => {
        const password = document.getElementById("password");
        if (!password) return;
        password.type = e.target.checked ? "text" : "password";
        setTimeout(() => (password.type = "password"), 500);
      });
    }

                       //Implement the sign in
    if (signInBtn) {
      signInBtn.addEventListener("click", (event) => {
        event.preventDefault();
        const user = signIn();
        if (user) {
          // store user in localStorage so dashboard can use it
          localStorage.setItem("signedUser", JSON.stringify(user));
          // console.log(user)

          // redirect
          setTimeout(()=>window.open
           ('http://127.0.0.1:5500/pages/spectronet/spectronet.html', 
           "_self"),4500)
  
        }
      });
    }
  });

