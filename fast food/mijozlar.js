// === ELEMENTLAR ===
const clientModal = document.getElementById("clientModal");
const addClientBtn = document.getElementById("addClientBtn");
const closeClientBtn = document.getElementById("closeClient");
const saveClientBtn = document.getElementById("saveClient");
const clientListEl = document.getElementById("clientList");

const clientName = document.getElementById("clientName");
const clientPhone = document.getElementById("clientPhone");
const clientStatus = document.getElementById("clientStatus");

let mijozlar = JSON.parse(localStorage.getItem("mijozlar")) || [];

// === MODAL OCHISH ===
addClientBtn.addEventListener("click", () => {
  clientModal.style.display = "flex";
  clearInputs();
  // Save tugmasi yangi mijoz qo‘shish uchun
  setupSaveNewClient();
});

// === MODAL YOPISH ===
closeClientBtn.addEventListener("click", () => {
  clientModal.style.display = "none";
  clearInputs();
});

// === INPUTLARNI TOZALASH FUNKSIYASI ===
function clearInputs() {
  clientName.value = "";
  clientPhone.value = "";
  clientStatus.value = "Qabul qilingan";
}

// === YANGI MIJOZ SAQLASH ===
function setupSaveNewClient() {
  // Clone orqali eski listenerlarni olib tashlaymiz
  saveClientBtn.replaceWith(saveClientBtn.cloneNode(true));
  const newSaveBtn = document.getElementById("saveClient");

  newSaveBtn.addEventListener("click", () => {
    const name = clientName.value.trim();
    const phone = clientPhone.value.trim();
    const status = clientStatus.value;

    if (!name || !phone) {
      alert("Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }

    const id = Date.now();

    const yangi = {
      id,
      name,
      phone,
      status
    };

    mijozlar.push(yangi);
    localStorage.setItem("mijozlar", JSON.stringify(mijozlar));

    clientModal.style.display = "none";
    clearInputs();
    renderMijozlar();
  });
}

// === MIJOZLARNI CHIZISH ===
function renderMijozlar() {
  clientListEl.innerHTML = "";

  mijozlar.forEach((m, i) => {
    const div = document.createElement("div");
    div.className = "client-card";
    div.style.height = "34px"; // max balandligi

    div.innerHTML = `
      <span>${i + 1}</span>
      <span>${m.name}</span>
      <span>${m.phone}</span>
      <span>${m.status}</span>
      <div class="client-actions">
        <button class="edit-btn" data-id="${m.id}">✏️</button>
        <button class="delete-btn" data-id="${m.id}">❌</button>
      </div>
    `;

    clientListEl.appendChild(div);
  });

  // Tugmalar uchun event qo‘shish
  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      editMijoz(id);
    });
  });

  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      deleteMijoz(id);
    });
  });
}

// === MIJOZ EDIT QILISH ===
function editMijoz(id) {
  const m = mijozlar.find(x => x.id === id);
  if (!m) return;

  clientModal.style.display = "flex";
  clientName.value = m.name;
  clientPhone.value = m.phone;
  clientStatus.value = m.status;

  // Clone orqali eski listenerlarni olib tashlaymiz
  saveClientBtn.replaceWith(saveClientBtn.cloneNode(true));
  const newSaveBtn = document.getElementById("saveClient");

  newSaveBtn.addEventListener("click", () => {
    m.name = clientName.value.trim();
    m.phone = clientPhone.value.trim();
    m.status = clientStatus.value;

    localStorage.setItem("mijozlar", JSON.stringify(mijozlar));
    clientModal.style.display = "none";
    clearInputs();
    renderMijozlar();
  });
}

// === MIJOZ DELETE QILISH ===
function deleteMijoz(id) {
  if (confirm("Rostdan o‘chirmoqchimisiz?")) {
    mijozlar = mijozlar.filter(m => m.id !== id);
    localStorage.setItem("mijozlar", JSON.stringify(mijozlar));
    renderMijozlar();
  }
}


renderMijozlar();

function buyurt() {
  window.location.href = "dars 12 2.html";
}

function maxsulotlar() {
  window.location.href = "dars 12 maxsulotlar.html";
}

function filial() {
  window.location.href = "filiallar.html";
}

function kategoriya() {
  window.location.href = "kategoriyalar .html";
}

