console.log("JS loaded");

const form = document.getElementById("customer-form");

const first = document.getElementById("first-name");
const last = document.getElementById("last-name");
const error = document.getElementById("name-error");
const group = document.getElementById("full-name-group");

const street = document.getElementById("street");
const street2 = document.getElementById("street2");
const city = document.getElementById("city");
const state = document.getElementById("state");
const zip = document.getElementById("zip");
const addressError = document.getElementById("address-error");
const addressGroup = document.getElementById("address-group");

const phoneNum = document.getElementById("phone");
const phoneError = document.getElementById("phone-error");
const phoneGroup = document.getElementById("phone-group");

const email = document.getElementById("email");
const emailError = document.getElementById("email-error");
const emailGroup = document.getElementById("email-group");

const select = document.getElementById("option");
const selectError = document.getElementById("list-error");
const listGroup = document.getElementById("list-group");
const otherFieldContainer = document.getElementById("otherFieldContainer");
const otherField = document.getElementById("otherField");

const feedback = document.getElementById("feedback");
const suggestions = document.getElementById("suggestions");

const referenceGroup = document.getElementById("reference-group");
const referenceError = document.getElementById("reference-error");

const successMessage = document.getElementById("success-message");
const formCard = document.querySelector(".form-card");

form.addEventListener("input", () => {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  console.log(data);
});

const restrictToNumbers = (element) => {
  element.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "");
  });
};

const restrictToTexts = (element) => {
  element.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[^a-z\s]/gi, "");
  });
};

restrictToTexts(first);
restrictToTexts(last);
restrictToTexts(city);
restrictToTexts(state);
restrictToNumbers(zip);
restrictToNumbers(phoneNum);

function setInputError(input, hasError) {
  if (hasError) {
    input.classList.add("input-error");
  } else {
    input.classList.remove("input-error");
  }
}

function checkName() {
  const f = first.value.trim();
  const l = last.value.trim();

  let isValid = true;

  if (f === "" || f.length < 2) {
    setInputError(first, true);
    isValid = false;
  } else {
    setInputError(first, false);
  }

  if (l === "" || l.length < 2) {
    setInputError(last, true);
    isValid = false;
  } else {
    setInputError(last, false);
  }

  if (!isValid) {
    if (f === "" || l === "") {
      error.textContent = "First name and last name are required";
    } else {
      error.textContent = "Each name must be at least 2 letters";
    }
    return false;
  }

  error.textContent = "";
  group.classList.remove("group-error");
  return true;
}

function checkStreet() {
  const value = street.value.trim();

  if (value === "") {
    setInputError(street, true);
    return false;
  }

  setInputError(street, false);
  return true;
}

function checkCity() {
  const value = city.value.trim();

  if (value === "" || value.length < 2) {
    setInputError(city, true);
    return false;
  }

  setInputError(city, false);
  return true;
}

function checkState() {
  const value = state.value.trim();

  if (value === "" || value.length < 2) {
    setInputError(state, true);
    return false;
  }

  setInputError(state, false);
  return true;
}

function checkZip() {
  const value = zip.value.trim();

  if (value === "" || !/^\d+$/.test(value)) {
    setInputError(zip, true);
    return false;
  }

  setInputError(zip, false);
  return true;
}

function checkAddress() {
  const streetValid = checkStreet();
  const cityValid = checkCity();
  const stateValid = checkState();
  const zipValid = checkZip();

  if (!streetValid || !cityValid || !stateValid || !zipValid) {
    if (!streetValid || !cityValid || !stateValid) {
      addressError.textContent = "Please complete all required address fields correctly";
    }

    if (!zipValid) {
      addressError.textContent = "Zip code must contain only numbers";
    }

    return false;
  }

  addressError.textContent = "";
  addressGroup.classList.remove("group-error");
  return true;
}

