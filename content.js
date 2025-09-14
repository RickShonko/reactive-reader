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
        /* Target almost all text elements more aggressively */
        body, p, h1, h2, h3, h4, h5, h6, div, span, a, li, td, article, section, input, textarea {
            font-family: "Comic Sans MS", "OpenDyslexic", Arial, sans-serif !important;
            line-height: 1.7 !important;
            letter-spacing: 0.05em !important;
            word-spacing: 0.1em !important;
            color: #333333 !important; /* Softer dark gray */
        }

        /* Specifically target code and pre-formatted text to LEAVE IT ALONE */
        code, pre, tt {
            font-family: monospace !important;
            line-height: 1.2 !important;
            letter-spacing: 0 !important;
            word-spacing: 0 !important;
            all: unset !important; /* This resets any of our other rules for these elements */
        }

        /* Apply a background overlay. Using a ::before pseudo-element is more reliable. */
        body::before {
            content: "";
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background-color: rgba(255, 248, 225, 0.3) !important; /* Light yellow tint - often better than peach for readability */
            pointer-events: none; /* Lets you click through the overlay! CRITICAL! */
            z-index: 9999; /* Make sure it's on top */
        }

        /* Improve readability of text blocks */
        p, li, article, div {
            max-width: 70ch !important;
        }

        /* Fix potential issues with input fields */
        input, textarea {
            background-color: #f8f8f8 !important;
            border: 1px solid #ccc !important;
            padding: 5px !important;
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