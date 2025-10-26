/*******************************************************
 * Author: Your Name
 * File: palindrome.js
 * Description: Handles form submission, palindrome checking,
 * and displaying results using innerHTML.
 *******************************************************/

/* Step 1: Grab references to the elements from the HTML */
const form = document.getElementById("palForm");
const userTextInput = document.getElementById("userText");
const messages = document.getElementById("messages");
const doneBtn = document.getElementById("doneBtn");
const submitBtn = document.getElementById("submitBtn");

/* Step 2: Create a session variable to track the user's progress */
let sessionActive = true;

/* Function: sanitizeInput()
   Purpose: Removes spaces, punctuation, and converts to lowercase */
function sanitizeInput(raw) {
  // Replace all non-alphanumeric characters
  return raw.replace(/[^a-z0-9]/gi, "").toLowerCase();
}

/* Function: isPalindrome()
   Purpose: Checks if the cleaned string reads the same forward and backward */
function isPalindrome(text) {
  const clean = sanitizeInput(text);
  const reversed = clean.split("").reverse().join("");
  return clean.length > 0 && clean === reversed;
}

/* Function: renderMessage()
   Purpose: Displays validation or results using innerHTML */
function renderMessage(html) {
  messages.innerHTML = html;
}

/* Function: showResult()
   Purpose: Builds and displays result message dynamically */
function showResult(original, result) {
  const chip = result
    ? '<span style="color:green;">Palindrome </span>'
    : '<span style="color:red;">Not a Palindrome </span>';

  renderMessage(`
    <p><strong>Input:</strong> ${original}</p>
    <p><strong>Result:</strong> ${chip}</p>
  `);
}

/* Event Handler: form.onsubmit
   Purpose: Triggers when the user submits the form */
form.onsubmit = function (evt) {
  evt.preventDefault(); // Prevent page reload

  if (!sessionActive) return;

  const raw = userTextInput.value || "";
  if (raw.trim().length === 0) {
    renderMessage("<p style='color:red;'>Please enter a word or phrase.</p>");
    userTextInput.focus();
    return;
  }

  const result = isPalindrome(raw);
  showResult(raw, result);
  userTextInput.value = "";
  userTextInput.focus();
};

/* Event Handler: doneBtn.onclick
   Purpose: Ends the session and disables form input */
doneBtn.onclick = function () {
  sessionActive = false;
  renderMessage("<p><strong>Session Ended.</strong> Refresh to start again.</p>");
  userTextInput.disabled = true;
  submitBtn.disabled = true;
  doneBtn.disabled = true;
};