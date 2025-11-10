const addCategoryBtn = document.getElementById('addCategoryBtn');
const categoryModal = document.getElementById('categoryModal');
const closeCategory = document.getElementById('closeCategory');
const saveCategory = document.getElementById('saveCategory');

const categoryList = document.getElementById('categoryList');
const categoryNameInput = document.getElementById('categoryName');
const categoryRuInput = document.getElementById('categoryRuName');
const categoryGeneralInput = document.getElementById('categoryGeneral');
const categoryDescInput = document.getElementById('categoryDesc');
const searchCategory = document.getElementById('searchCategory');

let categories = JSON.parse(localStorage.getItem('categories')) || [];
let editIndex = null;

function renderCategories(filter='') {
  categoryList.innerHTML = '';
  const filtered = categories.filter(cat => cat.name.toLowerCase().includes(filter.toLowerCase()));
  filtered.forEach((cat,index)=>{
    const card = document.createElement('div');
    card.classList.add('category-card');
    card.innerHTML=`
      <div class="category-info">
        <b>${cat.name}</b>
        <span>RU: ${cat.ruName}</span>
        <span>Umumiy: ${cat.general}</span>
        <p>${cat.desc}</p>
      </div>
      <div class="category-actions">
        <button onclick="editCategory(${index})" class="save-btn">Edit</button>
        <button onclick="deleteCategory(${index})" class="close-btn">Delete</button>
      </div>
    `;
    categoryList.appendChild(card);
  });
}

addCategoryBtn.addEventListener('click',()=>{
  categoryModal.classList.add('active');
  categoryNameInput.value='';
  categoryRuInput.value='';
  categoryGeneralInput.value='';
  categoryDescInput.value='';
  editIndex = null;
});

closeCategory.addEventListener('click',()=>{
  categoryModal.classList.remove('active');
  categoryNameInput.value='';
  categoryRuInput.value='';
  categoryGeneralInput.value='';
  categoryDescInput.value='';
  editIndex=null;
});

saveCategory.addEventListener('click',()=>{
  const name = categoryNameInput.value.trim();
  const ruName = categoryRuInput.value.trim();
  const general = categoryGeneralInput.value.trim();
  const desc = categoryDescInput.value.trim();

  if(name===''){ alert('Kategoriya nomi kiritilishi shart!'); return; }

  if(editIndex!==null){
    categories[editIndex]={name, ruName, general, desc};
    editIndex=null;
  }else{
    categories.push({name, ruName, general, desc});
  }

  localStorage.setItem('categories',JSON.stringify(categories));
  categoryModal.classList.remove('active');
  renderCategories();
});

function deleteCategory(index){
  if(confirm('Kategoriya o‘chirilsinmi?')){
    categories.splice(index,1);
    localStorage.setItem('categories',JSON.stringify(categories));
    renderCategories();
  }
}

function editCategory(index){
  categoryModal.classList.add('active');
  categoryNameInput.value=categories[index].name;
  categoryRuInput.value=categories[index].ruName;
  categoryGeneralInput.value=categories[index].general;
  categoryDescInput.value=categories[index].desc;
  editIndex=index;
}

searchCategory.addEventListener('input',(e)=>{
  renderCategories(e.target.value);
});

renderCategories();



function buyurt(){
    window.location.href="dars 12 2.html"
}

function maxsulotlar(){
    window.location.href="dars 12 maxsulotlar.html"
}


function filial(){
  window.location.href="filiallar.html"
}

function mijozz(){
  window.location.href="mijozlar.html"
}