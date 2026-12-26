const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  if (themeBtn) {
    themeBtn.textContent = "Light";
  }
}
if (themeBtn) {
  themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      themeBtn.textContent = "Light";
    } else {
      localStorage.setItem("theme", "light");
      themeBtn.textContent = "Dark";
    }
  });
}
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("open");
  });
}
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");
if (filterButtons.length > 0) {
  filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
      filterButtons.forEach(function(btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");
      const filterValue = button.getAttribute("data-filter");
      menuItems.forEach(function(item) {
        const category = item.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });
}
const reservationForm = document.getElementById("reservationForm");
if (reservationForm) {
  reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const nameInput = document.getElementById("resName");
    const emailInput = document.getElementById("resEmail");
    const phoneInput = document.getElementById("resPhone");
    const dateInput = document.getElementById("resDate");
    const guestsInput = document.getElementById("resGuests");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const dateError = document.getElementById("dateError");
    const guestsError = document.getElementById("guestsError");
    const successMsg = document.getElementById("successMsg");
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    dateError.textContent = "";
    guestsError.textContent = "";
    successMsg.classList.add("hidden");
    let isValid = true;
    if (nameInput.value.trim().length < 3) {
      nameError.textContent = "Please enter your full name (at least 3 characters).";
      isValid = false;
    }
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailValue)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }
    if (phoneInput.value.trim().length < 10) {
      phoneError.textContent = "Please enter a valid phone number.";
      isValid = false;
    }
    if (dateInput.value === "") {
      dateError.textContent = "Please choose a reservation date.";
      isValid = false;
    }
    if (guestsInput.value === "") {
      guestsError.textContent = "Please select the number of guests.";
      isValid = false;
    }
    if (isValid) {
      successMsg.textContent = "Thank you, " + nameInput.value.trim() + "! Your table for " + guestsInput.value + " on " + dateInput.value + " is reserved.";
      successMsg.classList.remove("hidden");
      reservationForm.reset();
    }
  });
}