let searchInput = document.querySelector(`#searchInput`);
let userSelect = document.querySelector(`#userSelect`);
let dataFlow = document.querySelector(`#dataFlow`);


(function () {
   const recipeList = [
  "apple", "apricot", "arepas", "artichoke", "asparagus", "avocado", "bacon", "banana", "basil", "bbq", "bean", "beef", "beetroot", "blackberry", "blackcurrant", "blueberry", "boysenberry", "broccoli", "brussel sprouts", "bunny chow", "cabbage", "cake", "carrot", "cauliflower", "celery", "cheese", "champ", "cherry", "chicken", "chickpea", "chili", "chips", "chocolate", "cinnamon", "coconut", "coriander", "corn", "crab", "croissant", "cucumber", "curry", "dill",
  "donuts", "duck", "fajitas", "fig", "fish", "fries", "garlic", "goat", "grape", "grapefruit", "green bean", "green pepper", "ham", "hamburger", "hummus", "ice cream", "kebab", "ketchup", "kiwifruit", "lamb", "lasagna", "leek", "lemon", "lentil", "lettuce", "lime", "lobster", "lychee", "mandarin", "mango", "maple syrup", "marzipan", "masala", "melon", "mushrooms", "nectarine", "onion", "orange", "oregano", "paella", "papaya",
  "parma ham", "parsley", "pasta", "passion fruit", "peach", "pear", "peas", "pepperoni", "pie", "pierogi", "pineapple", "pizza", "plum", "poke", "popcorn", "pork", "potato", "poutine", "pudding", "pumpkin", "pomegranate", "quince", "radish", "raspberry", "red pepper", "rendang", "ribs", "rosemary", "saffron", "salad", "salami", "sausage", "seafood", "som tam", "steak", "strawberry", "sushi", "sweet potato", "tacos", "toast", "tofu", "tomato", "turkey", "watermelon", "zucchini"
];
let selectionList=`<option value=""></option>`;
for (const option of recipeList) {
    selectionList+=`<option value="${option}">${option}</option>`;
};
userSelect.innerHTML=selectionList;
})();

async function getRecipes(searchTerm=`pizza`) {
    try{
        let response = await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${searchTerm}`);
        response=await response.json();
        displayRecipes(response.data.recipes);
        console.log(response.data.recipes);
    }catch(error){
        console.log(`error:${error}`);
    }
    }
    getRecipes();
    function displayRecipes(arrayOfRecipes) {
    let contentContainer = ``;
    for (let recipe of arrayOfRecipes) {
        contentContainer += `
            <div class="col-md-3 col-sm-6">
                <div class="inner">
                    <img src="${recipe.image_url}" alt="${recipe.title}" class="w-100" style="height: 250px";>
                    <h2>${recipe.title}</h2>
                    <p>${recipe.publisher}</p>
                </div>
            </div>
        `;
    }
    dataFlow.innerHTML = contentContainer;
}
searchInput.addEventListener("input",function(e){
    getRecipes(e.target.value.toLowerCase());
});
userSelect.addEventListener("change",function(e) {
    getRecipes(e.target.value.toLowerCase());
});
