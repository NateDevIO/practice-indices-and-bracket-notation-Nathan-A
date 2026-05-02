// Task 1 — Create the order arrays
const drinks = ["Latte", "Tea", "Espresso"];
const pastries = ["Croissant", "Muffin", "Bagel"];

// Task 2 — Log counts using .length
console.log("Number of drinks:", drinks.length);
console.log("Number of pastries:", pastries.length);

// Task 3 — Access orders with bracket notation (3 hardcoded combos)
console.log("First drink, last pastry:", drinks[0], pastries[pastries.length - 1]);
console.log("Second drink, first pastry:", drinks[1], pastries[0]);
console.log("Last drink, second pastry:", drinks[drinks.length - 1], pastries[1]);

// Task 4 — Access orders dynamically with variables
let drinkIndex = 0;
let pastryIndex = 2;
console.log("Selected drink:", drinks[drinkIndex]);
console.log("Selected pastry:", pastries[pastryIndex]);

// Task 5 — Loop logging every drink using .length
for (let i = 0; i < drinks.length; i++) {
  console.log(`Drink ${i + 1}: ${drinks[i]}`);
}

// Task 6 — Add a new order and re-track length
drinks.push("flat white");
console.log("Updated number of drinks:", drinks.length);
let newDrinkIndex = drinks.length - 1;
console.log("Newly added drink:", drinks[newDrinkIndex]);
