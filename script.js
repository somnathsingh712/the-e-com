console.log("JS FILE LOADED ✅");
const container = document.getElementById("product-container");
const inputBox = document.getElementById("inputBox");
const btn = document.getElementById("btn");
const suggestionBox = document.getElementById("suggestions");

let allProducts = [];
let currentPage = 1;
let itemsPerPage = 8; // show 8 products per page

fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    allProducts = data.products; // store all products
    renderPaginatedProducts();
  })
  .catch((err) => console.error("Error fetching products:", err));

function renderProducts(products) {
  container.innerHTML = "";

  allProducts.forEach((product) => {
  
      // create card
      const card = document.createElement("div");
      card.className = "product-card";

      // title
      const title = document.createElement("h3");
      title.textContent = product.title;

      //description
      const para=document.createElement("h4");
      para.innerText=product.description;

      //category
      const cata=document.createElement("p");
      cata.innerText=product.category;

      //brand
      const brnd=document.createElement("h3");
      brnd.innerText=product.brand;
      brnd.style.color="blue";

      //availabilityStatus
      const avail=document.createElement("h1");
      avail.innerText=product.availabilityStatus;
      avail.style.color="red";

      // image
      const img = document.createElement("img");
      img.src = product.thumbnail;
      img.alt = product.title;
      img.style.width = "150px";

      // append inside card
      card.appendChild(title);
      card.appendChild(img);
      card.appendChild(para);
      card.appendChild(cata);
      card.appendChild(brnd);
      card.appendChild(avail);
      

    card.addEventListener("click", () => {
      saveVisit(product);
      window.location.href = `product.html?id=${product.id}`;
    });

    container.appendChild(card);
  });
}

function saveSearch(query) {
  let history = JSON.parse(localStorage.getItem("searchHistory")) || [];

  if (!history.includes(query)) {
    history.push(query);
  }

  localStorage.setItem("searchHistory", JSON.stringify(history));
  localStorage.setItem("testKey", "Hello World");
  console.log("Saved in localStorage:", history);
}

function showSuggestions(text = "") {
  let history = JSON.parse(localStorage.getItem("searchHistory")) || [];

  suggestionBox.innerHTML = "";

  const filtered = history.filter((item) =>
    item.toLowerCase().includes(text.toLowerCase()),
  );

  if (filtered.length === 0) {
    suggestionBox.style.display = "none";
    return;
  }

  filtered.forEach((item) => {
    const div = document.createElement("div");
    div.className = "suggestion-item";
    div.innerText = item;

    div.addEventListener("click", () => {
      inputBox.value = item;
      suggestionBox.style.display = "none";
    });

    suggestionBox.appendChild(div);
  });

  suggestionBox.style.display = "block";
}

inputBox.addEventListener("input", () => {
  const text = inputBox.value.trim();
  showSuggestions(text);
});



btn.addEventListener("click", () => {
  const query = inputBox.value.trim();

  if (!query) return;

  saveSearch(query);

  console.log(
    "localStorage before redirect:",
    localStorage.getItem("searchHistory"),
  );

  setTimeout(() => {
    window.location.href = `search.html?q=${query}`;
  }, 300);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-box")) {
    suggestionBox.style.display = "none";
  }
});

function saveVisit(product) {
  let visits = JSON.parse(localStorage.getItem("visitHistory")) || [];

  const visitData = {
    id: product.id,
    title: product.title,
    time: new Date().toISOString(), // timestamp
  };

  visits.push(visitData);

  localStorage.setItem("visitHistory", JSON.stringify(visits));

  console.log("Visit saved:", visits);
}

function renderPaginationButtons() {
  const paginationDiv = document.getElementById("pagination");
  paginationDiv.innerHTML = "";

  const totalPages = Math.ceil(allProducts.length / itemsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;

    if (i === currentPage) {
      btn.className = "active-page";
    }

    btn.addEventListener("click", () => {
      currentPage = i;
      renderPaginatedProducts();
    });

    paginationDiv.appendChild(btn);
  }
}

function renderPaginatedProducts() {
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  const paginatedProducts = allProducts.slice(start, end);

  renderProducts(paginatedProducts);
  renderPaginationButtons();
}
