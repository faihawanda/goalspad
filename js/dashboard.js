// ambil data nama user biar muncul di text greeting dashboard
const greetingText = document.getElementById('greetingText');
const storedUser = JSON.parse(localStorage.getItem("user"));

if (storedUser && greetingText) {
  greetingText.innerHTML = `Halo, <span class="fw-semibold fs-30">${storedUser.fullname}</span>! Ready to be productive?`;
}
