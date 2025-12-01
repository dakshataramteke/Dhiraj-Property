const form = document.getElementById("contactForm");

function openGlobalPopup(title, message) {
  document.getElementById("popupTitle").textContent = title;
  document.getElementById("popupText").textContent = message;
  document.getElementById("successPopup").classList.remove("hidden");
}

function closeGlobalPopup() {
  document.getElementById("successPopup").classList.add("hidden");
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  let valid = true;

  // ---------------- Name Validation ----------------
  const name = document.getElementById("name").value.trim();
  const nameError = document.getElementById("nameError");
  const namePattern = /^[A-Za-z\s]+$/;

  if (name === "") {
    nameError.textContent = "Please enter your name.";
    nameError.classList.remove("hidden");
    valid = false;
  } else if (!name.match(namePattern)) {
    nameError.textContent =
      "Name can only contain letters (A-Z, a-z) and spaces.";
    nameError.classList.remove("hidden");
    valid = false;
  } else {
    nameError.classList.add("hidden");
  }

  // ---------------- Email Validation ----------------
  const email = document.getElementById("email").value.trim();
  const emailError = document.getElementById("emailError");
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

  emailError.classList.add("hidden");

  if (email === "") {
    emailError.textContent = "Please enter an email address.";
    emailError.classList.remove("hidden");
    valid = false;
  } else if (!email.includes("@")) {
    emailError.textContent = "The '@' symbol is missing.";
    emailError.classList.remove("hidden");
    valid = false;
  } else if (!email.match(emailPattern)) {
    emailError.textContent = "Please enter a valid email address.";
    emailError.classList.remove("hidden");
    valid = false;
  }

  // ---------------- Phone Validation ----------------
  const phone = document.getElementById("phone").value.trim();
  const phoneError = document.getElementById("phoneError");
  const phoneDigitError = document.getElementById("phoneDigitError");

  if (phone === "") {
    phoneError.classList.remove("hidden");
    valid = false;
  } else {
    phoneError.classList.add("hidden");
  }

  if (phone && !/^\d{10}$/.test(phone)) {
    phoneDigitError.classList.remove("hidden");
    valid = false;
  } else {
    phoneDigitError.classList.add("hidden");
  }

  // ---------------- Message Validation ----------------
  const message = document.getElementById("message").value.trim();
  const messageError = document.getElementById("messageError");

  if (message === "") {
    messageError.classList.remove("hidden");
    valid = false;
  } else {
    messageError.classList.add("hidden");
  }

  if (!valid) return;

  // ---------------- Send Data to Backend ----------------
  const formData = { name, email, phone, message };
  console.log("Frontend FormData", formData);

  try {
    const response = await axios.post(
      "http://localhost:3000/contact",
      formData
    );
    console.log("Response:", response.data);

    form.reset();

    // SUCCESS POPUP
    openGlobalPopup(
      "Thank You!",
      "Your request has been submitted successfully."
    );
  } catch (error) {
    // ERROR POPUP
    openGlobalPopup(
      "Error",
      error.response?.data?.error || "Something went wrong."
    );
  }
});
