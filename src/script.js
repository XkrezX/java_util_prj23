const products = [
  {
    name: "Дыхательный тренажер",
    price: "40$",
    image: "image.png",
  },
  {
    name: "Очки",
    price: "65$",
    image: "image2.png",
  },
  {
    name: "Картина",
    price: "20$",
    image: "image3.webp",
  },
  {
    name: "Шапка",
    price: "20$",
    image: "image copy.png",
  },
];

const container = document.getElementById("products");

products.forEach((item) => {
  const card = document.createElement("div");
  card.className = "product";
  card.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="product-info">
            <h3>${item.name}</h3>
            <div class="price">${item.price}</div>
            <button class="buy-btn">Купить</button>
        </div>
    `;
  container.appendChild(card);
});
