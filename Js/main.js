/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

let meals = [];
let recipesGrid = document.getElementById("recipes-grid");
let categoriesGrid = document.getElementById("categories-grid");

let searchInput = document.getElementById("search-input");
let mealDetails = document.getElementById("meal-details");
let searchFiltersSection = document.getElementById("search-filters-section");
let mealCategoriesSection = document.getElementById("meal-categories-section");
let allRecipesSection = document.getElementById("all-recipes-section");
let mealDetailsName = document.getElementById("meal-details-name");
let mealDetailsImage = document.getElementById("meal-details-image");
let mealDetailsCategory = document.getElementById("meal-details-category");
let mealDetailsArea = document.getElementById("meal-details-area");
let ingredientsList = document.getElementById("ingredients-list");
let instructionsList = document.getElementById("instructions-list");
let mealVideo = document.getElementById("meal-video");
let backToMealsBtn = document.getElementById("back-to-meals-btn");
let areasButtons = document.getElementById("areas-buttons");
let products = [];
let productsGrid = document.getElementById("products-grid");
let productSearchInput = document.getElementById("product-search-input");
let searchProductBtn = document.getElementById("search-product-btn");
let productsCount = document.getElementById("products-count");
let barcodeInput = document.getElementById("barcode-input");
let lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
let nutriScoreFilters = document.querySelectorAll(".nutri-score-filter");
let productCategoryBtns = document.querySelectorAll(".product-category-btn");
let productDetails = document.getElementById("product-details");
let productsSection = document.getElementById("products-section");
let productDetailsImage = document.getElementById("product-details-image");
let productDetailsBrand = document.getElementById("product-details-brand");
let productDetailsName = document.getElementById("product-details-name");
let productDetailsGrade = document.getElementById("product-details-grade");
let productDetailsNova = document.getElementById("product-details-nova");
let productNutrients = document.getElementById("product-nutrients");
let backToProductsBtn = document.getElementById("back-to-products-btn");
let logProductBtn = document.getElementById("log-product-btn");

let currentProduct = null;
let foodLog = JSON.parse(localStorage.getItem("foodLog")) || []; let loggedItemsList = document.getElementById("logged-items-list");
let foodLogDate = document.getElementById("foodlog-date");
let clearFoodLogBtn = document.getElementById("clear-foodlog");
let mealsNav = document.getElementById("meals-nav");
let productsNav = document.getElementById("products-nav");
let foodlogNav = document.getElementById("foodlog-nav");

let mealDetailsSection = document.getElementById("meal-details");
let foodlogSection = document.getElementById("foodlog-section");

let caloriesCounter = document.getElementById("calories-counter");
let proteinCounter = document.getElementById("protein-counter");
let carbsCounter = document.getElementById("carbs-counter");
let fatCounter = document.getElementById("fat-counter");

let caloriesProgress = document.getElementById("calories-progress");
let proteinProgress = document.getElementById("protein-progress");
let carbsProgress = document.getElementById("carbs-progress");
let fatProgress = document.getElementById("fat-progress");

let loggedItemsCount = document.getElementById("logged-items-count");

const mealLogModal = document.getElementById("meal-log-modal");
const logMealBtn = document.getElementById("log-meal-btn");
const closeMealLogModal = document.getElementById("close-meal-log-modal");

const servingsInput = document.getElementById("servings-input");

const plusServing = document.getElementById("plus-serving");
const minusServing = document.getElementById("minus-serving");

const confirmLogMealBtn = document.getElementById("confirm-log-meal");

const modalCalories = document.getElementById("modal-calories");
const modalProtein = document.getElementById("modal-protein");
const modalCarbs = document.getElementById("modal-carbs");
const modalFat = document.getElementById("modal-fat");
let currentMeal = null;
let selectedMeal = null;
let currentMealNutrition = {
    calories: 485,
    protein: 42,
    carbs: 52,
    fat: 8
};

let weeklyAverage = document.getElementById("weekly-average");
let weeklyItems = document.getElementById("weekly-items");
let daysOnGoal = document.getElementById("days-on-goal");
let weeklyChart = document.getElementById("weekly-chart");


