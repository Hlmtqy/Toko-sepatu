//1.data produk
const products = [
  {
    id: 1,
    name: 'sepatu sneakers',
    price: 'Rp350.000',
    Image:
      'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/4db31548-bb18-42bd-9417-242097c7c043/KD18+SE+EP.png',
    color: 'bg-red-500',
  },
  {
    id: 2,
    name: 'sepatu joging',
    price: 'Rp350.000',
    Image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSnL5B1ME13EWML7BkbNCPGOUput1r_e-PrQ&s',
    color: 'bg-blue-500',
  },
  {
    id: 3,
    name: 'sepatu kerja',
    price: 'Rp350.000',
    Image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSAEEWxstRIUL8b2UmFofheM4fEzms0hOPRw&s',
    color: 'bg-yellow-500',
  },
  {
    id: 4,
    name: 'sepatu sekolah anak',
    price: 'Rp350.000',
    Image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0UcZG1ynBnwfNPCV5XmWDh373mecG4MTs1A&s',
    color: 'bg-red-500',
  },
  {
    id: 5,
    name: 'sepatu basket',
    price: 'Rp350.000',
    Image:
      'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/818f0fc5-d944-48df-b2dc-badaf2eff64f/LEBRON+WITNESS+IX+KC+%28GS%29.png',
    color: 'bg-green-500',
  },
];

const renderProducts = () => {
  const productsContainer = document.getElementById('products-container');
  productsContainer.innerHTML = '';

  //foreach buat ngulang data produk
  products.forEach((product) => {
    const cardHTML = `
    <div class= "bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-2 transition duration-300 group">
      <div class="relative overflow-hidden">
      <img src="${product.Image}" alt="${product.name}"
      class="w-full h-48 object-cover transition
      duration-500 group-hover:scale-110"/>

    <span class="absolute top-2 right-2 ${product.color} rounded-full px-5 py-1">New arval</span>
    </div>

    <div class="p-5">
    <h3 class="text-lg font-bold text-slate-800 mb-1">${product.name}</h3>

    <p class="text-slate-500 text-sm mb-4">Sepatu terbaik tahun ini</p>

    <div>
    <span class="text-lg font-bold text-slate-900">${product.price}
    </span>

    <button class="add-to-cart bg-slate-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-sky-700 transition active:scale-95"data-id="${product.id}">
    + buy
    </button>
    </div>
    </div>
    </div>
    `;

    productsContainer.innerHTML += cardHTML;
  });
};

renderProducts();

let cartTotal = 0;
const cartBadge = document.getElementById("cart-count")
document.getElementById("products-container").
addEventListener("click", (e) => {
  if(e.target.classList.contains("add-to-cart")){
    cartTotal++;
    cartBadge.innerHTML = cartTotal;

    cartBadge.classList.add("animate-bounce");
    setTimeout(() => {
      cartBadge.classList.remove("animate-bounce");
    },2000)

    const btn = e.target;
    const textAsli = btn.innerText;

    btn.innerText = "Masuk"
    btn.classList.replace("bg-slate-900","bg-green-600");

    setTimeout(() => {
      btn.innerText = textAsli;
      btn.classList.replace("bg-green-600","bg-slate-900");
    },1000)
  }
})
