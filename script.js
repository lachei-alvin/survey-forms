// Selecting elements
const form = document.getElementById("surveyForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const satisfactionField = document.getElementById("satisfaction");
const commentsField = document.getElementById("comments");
const feedbackDiv = document.getElementById("formFeedback");
const resultsDiv = document.getElementById("results");
const submitBtn = document.getElementById("submitBtn");

// 1. INPUT live validating
nameField.addEventListener("input", () => {
  if (nameField.value.trim() === "") {
    feedbackDiv.textContent = "Name is required.";
  } else {
    feedbackDiv.textContent = "";
  }
});

emailField.addEventListener("input", () => {
  const emailPattern = /\S+@\S+\.\S+/;
  if (!emailPattern.test(emailField.value)) {
    feedbackDiv.textContent = "Please enter a valid email address.";
  } else {
    feedbackDiv.textContent = "";
  }
});

// CHANGE Dropdown & radios
satisfactionField.addEventListener("change", () => {
  console.log("Satisfaction changed to:", satisfactionField.value);
});

document.querySelectorAll("input[name='recommendation']").forEach((radio) => {
  radio.addEventListener("change", () => {
    console.log("Recommendation changed to:", radio.value);
  });
});

// CLICK button clickd
submitBtn.addEventListener("click", () => {
  console.log("Submit button clicked!");
});

// FOCUS / BLUR (
nameField.addEventListener("focus", () => {
  feedbackDiv.textContent = "Please enter your full name.";
});
nameField.addEventListener("blur", () => {
  feedbackDiv.textContent = ""; // clear hint when leaving
});

emailField.addEventListener("focus", () => {
  feedbackDiv.textContent = "Enter a valid email (example@domain.com).";
});
emailField.addEventListener("blur", () => {
  feedbackDiv.textContent = "";
});

//  SUBMIT Collect & display data
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop default submission

  // Final validation
  if (nameField.value.trim() === "") {
    feedbackDiv.textContent = "Name is required.";
    return;
  }
  const emailPattern = /\S+@\S+\.\S+/;
  if (!emailPattern.test(emailField.value)) {
    feedbackDiv.textContent = "Please enter a valid email address.";
    return;
  }

  // Collect form data
  const name = nameField.value.trim();
  const email = emailField.value.trim();
  const satisfaction = satisfactionField.value;
  const recommendation =
    document.querySelector("input[name='recommendation']:checked")?.value ||
    "Not selected";
  const comments = commentsField.value.trim() || "No comments";

  // Display the results
  resultsDiv.innerHTML = `
    <h3>Survey Results</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Satisfaction:</strong> ${satisfaction}</p>
    <p><strong>Recommendation:</strong> ${recommendation}</p>
    <p><strong>Comments:</strong> ${comments}</p>
  `;

  // Reset form
  form.reset();
  feedbackDiv.textContent = "";
});
