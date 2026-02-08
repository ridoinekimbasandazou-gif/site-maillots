/* =========================
   PANIER
========================= */
let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cart");
  const totalSpan = document.getElementById("total");

  cartList.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price} FCFA`;
    cartList.appendChild(li);
  });

  totalSpan.textContent = total;
}

function sendWhatsApp() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  let message = "Bonjour, je souhaite commander :\n";
  cart.forEach(item => {
    message += `- ${item.name} (${item.price} FCFA)\n`;
  });
  message += `Total : ${total} FCFA`;

  const phone = "221785405252";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

/* =========================
   LISTE DES MAILLOTS
   👉 C’EST ICI QU’ON AJOUTE
========================= */
const maillots = [
  {
  nom: "Maillot Real Madrid",
  description: "Confortable et résistant",
  ancienPrix: 15000,
  prix: 12000,
  image: "maillot2.jpeg"
  }, 
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 12000,
    image: "maillot2.jpeg"
  },
  {
    nom: "Maillot Sénégal",
    description: "Maillot officiel",
    ancienPrix: 25000,
    prix: 7000,
    image: "maillot3.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot14.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot5.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot6.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot7.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot8.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot9.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    image: "maillot10.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot11.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot12.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot13.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot15.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 14000,
    image: "maillot16.jpeg"
  },
  {
    nom: "Maillot Real Madrid",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 19000,
    image: "maillot17.jpeg"
  },
  {
    nom: "Montre de luxe",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 19000,
    image: "montre1.jpeg"
  },
  {
    nom: "Montre de luxe",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 19000,
    image: "montre2.jpeg"
  },
  {
    nom: "Montre de luxe",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 19000,
    image: "montre3.jpeg"
  },
  {
    nom: "Montre de luxe",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 25000,
    image: "montre4.jpeg"
  },
  {
    nom: "Montre de luxe",
    description: "Confortable et résistant",
    ancienPrix: 25000,
    prix: 19000,
    image: "montre5.jpeg"
  },
  {
    nom: "Montre élégante et résistante",
    description: "Solide – confortable – durable",
    ancienPrix: 35890,
    prix: 28980,
    image: "montre6.jpeg"
  },
  {
    nom: "Montre élégante et résistante",
    description: "Solide – confortable – durable",
    ancienPrix: 35890,
    prix: 28980,
    image: "montre7.jpeg"
  },
  {
    nom: "Montre élégante et résistante",
    description: "Solide – confortable – durable",
    ancienPrix: 45890,
    prix: 28977,
    image: "montre8.jpeg"
  },
  {
    nom: "Montre élégante et résistante",
    description: "Solide – confortable – durable",
    ancienPrix: 35890,
    prix: 28980,
    image: "montre9.jpeg"
  },
  {
    nom: "Montre élégante et résistante",
    description: "Solide – confortable – durable",
    ancienPrix: 35890,
    prix: 28980,
    image: "montre10.jpeg"
  },
  {
    nom: "Montre élégante et résistante",
    description: "Solide – confortable – durable",
    ancienPrix: 35890,
    prix: 28980,
    image: "montre11.jpeg"
  },
  {
    nom: "Montre élégante et résistante",
    description: "Solide – confortable – durable",
    ancienPrix: 35890,
    prix: 28980,
    image: "montre12.jpeg"
  },
  {
    nom: "Nova",
    description: "Design moderne – usage quotidien",
    ancienPrix: 45890,
    prix: 38980,
    image: "montre13.jpeg"
  },
  {
    nom: "Nova",
    description: "Design moderne – usage quotidien",
    ancienPrix: 35890,
    prix: 28980,
    image: "montre14.jpeg"
  },
  {
    nom: "Nova",
    description: "Design moderne – usage quotidien",
    ancienPrix: 35890,
    prix: 39980,
    image: "montre15.jpeg"
  },
];


/* =========================
   AFFICHAGE AUTOMATIQUE
========================= */
const productsContainer = document.getElementById("products");

maillots.forEach(maillot => {
  const div = document.createElement("div");
  div.className = "product";

  div.innerHTML = `
    <img src="${maillot.image}" alt="${maillot.nom}">
    <div class="product-info">
      <h3>${maillot.nom}</h3>
      <p>${maillot.description}</p>

      <p class="old-price">${maillot.ancienPrix} FCFA</p>
      <p class="price">${maillot.prix} FCFA</p>

      <button class="btn" onclick="addToCart('${maillot.nom}', ${maillot.prix})">
        Ajouter au panier
      </button>
    </div>
  `;

  productsContainer.appendChild(div);
});
/* =========================
   RECHERCHE
========================= */
function searchProduct() {
  const input = document.getElementById("search").value.toLowerCase();
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    const title = product.querySelector("h3").textContent.toLowerCase();
    product.style.display = title.includes(input) ? "flex" : "none";
  });
}