function hideAllPages() {
    searchFiltersSection.classList.add("hidden");
    mealCategoriesSection.classList.add("hidden");
    allRecipesSection.classList.add("hidden");
    mealDetailsSection.classList.add("hidden");
    productsSection.classList.add("hidden");
    productDetails.classList.add("hidden");
    foodlogSection.classList.add("hidden");
}

function showMealsPage() {
    hideAllPages();

    searchFiltersSection.classList.remove("hidden");
    mealCategoriesSection.classList.remove("hidden");
    allRecipesSection.classList.remove("hidden");
}

function showProductsPage() {
    hideAllPages();

    productsSection.classList.remove("hidden");

    displayProducts([]);
}

function showFoodLogPage() {
    hideAllPages();

    foodlogSection.classList.remove("hidden");
}

mealsNav.addEventListener("click", function (e) {
    e.preventDefault();
    showMealsPage();
    setActiveNav(mealsNav);
});

productsNav.addEventListener("click", function (e) {
    e.preventDefault();
    showProductsPage();
    setActiveNav(productsNav);
});

foodlogNav.addEventListener("click", function (e) {
    e.preventDefault();
    showFoodLogPage();
    setActiveNav(foodlogNav);
});

function setActiveNav(activeNav) {
    let navLinks = document.querySelectorAll(".nav-link");

    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove(
            "bg-emerald-50",
            "text-emerald-700"
        );

        navLinks[i].classList.add("text-gray-600");

        navLinks[i].querySelector("span").classList.remove("font-semibold");
        navLinks[i].querySelector("span").classList.add("font-medium");
    }

    activeNav.classList.remove("text-gray-600");
    activeNav.classList.add(
        "bg-emerald-50",
        "text-emerald-700"
    );

    activeNav.querySelector("span").classList.remove("font-medium");
    activeNav.querySelector("span").classList.add("font-semibold");
}




searchInput.addEventListener("input", function () {
    let searchTerm = searchInput.value.toLowerCase();

    let filteredMeals = meals.filter(function (meal) {
        return meal.name.toLowerCase().includes(searchTerm) ||
            (meal.category || "").toLowerCase().includes(searchTerm) ||
            (meal.area || "").toLowerCase().includes(searchTerm);
    });

    displayMeals(filteredMeals);
});

async function getMeals() {
    let response = await fetch(
        "https://nutriplan-api.vercel.app/api/meals/random?count=25"
    );

    let data = await response.json();

    meals = data.results;



    let categories = [];

    for (let i = 0; i < meals.length; i++) {
        if (
            meals[i].category &&
            !categories.includes(meals[i].category)
        ) {
            categories.push(meals[i].category);
        }
    }

    categoriesGrid.innerHTML = "";

    for (let i = 0; i < categories.length; i++) {
        categoriesGrid.innerHTML += `
            <div
                class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
                data-category="${categories[i]}"
            >
                <div class="flex items-center gap-2.5">
                    <div
                        class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                    >
                        <i class="fa-solid fa-utensils"></i>
                    </div>

                    <div>
                        <h3 class="text-sm font-bold text-gray-900">
                            ${categories[i]}
                        </h3>
                    </div>
                </div>
            </div>
        `;
    }

    let categoryCards = document.querySelectorAll(".category-card");

    for (let i = 0; i < categoryCards.length; i++) {
        categoryCards[i].addEventListener("click", function () {
            let selectedCategory =
                categoryCards[i].dataset.category;

            let filteredMeals =
                filterByCategory(selectedCategory);

            displayMeals(filteredMeals);
        });
    }



    let areas = [];

    for (let i = 0; i < meals.length; i++) {
        if (
            meals[i].area &&
            !areas.includes(meals[i].area)
        ) {
            areas.push(meals[i].area);
        }
    }


    areasButtons.innerHTML = `
        <button
            id="all-recipes-btn"
            class="area-btn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
        >
            All Recipes
        </button>
    `;

    for (let i = 0; i < areas.length; i++) {
        areasButtons.innerHTML += `
            <button
                class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
                data-area="${areas[i]}"
            >
                ${areas[i]}
            </button>
        `;
    }



    let allRecipesBtn =
        document.getElementById("all-recipes-btn");

    allRecipesBtn.addEventListener("click", function () {
        displayMeals(meals);

        setActiveArea(allRecipesBtn);
    });

    let areaButtons =
        document.querySelectorAll(".area-btn[data-area]");

    for (let i = 0; i < areaButtons.length; i++) {
        areaButtons[i].addEventListener("click", function () {
            let selectedArea =
                areaButtons[i].dataset.area;

            let filteredMeals =
                filterMeals(selectedArea);

            displayMeals(filteredMeals);

            setActiveArea(areaButtons[i]);
        });
    }


    displayMeals(meals);
}

