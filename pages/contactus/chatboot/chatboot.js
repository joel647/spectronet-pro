
export default class User {
    constructor(firstName, lastName, birthYear, email,username) {
      this.firstName = firstName;
      this.lastName = lastName;
      this.birthYear = birthYear;
      this.email = email;
      this.username = username;
      // this.password = password
    }
  
            fullName() {
      return `${this.firstName} ${this.lastName} `;
    }
  
    greet() {
      return `Welcome ${this.fullName()}!`;
    }
  }

// ---- Welcome User ----
function welcomeMessage() {
  const userData = sessionStorage.getItem("user");
  if (!userData) return;

  const parsed = JSON.parse(userData);
  const user = Object.assign(new User(), parsed);

  document.getElementById("welcomeMessage").textContent = `Hi ${user.username}, how may i help you ?`;
}
welcomeMessage();

// ---- Chatbot ----

document.getElementById('btnn').addEventListener('click', function() {
  {
}
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (!message) return;

  const chatBox = document.getElementById("chat-box");

  // User message
  const userMessage = document.createElement("div");
  userMessage.classList.add("message", "user");
  userMessage.innerText = message;
  chatBox.appendChild(userMessage);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Simulated bot reply
  setTimeout(() => {
    const botMessage = document.createElement("div");
    botMessage.classList.add("message", "bot");
    botMessage.innerText = getBotReply(message);
    chatBox.appendChild(botMessage);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 1000);
})

function getBotReply(message) {
  message = message.toLowerCase();
  if (message.includes("hello") || message.includes("hi")) {
    return "Hello! How can I assist you today?";
  } else if (message.includes("problem") || message.includes("issue")) {
    return "I'm sorry to hear that. Could you please describe the issue?";
  } else if (message.includes("thanks")) {
    return "You're welcome! Let us know if you need anything else.";
  } else {
    return "Thank you for reaching out. We'll get back to you shortly.";
  }
}

// ---- Problem Solutions ----
function showSolution(text) {
  const show = document.getElementById("show");
  show.style.display = "block";
  show.textContent = text;
}

const solutions = {
  logPro: "Kindly reset your password, ensure correct login credentials or contact support for assistance.",
  accSec: "Use strong passwords, enable two-factor authentication, and monitor your account activity regularly.",
  delRef: "Check refund policies, verify account details, and contact support if refunds are delayed.",
  accIss: "Reach out to customer support to resolve account suspension issues or provide required documentation.",
  failTrac: "Try alternative payment methods, check your payment details, or contact support for help.",
  tracErr: "Check your network connection, try refreshing the page, or contact support for help.",
  payIss: "Verify transaction details, check your account balance, and reach out to support if discrepancies occur.",
  serDis: "Kindly change your location or use a device with a strong server connection.",
  other: "Kindly contact support through the chat box, or reach out via email, call, or SMS for urgent issues."
};

// Attach listeners
for (const [id, text] of Object.entries(solutions)) {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener("click", () => showSolution(text));
}
