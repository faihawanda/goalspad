/* ============================
  REGISTER
============================ */
// untuk ambil form dari HTML.
const signupForm = document.getElementById("signupForm");

// untuk nangkep event submit form.
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault(); // biar form ngga langsung ke reload halamaan saat disubmit.

    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // untuk simpan data user ke local storage.
    const user = {
      fullname,
      email,
      password,
    };

    // munculin alert sukses dan langsung menuju ke halaman login.
    localStorage.setItem("user", JSON.stringify(user));
    alert("Account created successfully!");
    window.location.href = "login.html";
  });
}

/* ============================
  Login
============================ */
// untuk ambil form dari HTML.
const loginForm = document.getElementById("loginForm");

// nangkep event submit form bair cegah reload halaman.
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // ambil data user.
    const emailInput = document.getElementById("emailLogin").value;
    const passwordInput = document.getElementById("passwordLogin").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    // kalau belum ada datanya, muncul alert harus registrasi.
    if (!storedUser) {
      alert("No account found. Please register first.");
      return;
    }

    // kalau datanya belum cocok bakalan muncul alert tapi kalau cocok bisa langsung ke dashboard.
    if (
      emailInput === storedUser.email &&
      passwordInput === storedUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "dashboard.html";
    } else {
      alert("Wrong email or password!");
    }
  });
}

/* ============================
  LOGOUT
============================ */
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
}
  
  