async function getProducts() {
    let response = await fetch(
        "https://nutriplan-api.vercel.app/api/products/search?query=Nutella"
    );

    let data = await response.json();

    products = data.results;

    displayProducts(products);
}

function displayProducts(productsToDisplay) {
    productsGrid.innerHTML = "";

    productsCount.innerHTML = `${productsToDisplay.length} products found`;

    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center text-center py-20">
                
                <div class="w-16 h-16 mb-5 rounded-full bg-gray-100 flex items-center justify-center">
                    <i class="fa-solid fa-box-open text-2xl text-gray-400"></i>
                </div>

                <h3 class="text-lg font-semibold text-gray-700 mb-2">
                    No products to display
                </h3>

                <p class="text-sm text-gray-500">
                    Search for a product or browse by category
                </p>

            </div>
        `;

        return;
    }


    for (let i = 0; i < productsToDisplay.length; i++) {
        let product = productsToDisplay[i];

        productsGrid.innerHTML += `
        <div
            class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
            data-barcode="${product.barcode}"
        >
            <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">

                <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image || ""}"
                    alt="${product.name}"
                    loading="lazy"
                />

                <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                    Nutri-Score ${product.nutritionGrade?.toUpperCase() || "N/A"}
                </div>

                <div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    ${product.novaGroup || "?"}
                </div>

            </div>

            <div class="p-4">

                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                    ${product.brand || "Unknown Brand"}
                </p>

                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    ${product.name}
                </h3>

                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span>
                        <i class="fa-solid fa-fire mr-1"></i>
                        ${product.nutrients?.calories || 0} kcal
                    </span>
                </div>

                <div class="grid grid-cols-4 gap-1 text-center">

                    <div class="bg-emerald-50 rounded p-1.5">
                        <p class="text-xs font-bold text-emerald-700">
                            ${product.nutrients?.protein || 0}g
                        </p>
                        <p class="text-[10px] text-gray-500">Protein</p>
                    </div>

                    <div class="bg-blue-50 rounded p-1.5">
                        <p class="text-xs font-bold text-blue-700">
                            ${product.nutrients?.carbs || 0}g
                        </p>
                        <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>

                    <div class="bg-purple-50 rounded p-1.5">
                        <p class="text-xs font-bold text-purple-700">
                            ${product.nutrients?.fat || 0}g
                        </p>
                        <p class="text-[10px] text-gray-500">Fat</p>
                    </div>

                    <div class="bg-orange-50 rounded p-1.5">
                        <p class="text-xs font-bold text-orange-700">
                            ${product.nutrients?.sugar || 0}g
                        </p>
                        <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>

                </div>
            </div>
        </div>
        `;
    }

    let productCards = document.querySelectorAll(".product-card");

    for (let i = 0; i < productCards.length; i++) {
        productCards[i].addEventListener("click", function () {
            console.log("PRODUCT CLICKED")
            let barcode = productCards[i].dataset.barcode;
            console.log("BARCODE: ", barcode)

            lookupBarcode(barcode);
        });
    }
}

async function searchProducts(query) {
    console.log("SEARCH:", query);

    let response = await fetch(
        `https://nutriplan-api.vercel.app/api/products/search?query=${encodeURIComponent(query)}`
    );

    console.log("STATUS:", response.status);

    let data = await response.json();

    console.log("DATA:", data);

    products = data.results;

    console.log("PRODUCTS:", products);

    let filteredProducts = products.filter(function (product) {
        return (
            (product.name || "").toLowerCase().includes(query.toLowerCase()) ||
            (product.brand || "").toLowerCase().includes(query.toLowerCase())
        );
    });

    displayProducts(filteredProducts);
}

