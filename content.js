// content.js - The muscle that changes the webpage

// 1. We'll store the style element we create so we can remove it later.
let reactiveReaderStyleElement = null;

// 2. Function to ENABLE the reactive reader styles
function enableReactiveReader() {
    // Check if the style element already exists to avoid duplicates
    if (reactiveReaderStyleElement) {
        return; // If it's already on, do nothing
    }

    // Create a new <style> HTML element
    reactiveReaderStyleElement = document.createElement('style');
    reactiveReaderStyleElement.id = 'reactive-reader-styles'; // Give it an ID so we can find it later

    // Define the CSS rules that will make the page more readable
    // This is where the magic happens!
    const css = `
        /* Change the font for most text elements */
        body, p, div, li, article, span {
            font-family: "Comic Sans MS", "OpenDyslexic", "Arial", sans-serif !important;
            line-height: 1.8 !important; /* More space between lines */
            letter-spacing: 0.07em !important; /* More space between letters */
            word-spacing: 0.2em !important;  /* More space between words */
            color: #333 !important; /* A softer, less harsh black than pure #000 */
        }

        /* Add a subtle background color to reduce glare */
        body {
            background-color: rgba(255, 228, 225, 0.4) !important; /* Light peach overlay */
        }

        /* Make text containers a bit narrower for easier reading */
        p, li, div {
            max-width: 70ch !important; /* A good measure for line length */
        }
    `;

    // Put the CSS rules into the style element
    reactiveReaderStyleElement.textContent = css;

    // Add the style element to the document's <head>
    document.head.appendChild(reactiveReaderStyleElement);
    console.log("Reactive Reader ENABLED!");
}

// 3. Function to DISABLE the reactive reader styles
function disableReactiveReader() {
    // Check if our style element exists
    if (reactiveReaderStyleElement) {
        // If it does, remove it from the <head>
        reactiveReaderStyleElement.remove();
        reactiveReaderStyleElement = null; // Reset the variable
        console.log("Reactive Reader DISABLED!");
    }
}

// 4. Listen for messages from popup.js (This part stays the same, but the actions change!)
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    console.log("Message received:", request.action); // Helpful for debugging

    if (request.action === "enable") {
        enableReactiveReader();
    }
    if (request.action === "disable") {
        disableReactiveReader();
    }
});