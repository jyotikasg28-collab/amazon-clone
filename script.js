// ==================== LOGIN MODAL ====================

// Get elements
const loginModal = document.getElementById("loginModal");
const signInBtn = document.querySelector(".nav-signin"); 
const closeBtn = document.getElementById("closeModal");
const loginForm = document.getElementById("loginForm");

// Show modal when clicking "Sign in"
signInBtn.addEventListener("click", () => {
  loginModal.style.display = "block";
});

// Close modal when clicking X
closeBtn.addEventListener("click", () => {
  loginModal.style.display = "none";
});

// Close modal if clicking outside the modal box
window.addEventListener("click", (event) => {
  if (event.target == loginModal) {
    loginModal.style.display = "none";
  }
});

// Handle login form submission
loginForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email && password) {
    alert(`✅ Welcome, ${email}`);
    loginModal.style.display = "none";

    // Change navbar greeting
    document.querySelector(".nav-signin span").textContent = `Hello, ${email.split("@")[0]}`;
  } else {
    alert("❌ Please fill all fields!");
  }
});
// 🔎 Search bar functionality
document.querySelector(".search-icon").addEventListener("click", () => {
  let value = document.querySelector(".search-input").value;
  if (value.trim() === "") {
    alert("Please enter something to search!");
  } else {
    alert("You searched for: " + value);
  }
});

// ⬆ Back to top functionality
document.querySelector(".foot-panel1").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 🛒 Show alert when clicking Cart
document.querySelector(".nav-cart").addEventListener("click", () => {
  alert("Your cart is empty!");
});

// 📦 Click on a product box → show product name
document.querySelectorAll(".box").forEach((box) => {
  box.addEventListener("click", () => {
    let product = box.querySelector("h3").textContent;
    alert("You clicked on: " + product);
  });
});