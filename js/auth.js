//****************************** REGISTER 2 ******************************//
let registerBtn2 = document.getElementById("registerBtn2");
if (registerBtn2) {
  registerBtn2.addEventListener("click", function () {
    let reUserName = document.getElementById("registerUserName").value.trim();
    let rePasword = document.getElementById("registerPassword").value.trim();
    let rePasword2 = document.getElementById("registerPassword2").value.trim();
    // kiem tra trong danh sach users co ton tai khoan nao chua ?
    // lay danh sach tai khoan trong localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];
    // parse de chuyen tu string > object
    console.log(users);
    let exists = users.some((u) => u.userName === reUserName);
    if (exists) {
      alert("Username already exists!");
      return;
    }
    if (reUserName === "" || rePasword === "" || rePasword2 === "") {
      alert("Ban chua nhap thong tin");
      return;
    } else if (rePasword !== rePasword2) {
      alert("Hai mat khau khong giong nhau");
      return;
    }

    //  Tao user moi
    let newUser = {
      userName: reUserName,
      password: rePasword,
    };
    // Luu vao danh sach
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Register successfully");
    setTimeout(function () {
      window.location.href = "./index.html";
    }, 500);
  });
}
//****************************** LOGIN ******************************//
let loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", function () {
     
    let userName = document.getElementById("userName").value.trim();
    let password = document.getElementById("password").value.trim();
    let loginUsers = JSON.parse(localStorage.getItem("users")) || [];
    let login = loginUsers.some(
      (u) => u.userName === userName && u.password === password
    );
    if (login) {
      localStorage.setItem("isLogin","true");
      alert("You have already login successfully");
      setTimeout(() => {
        window.location.href = "./admin.html";
      }, 300);
    }else{
      alert("Wrong password or account");
    }
  });
}

//****************************** REGISTER  ******************************//
let registerBtn = document.getElementById("registerBtn");

if (registerBtn) {
  registerBtn.addEventListener("click", function () {
    window.location.href = "register.html";
  });
}
