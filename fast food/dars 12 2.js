// === ELEMENTLAR ===
const modal = document.getElementById("modal");
const addBtn = document.querySelector(".add-btn");
const closeBtn = document.getElementById("close");
const saveBtn = document.getElementById("save");
const ordersEl = document.getElementById("orders");

const ismEl = document.getElementById("ism");
const telEl = document.getElementById("tel");
const narxEl = document.getElementById("narx");
const dostavkaEl = document.getElementById("dostavka");
let filial = document.getElementById("filial");
let tulov = document.getElementById("tulov");

// Yangi modallar
const acceptedModal = document.getElementById("acceptedModal");
const acceptedList = document.getElementById("acceptedList");
const closeAccepted = document.getElementById("closeAccepted");

const cancelledModal = document.getElementById("cancelledModal");
const cancelledList = document.getElementById("cancelledList");
const closeCancelled = document.getElementById("closeCancelled");

let buyurtmalar = JSON.parse(localStorage.getItem("buyurtmalar")) || [];

// === BUYURTMA QO‘SHISH ===
addBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  clearInputs();
});

function clearInputs() {
  ismEl.value = "";
  telEl.value = "";
  narxEl.value = "";
  dostavkaEl.value = "";
}

// === SAQLASH TUGMASI ===
saveBtn.addEventListener("click", () => {
  const ism = ismEl.value.trim();
  const tel = telEl.value.trim();
  const narx = Number(narxEl.value) || 0;
  const dostavka = Number(dostavkaEl.value) || 0;

  if (!ism || !tel || !narx) {
    alert("Iltimos, barcha maydonlarni to‘ldiring!");
    return;
  }

  const umumiy = narx + dostavka;
  const id = Date.now();
  const vaqt = new Date();
  const soat = vaqt.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" });

  const yangi = {
    id,
    ism,
    tel,
    narx,
    dostavka,
    umumiy,
    soat,
    tolov: tulov.value,
    operator: "Dilshod",
    manzil: filial.value,
    status: "🕒 Yangi"
  };

  buyurtmalar.push(yangi);
  localStorage.setItem("buyurtmalar", JSON.stringify(buyurtmalar));

  modal.style.display = "none";
  clearInputs();
  renderBuyurtmalar();
});

// === BUYURTMALARNI CHIZISH ===
function renderBuyurtmalar() {
  ordersEl.innerHTML = "";

  buyurtmalar.forEach((b, i) => {
    const div = document.createElement("div");
    div.className = "order-card";

    div.innerHTML = `
      <div class="order-header">
        <span>
          <b>№${i + 1}</b><br>
          🕒 ${b.soat}
        </span>
        <span>
          <b>${b.ism}</b><br>
          ${b.tel}
        </span>
        <span>
          Narx: ${(b.narx || 0).toLocaleString()} so‘m<br>
          Umumiy: ${(b.umumiy || 0).toLocaleString()} so‘m<br>
          To‘lov: ${b.tolov}
        </span>
        <span>
          Operator: ${b.operator}<br>
          Manzil: ${b.manzil}
        </span>
        <div class="button11">
          <button class="cancel-btn" data-id="${b.id}">
            <img src="x.png" alt="Bekor">
          </button>
          <button class="accept-btn" data-id="${b.id}">
            <img src="Path.png" alt="Qabul">
          </button>
        </div>
      </div>
    `;

    ordersEl.appendChild(div);
  });

  addEventListeners();
}

// === TUGMALAR FUNKSIYASI ===
function addEventListeners() {
  document.querySelectorAll(".cancel-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      changeStatus(id, "❌ Bekor qilingan");
    });
  });

  document.querySelectorAll(".accept-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      changeStatus(id, "✅ Qabul qilingan");
    });
  });
}

// === STATUSNI O‘ZGARTIRISH ===
function changeStatus(id, newStatus) {
  const index = buyurtmalar.findIndex(b => b.id === id);
  if (index !== -1) {
    buyurtmalar[index].status = newStatus;
    localStorage.setItem("buyurtmalar", JSON.stringify(buyurtmalar));
    renderBuyurtmalar();
  }
}

// === QABUL QILINGAN MODAL ===
const acceptedBtn = document.querySelector(".filters button:nth-child(2)");
acceptedBtn.addEventListener("click", () => {
  const acceptedOrders = buyurtmalar.filter(b => b.status === "✅ Qabul qilingan");

  if (acceptedOrders.length === 0) {
    acceptedList.innerHTML = "<p>Hozircha qabul qilingan buyurtmalar yo‘q.</p>";
  } else {
    acceptedList.innerHTML = acceptedOrders.map((b, i) => `
      <div class="order-card">
        <b>${i + 1}. ${b.ism}</b> — ${b.tel}<br>
        Umumiy: ${(b.umumiy || 0).toLocaleString()} so‘m<br>
        Manzil: ${b.manzil}<br>
        🕒 ${b.soat}
      </div>
    `).join("");
  }

  acceptedModal.style.display = "flex";
});

closeAccepted.addEventListener("click", () => {
  acceptedModal.style.display = "none";
});

// === BEKOR QILINGAN MODAL ===
const cancelledBtn = document.querySelector(".filters button:nth-child(4 )");
cancelledBtn.addEventListener("click", () => {
  const cancelledOrders = buyurtmalar.filter(b => b.status === " Bekor qilingan");

  if (cancelledOrders.length === 0) {
    cancelledList.innerHTML = "<p>Hozircha bekor qilingan buyurtmalar yo‘q.</p>";
  } else {
    cancelledList.innerHTML = cancelledOrders.map((b, i) => `
      <div class="order-card">
        <b>${i + 1}. ${b.ism}</b> — ${b.tel}<br>
        Umumiy: ${(b.umumiy || 0).toLocaleString()} so‘m<br>
        Manzil: ${b.manzil}<br>
         ${b.soat}
      </div>
    `).join("");
  }

  cancelledModal.style.display = "flex";
});

closeCancelled.addEventListener("click", () => {
  cancelledModal.style.display = "none";
});


renderBuyurtmalar();

function maxs(){
    window.location.href="dars 12 maxsulotlar.html"
}

function Kategoriyalar(){
  window.location.href="kategoriyalar .html"
}

function filiall(){
  window.location.href="filiallar.html"
}
function mijozz(){
  window.location.href="mijozlar.html"
}