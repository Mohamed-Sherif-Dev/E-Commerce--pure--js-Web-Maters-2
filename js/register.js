
// =============================
// 1. Select input elements from the page
let userName = document.querySelector("#userName");
let password = document.querySelector("#password");
let email = document.querySelector("#email");
let signUPBtn = document.querySelector("#signUP");

// =============================
// 2. Focus on the username input when the page loads
window.onload = function () {
  userName.focus();
};

// =============================
// 3. Add click event to the Sign Up button
signUPBtn.addEventListener("click", function (e) {
  // Prevent the form from refreshing the page
  e.preventDefault();

  // =============================
  // 4. Validate inputs — make sure no field is empty
  if (userName.value === "" || password.value === "" || email.value === "") {
    alert("Please fill all the fields"); 
  } else {
    // =============================
    // 5. Save user data to localStorage
    localStorage.setItem("userName", userName.value.trim());
    localStorage.setItem("password", password.value.trim());
    localStorage.setItem("email", email.value.trim());

    // =============================
    // 6. Redirect to the login page after a short delay
    setTimeout(() => {
      window.location.href = "login.html";
    }, 500);
  }
});