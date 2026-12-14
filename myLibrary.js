
/*
=====================================
    PHOENIX CODE - PERSONAL LIBRARY
=====================================
*/

const myLibrary = {

    // =========================
    // MATH FUNCTIONS
    // =========================
    hahaha: async function() {
    const response = await fetch("https://icanhazdadjoke.com/", {
        headers: { "Accept": "text/plain" }
    });
    return await response.text();
},
    add: function(a, b) {
        return a + b;
    },

    multiply: function(a, b) {
        return a * b;
    },

    randomNumber: function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },


    // =========================
    // TEXT FUNCTIONS
    // =========================

    greet: function(name) {
        return `Hello, ${name}!`;
    },

    capitalize: function(text) {
        return text.charAt(0).toUpperCase() + text.slice(1);
    },

    reverseString: function(text) {
        return text.split("").reverse().join("");
    },


    // =========================
    // ARRAY FUNCTIONS
    // =========================

    getRandomItem: function(array) {
        return array[Math.floor(Math.random() * array.length)];
    },

    shuffle: function(array) {
        return [...array].sort(() => Math.random() - 0.5);
    },


    // =========================
    // API FUNCTIONS
    // =========================

    getDadJoke: async function() {
        const response = await fetch("https://icanhazdadjoke.com/", {
            headers: { "Accept": "text/plain" }
        });
        return await response.text();
    }

};


// Make library globally accessible
window.myLibrary = myLibrary;
