
// =====================================
// HAPPYBLOOM 🌸
// Offline Happiness and Quote Library
// =====================================

// 1. QUOTE COLLECTION

const quoteCategories = {

    happiness: {
        title: "🌸 Happiness",
        quotes: [
            "Every day holds a little something beautiful. 🌸",
            "Let your smile be the sunshine of your day. ☀️",
            "Happiness lives in little moments. 💗",
            "You deserve a day filled with beautiful surprises. 🌷",
            "Find a reason to smile in ordinary moments.",
            "A happy heart makes an ordinary day special.",
            "Collect moments, not worries. 🌈",
            "Let today bloom with happiness. 🌼",
            "There is always something beautiful to notice.",
            "Make room for little moments of joy."
        ]
    },

    selfLove: {
        title: "💗 Self-Love",
        quotes: [
            "I am enough just as I am.",
            "I deserve kindness, especially from myself.",
            "I am proud of how far I have come.",
            "I am learning to believe in myself.",
            "My uniqueness is my strength. 🦋",
            "I deserve love, respect and happiness.",
            "I can be gentle with myself.",
            "I am worthy of beautiful things.",
            "I choose to appreciate myself.",
            "I am growing into a wonderful person."
        ]
    },

    motivation: {
        title: "☀️ Motivation",
        quotes: [
            "Dream big and take one little step today.",
            "Every expert was once a beginner.",
            "Your efforts matter, even when progress is slow.",
            "Believe in your ability to learn.",
            "Small steps create big changes.",
            "You can learn something new every day.",
            "Keep going at your own pace.",
            "Your dreams deserve your attention.",
            "Every new morning brings a fresh opportunity.",
            "Never stop discovering what you can do."
        ]
    },

    growth: {
        title: "🦋 Life & Growth",
        quotes: [
            "Life is a collection of little beautiful moments.",
            "Bloom at your own pace. 🌷",
            "Every season teaches us something new.",
            "Growing takes time, and that is okay.",
            "Life becomes beautiful when we notice the little things.",
            "Every day is another page in your story.",
            "Allow yourself to learn and grow.",
            "New beginnings can start on ordinary days.",
            "Enjoy the journey, not just the destination.",
            "Your story is still being written."
        ]
    },

    kindness: {
        title: "🌻 Kindness",
        quotes: [
            "A little kindness can brighten someone's day.",
            "Be the reason someone smiles today.",
            "Kind words can make a big difference.",
            "Friendship makes beautiful memories.",
            "Share happiness wherever you go.",
            "A caring heart makes the world warmer.",
            "Listen with kindness and speak with love.",
            "Little acts of kindness matter.",
            "Make someone feel appreciated today.",
            "The world needs more gentle hearts."
        ]
    },

    peace: {
        title: "🌈 Peace & Gratitude",
        quotes: [
            "Take a breath and enjoy this moment.",
            "There is beauty in slowing down.",
            "Be thankful for the little things.",
            "A peaceful mind is a beautiful treasure.",
            "You don't have to rush every moment.",
            "Notice three beautiful things around you.",
            "Let go of what you cannot control.",
            "Today is a good day to begin again.",
            "Give yourself permission to rest.",
            "There is something to appreciate in every day."
        ]
    }

};


// 2. GET HTML ELEMENTS

const dailyQuote = document.getElementById("dailyQuote");
const categoryTitle = document.getElementById("categoryTitle");
const newQuoteButton = document.getElementById("newQuote");
const favoriteButton = document.getElementById("favoriteButton");
const favoriteMessage = document.getElementById("favoriteMessage");
const favoritesList = document.getElementById("favoritesList");

const categoryButtons = document.querySelectorAll(
    ".category-card"
);


// 3. APP VARIABLES

let selectedCategory = "happiness";
let currentQuote = "";
let currentQuoteCategory = "happiness";


// 4. LOAD SAVED FAVOURITES

function loadFavorites() {

    try {
        return JSON.parse(
            localStorage.getItem("happyBloomFavorites")
        ) || [];
    } catch (error) {
        return [];
    }

}

let favorites = loadFavorites();


