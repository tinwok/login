let logoutBtn = document.querySelector(".logoutBtn");
let isLogin = localStorage.getItem("isLogin")
let header = document.querySelector("h1");
if(isLogin !== "true" ){
    window.location.href = "./index.html";
    alert("You need to login first!");
}
logoutBtn.addEventListener("click", function(){
    localStorage.setItem("isLogin", "false");
    window.location.href = "./index.html";
})