searchProductBtn.addEventListener("click", function () {
    let searchTerm = productSearchInput.value.trim();

    if (searchTerm === "") {
        return;
    }

    searchProducts(searchTerm);
});




function displayMeals(mealsToDisplay) {

    recipesGrid.innerHTML = "";

    for (let i = 0; i < mealsToDisplay.length; i++) {
        let meal = mealsToDisplay[i];

        recipesGrid.innerHTML += `<div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meal.id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.thumbnail}"
                  alt="Meal Photo"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meal.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${meal.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                    ${meal.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal.area}
                  </span>
                </div>
              </div>
            </div>`;
    }
}


function filterMeals(area) {
    let filteredMeals = meals.filter(function (meal) {
        return meal.area === area;
    });
    return filteredMeals;
}
function setActiveArea(activeButton) {
    let areaButtons = document.querySelectorAll(".area-btn");

    for (let i = 0; i < areaButtons.length; i++) {
        areaButtons[i].classList.remove(
            "bg-emerald-600",
            "text-white"
        );

        areaButtons[i].classList.add(
            "bg-gray-100",
            "text-gray-700"
        );
    }

    activeButton.classList.remove(
        "bg-gray-100",
        "text-gray-700"
    );

    activeButton.classList.add(
        "bg-emerald-600",
        "text-white"
    );
}

function filterByCategory(category) {
    let filteredMeals = meals.filter(function (meal) {
        return meal.category === category;
    });
    return filteredMeals;
}

categoriesGrid.addEventListener("click", function (e) {
    let categoryCard = e.target.closest(".category-card");
    let category = categoryCard.dataset.category;
    displayMeals(filterByCategory(category));
    console.log(category);
});

recipesGrid.addEventListener("click", async function (e) {

    let card = e.target.closest(".recipe-card");
    let mealId = card.dataset.mealId;

    let response = await fetch(
        `https://nutriplan-api.vercel.app/api/meals/${mealId}`
    );
    let data = await response.json();
    console.log(data.result);
    let nutritionResponse = await fetch(
        "https://nutriplan-api.vercel.app/api/nutrition/analyze",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "oyZM077A0vSNT9bBPTYVXTkOmLYb7Whc6HzQPApu"
            },
            body: JSON.stringify({
                ingredients: data.result.ingredients.map(item =>
                    `${item.measure} ${item.ingredient}`
                )
            })
        }
    );


    let nutritionData = await nutritionResponse.json();
    console.log("NUTRITION DATA:", nutritionData.data);
    console.log("NUTRITION:", nutritionData);

    if (nutritionData.success) {
        currentMealNutrition = nutritionData.data.perServing;
        updateMealNutritionUI();
    }
    console.log(nutritionData.data.perServing)


    selectedMeal = data.result;
    currentMeal = data.result;
    ingredientsList.innerHTML = "";
    for (let i = 0; i < data.result.ingredients.length; i++) {
        let ingredient = data.result.ingredients[i];
        ingredientsList.innerHTML += `
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <input
                        type="checkbox"
                        class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                        <span class="font-medium text-gray-900">
                            ${ingredient.measure}
                        </span>
                        ${ingredient.ingredient}
                    </span>
                </div>
            `;
    }


    instructionsList.innerHTML = "";
    for (let i = 0; i < data.result.instructions.length; i++) {
        let instruction = data.result.instructions[i];

        instructionsList.innerHTML += `
            <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                    ${i + 1}
                </div>

                <p class="text-gray-700 leading-relaxed pt-2">
                    ${instruction}
                </p>
            </div>
        `;
    }



    if (data.result.youtube) {
        let videoId = new URL(data.result.youtube).searchParams.get("v");
        mealVideo.src = `https://www.youtube.com/embed/${videoId}`;
    }




    mealDetailsName.textContent = data.result.name;
    mealDetailsImage.src = data.result.thumbnail;
    mealDetailsImage.alt = data.result.name;
    mealDetailsCategory.textContent = data.result.category;
    mealDetailsArea.textContent = data.result.area || "";

    document.getElementById("log-meal-name").textContent =
        data.result.name;


    document.getElementById("meal-calories").textContent =
        currentMealNutrition.calories;

    document.getElementById("meal-protein").textContent =
        currentMealNutrition.protein + "g";

    document.getElementById("meal-carbs").textContent =
        currentMealNutrition.carbs + "g";

    document.getElementById("meal-fat").textContent =
        currentMealNutrition.fat + "g";






    searchFiltersSection.classList.add("hidden");
    mealCategoriesSection.classList.add("hidden");
    allRecipesSection.classList.add("hidden");
    mealDetails.classList.remove("hidden");


});
function updateMealNutritionUI() {

    document.getElementById("meal-calories").textContent =
        Math.round(currentMealNutrition.calories);

    document.getElementById("meal-protein").textContent =
        currentMealNutrition.protein + "g";

    document.getElementById("meal-carbs").textContent =
        currentMealNutrition.carbs + "g";

    document.getElementById("meal-fat").textContent =
        currentMealNutrition.fat + "g";

    document.getElementById("meal-fiber").textContent =
        (currentMealNutrition.fiber || 0) + "g";

    document.getElementById("meal-sugar").textContent =
        (currentMealNutrition.sugar || 0) + "g";
}

