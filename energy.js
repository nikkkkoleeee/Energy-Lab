document.addEventListener("DOMContentLoaded", () => {

const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {

  const button = dropdown.querySelector(".dropbtn");

  if (button) {
    button.addEventListener("click", () => {

      dropdown.classList.toggle("active");

    });
  }

});

const drinkButtons = document.querySelectorAll(".drink-btn");

drinkButtons.forEach(btn => {

  btn.addEventListener("click", () => {

    const item = btn.closest(".drink-item");

    if (item) {
      item.classList.toggle("active");
    }

  });

});

const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");

function updateProfileMenu() {

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser) {

    profileDropdown.innerHTML = `
      <button id="logoutBtn">Log Out</button>
    `;

    const logoutBtn = document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", () => {

      localStorage.removeItem("currentUser");

      showPopup("Logged out successfully", "success");

      location.reload();

    });

  } else {

    profileDropdown.innerHTML = `
      <button id="openLogin">Login</button>
      <button id="openSignup">Sign Up</button>
    `;

    document.getElementById("openLogin").addEventListener("click", () => {
      loginModal.style.display = "flex";
      profileDropdown.classList.remove("show");
    });

    document.getElementById("openSignup").addEventListener("click", () => {
      signupModal.style.display = "flex";
      profileDropdown.classList.remove("show");
    });

  }

}

updateProfileMenu();

profileBtn.addEventListener("click", () => {
  profileDropdown.classList.toggle("show");
});

window.addEventListener("click", (e) => {
  if (!e.target.closest(".profile-menu")) {
    profileDropdown.classList.remove("show");
  }
});

const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");

const closeLogin = document.getElementById("closeLogin");
const closeSignup = document.getElementById("closeSignup");

closeLogin.addEventListener("click", () => {
  loginModal.style.display = "none";
});

closeSignup.addEventListener("click", () => {
  signupModal.style.display = "none";
});

window.addEventListener("click", (e) => {

  if (e.target === loginModal) {
    loginModal.style.display = "none";
  }

  if (e.target === signupModal) {
    signupModal.style.display = "none";
  }

});


 if (signupForm) {

  signupForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const firstName = document.getElementById("fname").value.trim();
    const surname = document.getElementById("lname").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value.trim();


    if (!firstName) {
      showPopup("Please enter a first name", "error");
      return;
    }

    if (!surname) {
      showPopup("Please enter a last name", "error");
      return;
    }

    if (!email) {
      showPopup("Please enter an email", "error");
      return;
    }

    if (!password) {
      showPopup("Please enter a password", "error");
      return;
    }

    if (firstName.length < 3) {
      showPopup("First name must be at least 3 characters", "error");
      return;
    }

    if (surname.length < 3) {
      showPopup("Last name must be at least 3 characters", "error");
      return;
    }

    const user = {
      firstName,
      surname,
      email,
      password
    };

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some(u => u.email === user.email)) {
      showPopup("Email already exists", "error");
      return;
    }

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(user));

    showPopup("Account created!", "success");

    signupForm.reset();
    signupModal.style.display = "none";

  });

}

  if (loginForm) {

  loginForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email) {
      showPopup("Please enter your email", "error");
      return;
    }

    if (!password) {
      showPopup("Please enter your password", "error");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      showPopup("Wrong email or password", "error");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    showPopup("Welcome " + user.firstName, "success");

    loginForm.reset();
    loginModal.style.display = "none";

  });

}


function showPopup(message, type = "success") {
  let popup = document.getElementById("formPopup");

  // Create the popup element dynamically if it doesn't exist yet
  if (!popup) {
    popup = document.createElement("div");
    popup.id = "formPopup";
    document.body.appendChild(popup);
  }

  popup.textContent = message;

  // Reset classes and apply the updated style variations (.success, .error, etc.)
  popup.className = `form-popup ${type}`;

  // Force reflow so the pop-in transitions reset cleanly
  void popup.offsetWidth;

  popup.classList.add("show");

  // Automatically dismiss after 2.5 seconds
  setTimeout(() => {
    popup.classList.remove("show");
  }, 2500);
}


  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser) {

    const firstNameEl = document.getElementById("profileFirstName");
    const surnameEl = document.getElementById("profileSurname");
    const picInput = document.getElementById("profilePicInput");
    const picBtn = document.getElementById("profilePicBtn");
    const previewImg = document.getElementById("profilePreview");

    if (firstNameEl) firstNameEl.textContent = currentUser.firstName;
    if (surnameEl) surnameEl.textContent = currentUser.surname;

    if (previewImg && currentUser.profilePic) {
      previewImg.src = currentUser.profilePic;
      previewImg.classList.remove("hidden");
    }

    if (picBtn && picInput && previewImg) {
      picBtn.addEventListener("click", () => picInput.click());

      picInput.addEventListener("change", () => {
        const file = picInput.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
          currentUser.profilePic = e.target.result;
          previewImg.src = e.target.result;
          previewImg.classList.remove("hidden");

          const users = JSON.parse(localStorage.getItem("users") || "[]");
          const index = users.findIndex(u => u.email === currentUser.email);

          if (index !== -1) {
            users[index].profilePic = currentUser.profilePic;
            localStorage.setItem("users", JSON.stringify(users));
            localStorage.setItem("currentUser", JSON.stringify(currentUser));
          }

          showPopup("Profile picture updated!", "success");
        };

        reader.readAsDataURL(file);
      });
    }
  }

});