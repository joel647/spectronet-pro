import User from '../signin/user.js'

    // Get saved user data from sessionStorage
    const userData = sessionStorage.getItem("user");

    if (userData) {
      // Parse JSON back into an object
      const parsed = JSON.parse(userData);

      // Revive as a proper User instance
      const user = Object.assign(new User(), parsed);

      // Use class methods normally
      document.getElementById("welcomeMessage").textContent = ` welcome:   ${user.username}`;
    //   document.getElementById("details").textContent = 
    //     `Name: ${user.fullName()}, Birth Year: ${user.birthYear}, Email: ${user.email}`;
    } else {
      // If no user, redirect back to signin
      window.location.href = "signin.html";
    }