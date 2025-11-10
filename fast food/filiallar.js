let filiallar = JSON.parse(localStorage.getItem("filiallar")) || [];

const filialList = document.getElementById("filialList");
const addFilialBtn = document.getElementById("addFilialBtn");
const filialModal = document.getElementById("filialModal");
const saveFilialBtn = document.getElementById("saveFilial");
const closeFilialBtn = document.getElementById("closeFilial");
const searchFilial = document.getElementById("searchFilial");

const filialNameInput = document.getElementById("filialName");
const filialManagerInput = document.getElementById("filialManager");
const filialAddressInput = document.getElementById("filialAddress");
const filialDescInput = document.getElementById("filialDesc");

let editIndex = null;

addFilialBtn.addEventListener("click", () => {
  filialModal.classList.add("active");
  clearModal();
});

closeFilialBtn.addEventListener("click", () => {
  filialModal.classList.remove("active");
  clearModal();
});

saveFilialBtn.addEventListener("click", () => {
  const name = filialNameInput.value.trim();
  const manager = filialManagerInput.value.trim();
  const address = filialAddressInput.value.trim();
  const desc = filialDescInput.value.trim();

  if (!name || !manager || !address) {
    alert("Iltimos, barcha maydonlarni to‘ldiring!");
    return;
  }

  const newFilial = { name, manager, address, desc };

  if (editIndex !== null) {
    filiallar[editIndex] = newFilial;
    editIndex = null;
  } else {
    filiallar.push(newFilial);
  }

  saveToLocalStorage();
  renderFiliallar();
  filialModal.classList.remove("active");
  clearModal();
});

function renderFiliallar(filter = "") {
  filialList.innerHTML = "";

  const filtered = filiallar.filter(f =>
    f.name.toLowerCase().includes(filter.toLowerCase())
  );

  filtered.forEach((filial, index) => {
    const card = document.createElement("div");
    card.className = "filial-card";

    card.innerHTML = `
      <div class="filial-info">
        <h4>${filial.name}</h4>
        <p><b>Mas’ul:</b> ${filial.manager}</p>
        <p><b>Manzil:</b> ${filial.address}</p>
        ${filial.desc ? `<p>${filial.desc}</p>` : ""}
      </div>
      <div class="filial-actions">
        <button class="edit-btn" onclick="editFilial(${index})">Tahrirlash</button>
        <button class="delete-btn" onclick="deleteFilial(${index})">O‘chirish</button>
      </div>
    `;

    filialList.appendChild(card);
  });
}

window.editFilial = (index) => {
  const f = filiallar[index];
  filialNameInput.value = f.name;
  filialManagerInput.value = f.manager;
  filialAddressInput.value = f.address;
  filialDescInput.value = f.desc || "";

  editIndex = index;
  filialModal.classList.add("active");
};

window.deleteFilial = (index) => {
  if (confirm("Ushbu filialni o‘chirmoqchimisiz?")) {
    filiallar.splice(index, 1);
    saveToLocalStorage();
    renderFiliallar();
  }
};

function saveToLocalStorage() {
  localStorage.setItem("filiallar", JSON.stringify(filiallar));
}

function clearModal() {
  filialNameInput.value = "";
  filialManagerInput.value = "";
  filialAddressInput.value = "";
  filialDescInput.value = "";
}

searchFilial.addEventListener("input", (e) => {
  renderFiliallar(e.target.value);
});

renderFiliallar();
function buyurt(){
    window.location.href="dars 12 2.html"
}

function maxsulotlar(){
    window.location.href="dars 12 maxsulotlar.html"
}
function kategoriyalar(){
  window.location.href="kategoriyalar .html"
}

function mijozz(){
  window.location.href="mijozlar.html"
}