function updateMealModalNutrition() {

    let servings = Number(servingsInput.value) || 1;

    modalCalories.textContent =
        Math.round(currentMealNutrition.calories * servings);

    modalProtein.textContent =
        Math.round(currentMealNutrition.protein * servings) + "g";

    modalCarbs.textContent =
        Math.round(currentMealNutrition.carbs * servings) + "g";

    modalFat.textContent =
        Math.round(currentMealNutrition.fat * servings) + "g";

}

logMealBtn.addEventListener("click", () => {

    selectedMeal = currentMeal;

    document.getElementById("log-meal-name").textContent =
        selectedMeal.name;

    servingsInput.value = 1;

    updateMealModalNutrition();

    mealLogModal.classList.remove("hidden");
    mealLogModal.classList.add("flex");

});

backToMealsBtn.addEventListener("click", function () {
    mealDetails.classList.add("hidden");

    searchFiltersSection.classList.remove("hidden");
    mealCategoriesSection.classList.remove("hidden");
    allRecipesSection.classList.remove("hidden");
});



async function lookupBarcode(barcode) {

    console.log("LOOKUP START:", barcode);

    let response = await fetch(
        `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`
    );

    console.log("RESPONSE STATUS:", response.status);


    let data = await response.json();

    console.log("BARCODE DATA:", data);


    let product = data.result;

    console.log("PRODUCT:", product);


    currentProduct = product;



    // Product Info
    productDetailsImage.src = product.image || "";

    productDetailsBrand.textContent =
        product.brand || "Unknown Brand";

    productDetailsName.textContent =
        product.name || "Unknown Product";



    // Nutri Score
    productDetailsGrade.textContent =
        `Nutri-Score ${product.nutritionGrade?.toUpperCase() || "N/A"}`;


    productDetailsNova.textContent =
        `NOVA ${product.novaGroup || "N/A"}`;




    // Nutrition Facts
    productNutrients.innerHTML = `

        <div class="text-center">
            <p class="text-2xl font-bold text-orange-600">
                ${product.nutrients?.calories || 0}
            </p>
            <p class="text-xs text-gray-500">
                Calories
            </p>
        </div>


        <div class="text-center">
            <p class="text-xl font-bold text-emerald-600">
                ${product.nutrients?.protein || 0}g
            </p>
            <p class="text-xs text-gray-500">
                Protein
            </p>
        </div>


        <div class="text-center">
            <p class="text-xl font-bold text-blue-600">
                ${product.nutrients?.carbs || 0}g
            </p>
            <p class="text-xs text-gray-500">
                Carbs
            </p>
        </div>


        <div class="text-center">
            <p class="text-xl font-bold text-purple-600">
                ${product.nutrients?.fat || 0}g
            </p>
            <p class="text-xs text-gray-500">
                Fat
            </p>
        </div>


        <div class="text-center">
            <p class="text-xl font-bold text-pink-600">
                ${product.nutrients?.sugar || 0}g
            </p>
            <p class="text-xs text-gray-500">
                Sugar
            </p>
        </div>


        <div class="text-center">
            <p class="text-xl font-bold text-gray-700">
                ${product.nutrients?.fiber || 0}g
            </p>
            <p class="text-xs text-gray-500">
                Fiber
            </p>
        </div>


        <div class="text-center">
            <p class="text-xl font-bold text-yellow-600">
                ${product.nutrients?.sodium || 0}
            </p>
            <p class="text-xs text-gray-500">
                Sodium
            </p>
        </div>


        <div class="text-center">
            <p class="text-xl font-bold text-red-600">
                ${product.nutrients?.salt || 0}
            </p>
            <p class="text-xs text-gray-500">
                Salt
            </p>
        </div>

    `;



    // Show Modal



    productDetails.classList.remove("hidden");

    productDetails.classList.add("flex");


    console.log("PRODUCT DETAILS SHOWN");

}