function checkPhone() {
  const p = phoneNum.value.trim();

  if (p === "") {
    phoneError.textContent = "Phone number is required";
    setInputError(phoneNum, true);
    return false;
  }

  if (!/^\d+$/.test(p)) {
    phoneError.textContent = "Phone must contain only numbers";
    setInputError(phoneNum, true);
    return false;
  }

  phoneError.textContent = "";
  setInputError(phoneNum, false);
  phoneGroup.classList.remove("group-error");
  return true;
}

function checkEmail() {
  const e = email.value.trim();

  if (e === "") {
    emailError.textContent = "";
    setInputError(email, false);
    emailGroup.classList.remove("group-error");
    return true;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(e)) {
    emailError.textContent = "Enter a valid email address";
    setInputError(email, true);
    return false;
  }

  emailError.textContent = "";
  setInputError(email, false);
  emailGroup.classList.remove("group-error");
  return true;
}

function checkSelect() {
  const value = select.value;

  if (value === "") {
    selectError.textContent = "Please select an option";
    setInputError(select, true);
    setInputError(otherField, false);
    return false;
  }

  if (value === "other" && otherField.value.trim() === "") {
    selectError.textContent = "Please specify the other option";
    setInputError(select, true);
    setInputError(otherField, true);
    return false;
  }

  selectError.textContent = "";
  setInputError(select, false);
  setInputError(otherField, false);
  listGroup.classList.remove("group-error");
  return true;
}

function showOtherField() {
  if (select.value === "other") {
    otherFieldContainer.style.display = "block";
  } else {
    otherFieldContainer.style.display = "none";
    otherField.value = "";
    setInputError(otherField, false);
  }
}

function getRecommendations() {
  const checkedBoxes = document.querySelectorAll('input[name="recommend"]:checked');
  const values = [];

  checkedBoxes.forEach((box) => {
    values.push(box.value);
  });

  return values;
}

function getReferences() {
  const rows = document.querySelectorAll("#reference-table tbody tr");
  const references = [];

  rows.forEach((row) => {
    const nameInput = row.querySelector(".ref-name");
    const addressInput = row.querySelector(".ref-address");
    const phoneInput = row.querySelector(".ref-phone");

    references.push({
      fullName: nameInput.value.trim(),
      address: addressInput.value.trim(),
      contactNumber: phoneInput.value.trim()
    });
  });

  return references;
}

function showSuccessOverlay() {
  form.classList.add("form-blur");

  if (successMessage) {
    successMessage.style.display = "block";
  }
}

first.addEventListener("input", checkName);
last.addEventListener("input", checkName);

street.addEventListener("input", () => {
  checkStreet();
  checkAddress();
});

city.addEventListener("input", () => {
  checkCity();
  checkAddress();
});

state.addEventListener("input", () => {
  checkState();
  checkAddress();
});

zip.addEventListener("input", () => {
  checkZip();
  checkAddress();
});

phoneNum.addEventListener("input", checkPhone);
email.addEventListener("input", checkEmail);

select.addEventListener("change", () => {
  showOtherField();
  checkSelect();
});

otherField.addEventListener("input", checkSelect);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  console.log("Submit clicked");

  const nameValid = checkName();
  const addressValid = checkAddress();
  const phoneValid = checkPhone();
  const emailValid = checkEmail();
  const selectValid = checkSelect();

  console.log("Validation:", nameValid, addressValid, phoneValid, emailValid, selectValid);

  if (!nameValid || !addressValid || !phoneValid || !emailValid || !selectValid) {
    if (!nameValid) group.classList.add("group-error");
    if (!addressValid) addressGroup.classList.add("group-error");
    if (!phoneValid) phoneGroup.classList.add("group-error");
    if (!emailValid) emailGroup.classList.add("group-error");
    if (!selectValid) listGroup.classList.add("group-error");
    return;
  }

  const formData = new FormData(form);

  console.log("Final submitted data:");
  for (const [key, value] of formData.entries()) {
    console.log(key, value);
  }

  showSuccessOverlay();
});