// 5. SAVE FAVOURITES ON THE DEVICE

function saveFavorites() {

    try {
        localStorage.setItem(
            "happyBloomFavorites",
            JSON.stringify(favorites)
        );

        return true;

    } catch (error) {
        favoriteMessage.textContent =
            "Unable to save. Check your browser storage.";

        return false;
    }

}


// 6. DISPLAY A QUOTE

function displayQuote(quote, category) {

    currentQuote = quote;
    currentQuoteCategory = category;

    dailyQuote.textContent = quote;

    favoriteMessage.textContent = "";

    updateFavoriteButton();

}


// 7. UPDATE FAVOURITE BUTTON

function updateFavoriteButton() {

    const alreadySaved = favorites.some(
        item => item.quote === currentQuote
    );

    favoriteButton.textContent = alreadySaved
        ? "♥ Saved"
        : "♡ Save";

}


// 8. SHOW A RANDOM QUOTE

function showNewQuote() {

    const quotes = quoteCategories[selectedCategory].quotes;

    if (quotes.length === 0) return;

    let randomIndex = Math.floor(
        Math.random() * quotes.length
    );

    // Avoid repeating the current quote when possible
    if (quotes.length > 1 && quotes[randomIndex] === currentQuote) {
        randomIndex = (randomIndex + 1) % quotes.length;
    }

    displayQuote(quotes[randomIndex], selectedCategory);

}


// 9. SELECT A QUOTE CATEGORY

function selectCategory(category) {

    if (!quoteCategories[category]) return;

    selectedCategory = category;

    categoryTitle.textContent =
        quoteCategories[category].title;

    categoryButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === category
        );

    });

    showNewQuote();

}


// 10. SAVE OR REMOVE A FAVOURITE

favoriteButton.addEventListener("click", function() {

    const index = favorites.findIndex(
        item => item.quote === currentQuote
    );

    if (index !== -1) {

        favorites.splice(index, 1);
        favoriteMessage.textContent =
            "Removed from your favourites.";

    } else {

        favorites.push({
            quote: currentQuote,
            category: currentQuoteCategory
        });

        favoriteMessage.textContent =
            "Saved with love! 💗";

    }

    if (!saveFavorites()) {
        if (index !== -1) {
            favorites.push({
                quote: currentQuote,
                category: currentQuoteCategory
            });
        } else {
            favorites.pop();
        }
        return;
    }

    updateFavoriteButton();
    displayFavorites();

});


// 11. DISPLAY ALL FAVOURITES

function displayFavorites() {

    favoritesList.replaceChildren();

    if (favorites.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-message";
        empty.textContent =
            "Your favourite thoughts will appear here. 💗";

        favoritesList.appendChild(empty);

        return;
    }

    favorites.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "favorite-item";

        const quoteText = document.createElement("p");
        quoteText.textContent = item.quote;

        const categoryText = document.createElement("small");
        categoryText.textContent =
            quoteCategories[item.category]?.title || "Happy Thought";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove ♡";

        removeButton.addEventListener("click", function() {

            favorites.splice(index, 1);

            if (saveFavorites()) {
                displayFavorites();
                updateFavoriteButton();
            }

        });

        card.appendChild(quoteText);
        card.appendChild(categoryText);
        card.appendChild(document.createElement("br"));
        card.appendChild(removeButton);

        favoritesList.appendChild(card);

    });

}


// 12. BUTTON EVENTS

newQuoteButton.addEventListener(
    "click",
    showNewQuote
);

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        selectCategory(this.dataset.category);

    });

});


// 13. DAILY QUOTE

function showDailyQuote() {

    const today = new Date();

    const dayNumber = Math.floor(
        Date.UTC(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        ) / 86400000
    );

    const allQuotes = quoteCategories.happiness.quotes;

    const quoteIndex = dayNumber % allQuotes.length;

    displayQuote(
        allQuotes[quoteIndex],
        "happiness"
    );

}


// 14. START HAPPYBLOOM

showDailyQuote();

displayFavorites();

console.log("HappyBloom is ready! 🌸");
