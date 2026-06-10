// 1. Select the action button element from the DOM
const btn = document.querySelector("button");

// 2. Add an event listener to dynamically load code on user interaction
btn.addEventListener("click", async function () {
    
    // Dynamically fetch and import the module chunk over the network
    let heavy = await import("./heavy.js");
    
    // Execute the specific named function exported from heavy.js
    heavy.veryHeavy();
});