lookupBarcodeBtn.addEventListener("click", function () {
    let barcode = barcodeInput.value.trim();

    if (barcode === "") {
        return;
    }

    lookupBarcode(barcode);
});

for (let i = 0; i < nutriScoreFilters.length; i++) {
    nutriScoreFilters[i].addEventListener("click", function () {
        let selectedGrade = nutriScoreFilters[i].dataset.grade;

        if (selectedGrade === "") {
            displayProducts(products);
            return;
        }

        let filteredProducts = products.filter(function (product) {
            return product.nutritionGrade === selectedGrade;
        });

        displayProducts(filteredProducts);
    });
}

for (let i = 0; i < productCategoryBtns.length; i++) {
    productCategoryBtns[i].addEventListener("click", function () {
        let selectedCategory = productCategoryBtns[i].textContent.trim();

        getProductsByCategory(selectedCategory);
    });
}

async function getProductsByCategory(category) {
    let encodedCategory = encodeURIComponent(category);

    let response = await fetch(
        `https://nutriplan-api.vercel.app/api/products/category/${encodedCategory}`
    );

    let data = await response.json();

    console.log("CATEGORY:", category);
    console.log("RESPONSE:", data);

    products = data.results;

    displayProducts(products);
}

backToProductsBtn.addEventListener("click", function () {
    productDetails.classList.add("hidden");
    productsSection.classList.remove("hidden");

    currentProduct = null;
});

