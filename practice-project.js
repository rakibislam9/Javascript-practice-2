const searchinfo = () => {
  const searchInput = document.getElementById("searchInput");
  const searchText = searchInput ? searchInput.value.trim() : "Arrabiata";

  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then((res) => res.json())
    .then((data) => {
      // যদি কোনো meal না পাওয়া যায়
      if (!data.meals) {
        displayNotFound();
      } else {
        displayProduct(data.meals);
      }
    })
    .catch((err) => console.error("Error loading meals:", err));
};

const displayProduct = (meals) => {
  const searchproduct = document.getElementById("search-box");
  searchproduct.innerHTML = "";

  meals.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("Input-box");

    div.innerHTML = `
      <input type="text" id="searchInput" class="searchInput" placeholder="Search here...">
      <button class="searchbutton" onclick="handleSearch('${item.strMeal}')">Search</button>
    `;
    searchproduct.appendChild(div);
  });
};

const displayNotFound = () => {
  const container = document.getElementById("cart-main-container");
  container.innerHTML = `
    <div class="not-found">
      <h2>❌ No Meals Found</h2>
      <p>Please try a different search...</p>
    </div>
  `;
};

const handleSearch = (mealName) => {
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`)
    .then((res) => res.json())
    .then((data) => {
      if (!data.meals) {
        displayNotFound();
        return;
      }

      const meal = data.meals[0];
      const container = document.getElementById("cart-main-container");
      container.innerHTML = "";

      const div = document.createElement("div");
      div.classList.add("cart-info");

      div.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <p>Category: ${meal.strCategory}</p>
        <p>Area: ${meal.strArea}</p>
        <img src="${meal.strMealThumb}" width="200" />
      `;

      container.appendChild(div);
    })
    .catch((err) => console.error("Error loading meal details:", err));
};

searchinfo();
