// variable
const board = document.getElementById("board");
const addMemoBtn = document.getElementById("addMemoBtn");
const memoModal = document.getElementById("memoModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const createMemoBtn = document.getElementById("createMemoBtn");

const memoType = document.getElementById("memoType");
const memoColor = document.getElementById("memoColor");
const memoContent = document.getElementById("memoContent");

const memoImage = document.getElementById("memoImage"); // NEW
const imagePreview = document.getElementById("imagePreview"); // NEW

// variable global untuk drag and drop
let activeMemo = null;
let offsetX = 0;
let offsetY = 0;
let zIndex = 10;

/* ============================
  IMAGE PREVIEW SYSTEM
============================ */
// untuk liat file di goalsboardnya, kalau ngga ada filenya berarti none, tapi kalau ada bakalan pakai file reader (yang dibawah) buat ubah filenya jadi base64.
memoImage.addEventListener("change", () => {
  const file = memoImage.files[0];
  if (!file) {
    imagePreview.style.display = "none";
    imagePreview.src = "";
    return;
  }

// untuk mengubah file gambarnya jadi base 64.
  const reader = new FileReader();
  reader.onload = (e) => {
    imagePreview.src = e.target.result;
    imagePreview.style.display = "block";
  };
  reader.readAsDataURL(file);
});


/* ============================
  SAVE TO LOCAL STORAGE
============================ */
// untuk nyimpan semua memo diboard, termasuk warna, gambar, posisi, dan teksnya.
function saveMemos() {
  const memos = [...document.querySelectorAll(".memo")].map((m) => ({
    id: m.dataset.id,
    text: m.querySelector(".content").textContent,
    color: m.dataset.color,
    left: m.style.left,
    top: m.style.top,
    date: m.dataset.date,
    image: m.dataset.image || "" // NEW
  }));

  localStorage.setItem("memos", JSON.stringify(memos));
}

// kalau halamannya dibuka, ambil memo dari local storage. jadi semua memonya masih ada.
function loadMemos() {
  const saved = JSON.parse(localStorage.getItem("memos") || "[]");
  saved.forEach(createMemoElement);
}


/* ============================
  RENDER MEMO ELEMENT
============================ */
// untuk membuat elemen memonya. isinya ada apa aja di memonya dan sekalian stylenya.
function createMemoElement({ id, text, color, date, image = "", left = "30px", top = "30px" }) {
  const memo = document.createElement("div");
  memo.className = "memo";
  memo.dataset.id = id;
  memo.dataset.color = color;
  memo.dataset.date = date;
  memo.dataset.image = image; 

  memo.style.background = color;
  memo.style.left = left;
  memo.style.top = top;

  const title = text.split("\n")[0].slice(0, 20);

  memo.innerHTML = `
    <div class="title">${title}</div>
    <div class="content">${text}</div>
    ${image ? `<img src="${image}" class="memo-img" style="width:100%;border-radius:8px;margin-top:8px;">` : ""}
    <div class="date">${date}</div>
    <button class="delete">🗑</button>
  `;

  // untuk tombol delete.
  memo.querySelector(".delete").addEventListener("click", () => {
    memo.remove();
    saveMemos();
  });

  board.appendChild(memo);
}


/* ============================
  MODAL SYSTEM
============================ */
// untuk semua buttonya bekerja.
// untuk nambah memo.
addMemoBtn.addEventListener("click", () => memoModal.classList.add("show"));
// untuk sembunyikan modal.
closeModalBtn.addEventListener("click", () => memoModal.classList.remove("show"));
// kalau klik area luar modalnya ikutan ketutup.
memoModal.addEventListener("click", (e) => {
  if (e.target === memoModal) memoModal.classList.remove("show");
});


/* ============================
  CREATE NEW MEMO
============================ */
// untuk bikin memo baru di dalam goals board.
createMemoBtn.addEventListener("click", () => {
  const text = memoContent.value.trim();
  if (!text) return;

  // ambil tanggal hari ini.
  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  // ambil gambar sebagai base64.
  const file = memoImage.files[0];
  let imageData = "";

  // kalau si usernya pilih gambar, diubah dulu gambarnya jadi base64.
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      imageData = e.target.result;

      createMemoElement({
        id: crypto.randomUUID(),
        text,
        color: memoColor.value,
        date: today,
        image: imageData, 
      });

      saveMemos();
    };
    reader.readAsDataURL(file);
  } else {
    createMemoElement({
      id: crypto.randomUUID(),
      text,
      color: memoColor.value,
      date: today,
      image: "", 
    });

    saveMemos();
  }

  // reset modal biar bisa input memo berikutnya.
  memoContent.value = "";
  memoImage.value = "";
  imagePreview.style.display = "none";
  imagePreview.src = "";

  memoModal.classList.remove("show");
});


/* ============================
  DRAGGING SYSTEM
============================ */
// klik memo baru bisa mulai di drag.
board.addEventListener("mousedown", (e) => {
  const memo = e.target.closest(".memo");
  if (!memo) return;

  e.preventDefault(); // untuk cegah browser bawa gambar saat di-drag

  activeMemo = memo;
  activeMemo.style.zIndex = zIndex++;

  const rect = memo.getBoundingClientRect();
  offsetX = e.clientX - rect.left;
  offsetY = e.clientY - rect.top;
});

// untuk geser si memonya sesuai dengan posisi mouse tapi masi didalam boardnya.
document.addEventListener("mousemove", (e) => {
  if (!activeMemo) return;

  const boardRect = board.getBoundingClientRect();
  let x = e.clientX - boardRect.left - offsetX;
  let y = e.clientY - boardRect.top - offsetY;

  x = Math.max(0, Math.min(x, boardRect.width - activeMemo.offsetWidth));
  y = Math.max(0, Math.min(y, boardRect.height - activeMemo.offsetHeight));

  activeMemo.style.left = `${x}px`;
  activeMemo.style.top = `${y}px`;
});

// berhenti drag, dan simpan posisi memo nya ke dalam local storage
document.addEventListener("mouseup", () => {
  if (activeMemo) saveMemos();
  activeMemo = null;
});

// cegah browser bawaan biar dragnya mulus
document.addEventListener("dragstart", (e) => {
  if (e.target.tagName === "IMG") {
    e.preventDefault();
  }
});

/* ============================
  LOAD ON START
============================ */
// load memo saat halaman dibuka
loadMemos();