function displayFoodLog() {
    loggedItemsList.innerHTML = "";

    if (foodLog.length === 0) {
        loggedItemsList.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
                <p class="font-medium">No meals logged today</p>
                <p class="text-sm">
                    Add meals from the Meals page or scan products
                </p>
            </div>
        `;

        clearFoodLogBtn.style.display = "none";
        return;
    }

    clearFoodLogBtn.style.display = "block";

    for (let i = 0; i < foodLog.length; i++) {
        let item = foodLog[i];

        loggedItemsList.innerHTML += `
            <div class="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">

                <img
                    src="${item.image || ""}"
                    alt="${item.name}"
                    class="w-14 h-14 rounded-lg object-contain bg-white"
                >

                <div class="flex-1">
                    <p class="font-semibold text-gray-900">
                        ${item.name}
                    </p>

                    <p class="text-xs text-gray-500">
                        ${item.brand || "Unknown Brand"}
                    </p>
                </div>

                <div class="text-right">
                    <p class="font-bold text-orange-500">
                        ${item.calories || 0} kcal
                    </p>

                    <p class="text-xs text-gray-500">
                        P: ${item.protein || 0}g
                    </p>
                </div>

                <button
                    class="remove-log-btn text-red-400 hover:text-red-600"
                    data-index="${i}"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>
        `;
    }

    updateFoodLogSummary();
    updateWeeklyOverview();
}

loggedItemsList.addEventListener("click", function (e) {

    let removeBtn = e.target.closest(".remove-log-btn");

    if (!removeBtn) return;


    let index = Number(removeBtn.dataset.index);


    foodLog.splice(index, 1);


    displayFoodLog();


    Swal.fire({
        title: "Removed!",
        text: "Item removed from your food log",
        icon: "success",
        toast: true,
        position: "bottom-end",
        showConfirmButton: false,
        timer: 1500
    });

});

clearFoodLogBtn.addEventListener("click", () => {

    foodLog = [];

    displayFoodLog();

});


function updateFoodLogSummary() {

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;


    for (let i = 0; i < foodLog.length; i++) {

        totalCalories += Number(foodLog[i].calories) || 0;
        totalProtein += Number(foodLog[i].protein) || 0;
        totalCarbs += Number(foodLog[i].carbs) || 0;
        totalFat += Number(foodLog[i].fat) || 0;

    }


    caloriesCounter.textContent =
        `${Math.round(totalCalories)} / 2000 kcal`;

    proteinCounter.textContent =
        `${Math.round(totalProtein)} / 50 g`;

    carbsCounter.textContent =
        `${Math.round(totalCarbs)} / 250 g`;

    fatCounter.textContent =
        `${Math.round(totalFat)} / 65 g`;


    function updateProgress(element, value, limit, normalColor) {

        let percentage = (value / limit) * 100;

        element.style.width = Math.min(percentage, 100) + "%";


        if (percentage >= 100) {

            element.classList.remove(normalColor);
            element.classList.add("bg-red-500");

        } else {

            element.classList.remove("bg-red-500");
            element.classList.add(normalColor);

        }
        updateWeeklyStats();
    }


    updateProgress(
        caloriesProgress,
        totalCalories,
        2000,
        "bg-emerald-500"
    );

    updateProgress(
        proteinProgress,
        totalProtein,
        50,
        "bg-blue-500"
    );

    updateProgress(
        carbsProgress,
        totalCarbs,
        250,
        "bg-amber-500"
    );

    updateProgress(
        fatProgress,
        totalFat,
        65,
        "bg-purple-500"
    );


    loggedItemsCount.textContent =
        `Logged Items (${foodLog.length})`;


    updateWeeklyOverview();
}

logProductBtn.addEventListener("click", function () {

    console.log("LOG BUTTON CLICKED");

    if (!currentProduct) {
        console.log("NO CURRENT PRODUCT");
        return;
    }

    let productToLog = {
        name: currentProduct.name,
        brand: currentProduct.brand,
        image: currentProduct.image,
        calories: currentProduct.nutrients?.calories || 0,
        protein: currentProduct.nutrients?.protein || 0,
        carbs: currentProduct.nutrients?.carbs || 0,
        fat: currentProduct.nutrients?.fat || 0,
        sugar: currentProduct.nutrients?.sugar || 0,
        fiber: currentProduct.nutrients?.fiber || 0,
        date: new Date().toISOString(),
    };


    foodLog.push(productToLog);

    displayFoodLog();

    updateFoodLogSummary();


    Swal.fire({
        title: "Added!",
        text: "Product added to your food log",
        icon: "success",
        toast: true,
        position: "bottom-end",
        showConfirmButton: false,
        timer: 2000
    });


    productDetails.classList.add("hidden");
    productDetails.classList.remove("flex");



});



clearFoodLogBtn.addEventListener("click", function () {

    foodLog = [];

    localStorage.removeItem("foodLog");

    displayFoodLog();
    updateFoodLogSummary();
});

function setFoodLogDate() {
    let today = new Date();

    foodLogDate.textContent = today.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric"
    });
}

let closeProductBtn = document.getElementById("close-product-btn");

closeProductBtn.addEventListener("click", function () {
    productDetails.classList.add("hidden");
    productDetails.classList.remove("flex");
});





plusServing.addEventListener("click", () => {

    servingsInput.value++;

    updateMealModalNutrition();

});


minusServing.addEventListener("click", () => {

    if (servingsInput.value > 1) {

        servingsInput.value--;

        updateMealModalNutrition();

    }

});


servingsInput.addEventListener("input", () => {

    if (servingsInput.value < 1)
        servingsInput.value = 1;


    updateMealModalNutrition();

});



closeMealLogModal.addEventListener("click", () => {

    mealLogModal.classList.add("hidden");
    mealLogModal.classList.remove("flex");

});

confirmLogMealBtn.addEventListener("click", () => {

    if (!selectedMeal) {
        return;
    }

    let mealToLog = {
        name: selectedMeal.name,
        image: selectedMeal.thumbnail,
        brand: "Recipe",

        calories: currentMealNutrition.calories * Number(servingsInput.value),
        protein: currentMealNutrition.protein * Number(servingsInput.value),
        carbs: currentMealNutrition.carbs * Number(servingsInput.value),
        fat: currentMealNutrition.fat * Number(servingsInput.value),
        fiber: (currentMealNutrition.fiber || 0) * Number(servingsInput.value),
        sugar: (currentMealNutrition.sugar || 0) * Number(servingsInput.value),
        date: new Date().toISOString(),
        type: "meal"
        
    };


    foodLog.push(mealToLog);
    localStorage.setItem(
    "foodLog",
    JSON.stringify(foodLog)
    );
    displayFoodLog();


    Swal.fire({
        title: "Added!",
        text: "Meal added to your food log",
        icon: "success",
        toast: true,
        position: "bottom-end",
        showConfirmButton: false,
        timer: 2000
    });


    mealLogModal.classList.add("hidden");
    mealLogModal.classList.remove("flex");

});

function updateWeeklyStats() {

    let totalCalories = 0;

    for (let i = 0; i < foodLog.length; i++) {
        totalCalories += Number(foodLog[i].calories) || 0;
    }


    let average = Math.round(totalCalories / 7);


    weeklyAverage.textContent = `${average} kcal`;

    weeklyItems.textContent = `${foodLog.length} items`;


    let goalDays = 0;
    let days = [];


    for (let i = 0; i < foodLog.length; i++) {

        let day = new Date(foodLog[i].date).toDateString();

        if (!days.includes(day)) {
            days.push(day);
        }

    }


    for (let i = 0; i < days.length; i++) {

        let dayCalories = 0;


        for (let j = 0; j < foodLog.length; j++) {

            if (
                new Date(foodLog[j].date).toDateString() === days[i]
            ) {
                dayCalories += Number(foodLog[j].calories) || 0;
            }

        }


        if (dayCalories >= 1800 && dayCalories <= 2200) {
            goalDays++;
        }

    }


    daysOnGoal.textContent = `${goalDays} / 7`;

}
function updateWeeklyOverview() {

    weeklyChart.innerHTML = "";

    let days = [
        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"
    ];


    let today = new Date();
    let currentDay = today.getDay();


    for (let i = 0; i < 7; i++) {

        let date = new Date();

        date.setDate(
            today.getDate() - (currentDay - i)
        );


        let dayCalories = 0;
        let itemsCount = 0;


        for (let j = 0; j < foodLog.length; j++) {

            let itemDate = new Date(foodLog[j].date);


            if (
                itemDate.toDateString() === date.toDateString()
            ) {

                dayCalories += Number(foodLog[j].calories) || 0;
                itemsCount++;

            }

        }


        let active = i === currentDay;


        weeklyChart.innerHTML += `

        <div class="
            text-center p-4 rounded-2xl
            ${active ? "bg-indigo-100" : ""}
        ">

            <p class="text-gray-500 text-sm font-medium">
                ${days[i]}
            </p>


            <p class="text-gray-900 font-bold mt-1">
                ${date.getDate()}
            </p>


            <p class="
                mt-6 text-2xl font-bold
                ${dayCalories > 0 ? "text-emerald-600" : "text-gray-300"}
            ">
                ${dayCalories}
            </p>


            <p class="
                text-sm
                ${dayCalories > 0 ? "text-emerald-600" : "text-gray-300"}
            ">
                kcal
            </p>


            <p class="text-xs text-gray-400 mt-2">
                ${itemsCount} items
            </p>


        </div>

        `;

    }

}



showMealsPage();
setActiveNav(mealsNav);

setFoodLogDate();

displayFoodLog();

getMeals();
