
const addProductBtn = document.getElementById("addProductBtn");
const productModal = document.getElementById("productModal");
const closeProduct = document.getElementById("closeProduct");
const saveProduct = document.getElementById("saveProduct");

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const productNameInput = document.getElementById("productName");
const productPriceInput = document.getElementById("productPrice");
const productCategoryInput = document.getElementById("productCategory");
const productDescriptionInput = document.getElementById("productDescription");
const productImageInput = document.getElementById("productImage");

let products = JSON.parse(localStorage.getItem("products")) || []; 
let editId = null;


addProductBtn.addEventListener("click", () => {
  clearModalFields();
  productModal.classList.add("active");
  editId = null;
});

closeProduct.addEventListener("click", () => {
  productModal.classList.remove("active");
  clearModalFields();
});


saveProduct.addEventListener("click", () => {
  const name = productNameInput.value.trim();
  const price = productPriceInput.value.trim();
  const category = productCategoryInput.value;
  const description = productDescriptionInput.value.trim();
  const imageFile = productImageInput.files[0];

  if (!name || !price) {
    alert("Iltimos, nom va narxni kiriting!");
    return;
  }

  let imageURL = "https://via.placeholder.com/150"; 
  if (imageFile) {
    imageURL = URL.createObjectURL(imageFile);
  }

  if (editId) {
   
    products = products.map(p => {
      if (p.id === editId) {
        return {
          ...p,
          name,
          price,
          category,
          description,
          imageURL: imageFile ? imageURL : p.imageURL
        };
      }
      return p;
    });
    editId = null;
  } else {

    const product = {
      id: Date.now(),
      name,
      price,
      category,
      description,
      imageURL
    };
    products.push(product);
  }

  saveToLocalStorage(); 
  renderProducts(products);
  productModal.classList.remove("active");
  clearModalFields();
});


function renderProducts(list) {
  productList.innerHTML = "";
  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.imageURL}" alt="${product.name}">
      <h4>${product.name}</h4>
      <p>${product.description}</p>
      <p><b>${product.price} UZS</b></p>
      <div class="card-actions">
        <button class="edit-btn" onclick="editProduct(${product.id})">Edit</button>
        <button class="delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
      </div>
    `;
    productList.appendChild(card);
  });
}


function deleteProduct(id) {
  if (confirm("Haqiqatan ham o‘chirmoqchimisiz?")) {
    products = products.filter(p => p.id !== id);
    saveToLocalStorage();
    renderProducts(products);
  }
}


function editProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  editId = id;
  productNameInput.value = product.name;
  productPriceInput.value = product.price;
  productCategoryInput.value = product.category;
  productDescriptionInput.value = product.description;
  productImageInput.value = ""; 

  productModal.classList.add("active");
}


searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered);
});


categoryFilter.addEventListener("change", () => {
  const category = categoryFilter.value;
  const filtered = category === "all" ? products : products.filter(p => p.category === category);
  renderProducts(filtered);
});


function clearModalFields() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "pizza";
  productDescriptionInput.value = "";
  productImageInput.value = "";
}

function saveToLocalStorage() {
  localStorage.setItem("products", JSON.stringify(products));
}


renderProducts(products);


// Sidebar tugmalari
function buyurt(){
    window.location.href="dars 12 2.html"
}

const productCategorySelect = document.getElementById('productCategory');

// Kategoriya selectni localStorage dan to'ldirish funksiyasi
function populateProductCategorySelect() {
  productCategorySelect.innerHTML = ''; // avval tozalaymiz

  const categories = JSON.parse(localStorage.getItem('categories')) || [];
  categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat.name;    // value sifatida kategoriya nomi
    option.textContent = cat.name; // ko‘rinadigan nom
    productCategorySelect.appendChild(option);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  populateProductCategorySelect();
});


function updateProductCategorySelect() {
  populateProductCategorySelect();
}



function Kategoriyalar(){
  window.location.href="kategoriyalar .html"
}


function filial(){
  window.location.href="filiallar.html"
}

function mijozz(){
  window.location.href="mijozlar.html"
}