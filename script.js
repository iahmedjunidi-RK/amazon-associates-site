const products = [
  { name: "The everyday linen lounge set", category: "Fashion", price: "$48", badge: "Popular" },
  { name: "Minimal table lamp", category: "Home", price: "$62", badge: "Editor's pick" },
  { name: "Wireless everyday headphones", category: "Tech", price: "$89", badge: "Best seller" },
  { name: "Daily ritual skincare kit", category: "Wellness", price: "$36", badge: "New" },
  { name: "Textured ceramic coffee set", category: "Home", price: "$44", badge: "Popular" },
  { name: "Compact bluetooth speaker", category: "Tech", price: "$55", badge: "Good value" },
  { name: "Classic leather crossbody", category: "Fashion", price: "$72", badge: "Trending" },
  { name: "Calming home diffuser", category: "Wellness", price: "$29", badge: "Cozy pick" }
];

const grid = document.querySelector("#productGrid");
const categories = document.querySelectorAll(".category");
const searchPanel = document.querySelector(".search-panel");
const searchInput = document.querySelector("#searchInput");
const searchResults = document.querySelector(".search-results");

function renderProducts(items) {
  grid.innerHTML = items.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <div class="product-art art-${product.category}" role="img" aria-label="${product.name}"></div>
        <span class="badge">${product.badge}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <span class="product-price">${product.price}</span>
          <a class="product-link" href="https://www.amazon.com/" target="_blank" rel="nofollow sponsored" aria-label="View ${product.name} on Amazon">&rarr;</a>
        </div>
      </div>
    </article>
  `).join("");
}

renderProducts(products);

categories.forEach((button) => {
  button.addEventListener("click", () => {
    categories.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.category;
    renderProducts(category === "All" ? products : products.filter((product) => product.category === category));
  });
});

document.querySelector(".promo-close").addEventListener("click", () => {
  document.querySelector(".promo").remove();
});

document.querySelector(".search-toggle").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  searchInput.focus();
});

document.querySelector(".search-close").addEventListener("click", () => {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();
  if (!query) {
    searchResults.innerHTML = "";
    return;
  }
  const matches = products.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(query)
  );
  searchResults.innerHTML = matches.length
    ? matches.map((product) => `<a href="#featured">${product.name}</a>`).join("")
    : "<p>No products found.</p>";
});
