// 1. store the style element, can remove it later.
let reactiveReaderStyleElement = null;

// 2. Function to ENABLE the reactive reader styles
function enableReactiveReader(chosenFont = "'cursive', sans-erif") {
    if (!document.getElementById('open-dyslexic-font')) {
        const link = document.createElement('link');
        link.id = 'open-dyslexic-font';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=OpenDyslexic&display=swap';
        document.head.appendChild(link);
    }
    // Check if the style element already exists to avoid duplicates
    if (reactiveReaderStyleElement) {
        return; // If it's already on, do nothing
    }

    // Create a new <style> HTML element
    reactiveReaderStyleElement = document.createElement('style');
    reactiveReaderStyleElement.id = 'reactive-reader-styles'; // Give it an ID, can find it later

    // CSS rules that will make the page more readable
        const css = `
        /* Target almost all text elements more aggressively */
        body, p, h1, h2, h3, h4, h5, h6, div, span, a, li, td, article, section, input, textarea {
            font-family: ${chosenFont} !important;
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

    // Puts the CSS rules into the style element
    reactiveReaderStyleElement.textContent = css;

    document.head.appendChild(reactiveReaderStyleElement);
    console.log("Reactive Reader ENABLED!");
}

// 3. Function to DISABLE the reactive reader styles
function disableReactiveReader() {
    // Check if style element exists
    if (reactiveReaderStyleElement) {
        // If it does, remove it from the <head>
        reactiveReaderStyleElement.remove();
        reactiveReaderStyleElement = null; // Reset the variable
        console.log("Reactive Reader DISABLED!");
    }
}

// 4. Listen for messages from popup.js
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    console.log("Message received:", request.action);

    if (request.action === "enable") {
        enableReactiveReader();
    }
    if (request.action === "disable") {
        disableReactiveReader();
    }
     //Handle the changeFont action
    if (request.action === "changeFont") {
        changeReactiveReaderFont(request.font);
    }
});

// 5. Function to CHANGE the font on the fly
function changeReactiveReaderFont(newFont) {
    // First, disable the current styles
    disableReactiveReader();
    // Then, re-enable them with the new font
    enableReactiveReader(newFont);
}