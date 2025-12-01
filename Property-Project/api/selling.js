const form = document.getElementById("sellingForm");

// ------------------ GLOBAL POPUP FUNCTIONS ------------------
function openGlobalPopup(title, message) {
  document.getElementById("popupTitle").textContent = title;
  document.getElementById("popupText").textContent = message;
  document.getElementById("successPopup").classList.remove("hidden");
}

function closeGlobalPopup() {
  document.getElementById("successPopup").classList.add("hidden");
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;

  // ------------------ NAME VALIDATION ------------------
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

  // ------------------ EMAIL VALIDATION ------------------
  const email = document.getElementById("email").value.trim();
  const emailError = document.getElementById("emailError");
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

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
  } else {
    emailError.classList.add("hidden");
  }

  // ------------------ ADDRESS VALIDATION (was missing) ------------------
  const address = document.getElementById("address").value.trim();
  const addressError = document.getElementById("addressError"); 

  if (address === "") {
    addressError.classList.remove("hidden");
    valid = false;
  } else {
    addressError.classList.add("hidden");
  }

  // ------------------ PROPERTY TYPE VALIDATION ------------------
  const propertyType = document.getElementById("type").value.trim();
  const PropertyTypeError = document.getElementById("PropertyTypeError");

  if (propertyType === "") {
    PropertyTypeError.classList.remove("hidden");
    valid = false;
  } else {
    PropertyTypeError.classList.add("hidden");
  }

  // ------------------ MESSAGE VALIDATION ------------------
  const message = document.getElementById("message").value.trim();
  const messageError = document.getElementById("messageError");

  if (message === "") {
    messageError.classList.remove("hidden");
    valid = false;
  } else {
    messageError.classList.add("hidden");
  }

  // ------------------ STOP IF VALIDATION FAILS ------------------
  if (!valid) {
    console.warn("Validation failed — not sending data");
    return;
  }

  // ------------------ FORM DATA ------------------
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value, // Added phone field
    address: document.getElementById("address").value, // Added address field
    type: document.getElementById("type").value,
    message: document.getElementById("message").value,
  };

  console.log("Frontend Data", formData);

  // ------------------ SEND DATA ------------------
  async function sendData() {
    try {
      const response = await axios.post(
        "http://localhost:3000/sell",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Backend response:", response.data);

      // Use SweetAlert2
      openGlobalPopup(
        "Success!",
        "Your property search request has been submitted. A specialist will contact you shortly."
      );

      form.reset();
    } catch (error) {
      openGlobalPopup(
        "Error",
        error.response?.data?.error || "Something went wrong."
      );
    }
    
  }

  sendData();
});
