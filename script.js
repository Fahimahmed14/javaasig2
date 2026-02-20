const mealsContainer = document.getElementById("meals");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const notFound = document.getElementById("notFound");
const modal = document.getElementById("mealModal");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModalBtn");


searchInput.addEventListener("focus", () => {
    fetchMeals("");
});

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    fetchMeals(query);
});

function fetchMeals(query) {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    .then(res => res.json())
    .then(data => {
        mealsContainer.innerHTML = "";
        notFound.innerHTML = "";

        if (data.meals) {
            data.meals.forEach(meal => {
                const card = document.createElement("div");
                card.classList.add("card");

                card.innerHTML = `
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <h3>${meal.strMeal}</h3>
                    <button onclick="showDetails('${meal.idMeal}')">Details</button>
                `;
                mealsContainer.appendChild(card);
            });
        } else {
            notFound.innerHTML = "<p class='not-found'>Meal Not Found</p>";
        }
    })
 
}


function showDetails(id) {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => {
        const meal = data.meals[0];

        modalContent.innerHTML = `
            <h2>${meal.strMeal}</h2>
            <img src="${meal.strMealThumb}">
            <p><strong>Category:</strong> ${meal.strCategory}</p>
            <p><strong>Area:</strong> ${meal.strArea}</p>
            <p><strong>Instructions:</strong><br>${meal.strInstructions}</p>
        `;

        modal.style.display = "block";
    });
}


closeModalBtn.addEventListener("click", () => {
    modal.style.display = "none";
});