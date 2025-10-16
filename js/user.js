

//////////////////////////////////////////////////////////////

// 1- Selact needed elemants safely
let userInfo = document.querySelector("#userInfo")
let user = document.querySelector("#user")
let links = document.querySelector("#links")
let logOutBtn = document.querySelector("#logOut")

// ====================================================
// 2- Reed user valus form localStorge (username/email)
const storedUserName = localStorage.getItem("userName");
const storedEmail = localStorage.getItem("email")
const authToken = localStorage.getItem("auth.token")

//  Helper: choose a display name (userName if exists, else email)
const displayName = (storedUserName && storedUserName.trim())
? storedUserName.trim()
: (storedEmail || "")

// 3- If user is Logged in +> show user UL hide Linkes
if(displayName && user && userInfo){
    if(links){
        links.style.display ="none"
    }
    user.style.display = "block";
    userInfo.style.display = "flex"

    user.textContent = "Welcome : " + displayName;
}

// ===========================================================
// 4- Logout handler
function logOut (){
    localStorage.removeItem("auth.token");
    localStorage.removeItem("userName");
    localStorage.removeItem("email");
    localStorage.removeItem("password");

    setTimeout(()=>{
        window.location.href = "index.htmal";
    },500)
}

// ===================================================
//  5- Wire logout button if exists
if(logOutBtn){
    logOutBtn.addEventListener("click", logOut)
}