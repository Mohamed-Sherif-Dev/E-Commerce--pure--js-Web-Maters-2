


let userName = document.querySelector("#userName");
let password = document.querySelector("#password");
let signInBtn = document.querySelector("#signIn");

window.onload = function () {
  userName.focus();
};

signInBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (userName.value === "" || password.value === "") {
    alert("Fill Your Data");
  } else {
    // Read stored values
    const storedUserName = localStorage.getItem("userName");
    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");

    // Clean inputs
    const inputUser = userName.value.trim().toLowerCase();
    const inputPass = password.value.trim();

    // Compare either username or email + password
    const valid =
      (storedUserName && storedUserName.trim().toLowerCase() === inputUser && storedPassword === inputPass) ||
      (storedEmail && storedEmail.trim().toLowerCase() === inputUser && storedPassword === inputPass);

    if (valid) {
      setTimeout(() => {
        window.location.href = "index.html";
      }, 500);
    } else {
      alert("not valid");
    }
  }
});

