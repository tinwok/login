
let isLogin = localStorage.getItem("isLogin");
if(isLogin === "true"){
  window.location.href = "./admin.html"
}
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
      alert("Tài khoản đã tồn tại");
      return;
    }
    if (reUserName === "" || rePasword === "" ) {
      alert("Bạn chưa nhập thông tin");
      return;
    } else if (rePasword !== rePasword2) {
      alert("Hai mật khẩu không giống nhau");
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
    alert("Đăng ký thành công");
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
      alert("Bạn đã đăng nhập thành công");
      setTimeout(() => {
        window.location.href = "./admin.html";
      }, 300);
    }else if(userName == "" || password == ""){
      alert("Bạn chưa nhập thông tin đăng nhập!");
    }
    else{
      alert("Sai tài khoản mật khẩu");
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
