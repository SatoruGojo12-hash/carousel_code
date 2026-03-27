const itemList = document.getElementById('itemList');
const addItemBtn = document.getElementById('addItemBtn');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('closeModalBtn');
const saveItemBtn = document.getElementById('saveItemBtn');

const itemTitle = document.getElementById('itemTitle');
const itemPrice = document.getElementById('itemPrice');
const itemImage = document.getElementById('itemImage');

// Sample items
let items = [
  { title: "iPhone 13", price: "$600", image: "https://picsum.photos/id/1015/300/200" },
  { title: "Sneakers", price: "$80", image: "https://picsum.photos/id/1016/300/200" },
  { title: "Gaming Laptop", price: "$1200", image: "https://picsum.photos/id/1018/300/200" }
];

function renderItems() {
  itemList.innerHTML = "";
  items.forEach(item => {
    const div = document.createElement('div');
    div.className = "item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.price}</p>
    `;
    itemList.appendChild(div);
  });
}

addItemBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
});

saveItemBtn.addEventListener('click', () => {
  const newItem = {
    title: itemTitle.value,
    price: itemPrice.value,
    image: itemImage.value || "https://picsum.photos/300/200"
  };
  items.push(newItem);
  renderItems();
  modal.classList.add('hidden');
  itemTitle.value = "";
  itemPrice.value = "";
  itemImage.value = "";
});

// Initial render
renderItems();