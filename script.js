const popUp = document.querySelector('.pop-up-recipe');
const popImage = document.querySelector('.recipe-image');
const closePop = document.querySelector('.close-btn');
const searchBtn = document.getElementById('search-btn');
const searchInput = document.querySelector('.search-input');
const recipeGrid = document.querySelector('.recipe-result-container');
const form = document.querySelector('.form');
const randomBtn = document.querySelector('.random-recipe-btn');
const URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
const RANDOM_URL = "https://www.themealdb.com/api/json/v1/1/random.php";
document.addEventListener('DOMContentLoaded', () => {

    // submit button(Prevent Default)

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchTerm = searchInput.value.trim();
        if (searchTerm)
            getMeal(searchTerm);
    })

    // random recipe

    randomBtn.addEventListener('click', () => {
        randomRecipe();
    })

    // Get meal 

    const getMeal = async (text) => {
        try {
            const response = await fetch(`${URL}${text}`);
            if (!response.ok) {
                throw new Error("Network Error");
            }
            const data = await response.json();
            showRecipe(data);
        }
        catch (error) {
            console.log("Error Message: ", error.message);
        }
    }

    // Random Recipe

    const randomRecipe = async () => {
        try {
            const response = await fetch(RANDOM_URL);
            if (!response.ok) {
                throw new Error("Network Error");
            }
            const data = await response.json();
            showRecipe(data);
            console.log(data);
        }
        catch (error) {
            console.log("Error Message: ", error.message);
        }
    }

    // Show Recipe

    const showRecipe = (query) => {

        // Reset grid
        recipeGrid.innerHTML = "";

        if (!query || !query.meals) {
            recipeGrid.innerHTML = "<p>No recipe found.</p>";
            return;
        }
        const recipeDiv = document.createElement("div");
        recipeDiv.classList.add('recipe-item');
        const food = query.meals[0].strMeal;
        const foodImage = query.meals[0].strMealThumb;
        recipeDiv.innerHTML = `
        <div class="recipe-image">
                    <img src="${foodImage}" alt="food">
                    </div>
                <div class="recipe-content">
                    <h3 class="recipe-name">${food}</h3>
                </div>`
        recipeGrid.appendChild(recipeDiv);
        const imageDiv = recipeDiv.querySelector('.recipe-image img');
        imageDiv.addEventListener('click', () => {
            popUp.classList.remove('hidden');
            modal(query);
        });
    }



    const modal = (text) => {

        // Reset popup
        popUp.innerHTML = "";
        const meal = text.meals[0];

        const modalDiv = document.createElement("div");
        modalDiv.classList.add('pop-up-modal');
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ing = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if (ing && ing.trim()) {
                ingredients.push(`${measure ? measure.trim() + " " : ""}${ing.trim()}`);
            }
        }
        const ingredientsList = ingredients
            .map(item => `<li>${item}</li>`) 
            .join("");
        modalDiv.innerHTML = `
                <button class="close-btn"><i class="fa-solid fa-plus"></i></button>
            <div class="pop-up-container">
                <h1>${text.meals[0].strMeal}</h1>
                <img src="${text.meals[0].strMealThumb}" alt="">
                <h3>Catagory: ${text.meals[0].strCategory}</h3>
                <h3>Origin: ${text.meals[0].strArea}</h3>
                <h3>Ingredients</h3>
                <ul>
                    ${ingredientsList}
                </ul>
                <h3>Instruction</h3>
                <p>${text.meals[0].strInstructions}</p>
                    <h3>Video Recipe</h3>
                    <div class="video-wrapper">
                        <a href="${text.meals[0].strYoutube}">Watch on youtube</a>
                    </div>
        </div>`
        popUp.appendChild(modalDiv);

        const closeBtn = modalDiv.querySelector('.close-btn');
        closeBtn.addEventListener('click', () => {
            popUp.classList.add('hidden');
            popUp.innerHTML = ""; 
        })
    }

})
