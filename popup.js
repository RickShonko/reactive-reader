// popup.js 

const enableButton = document.getElementById('enableBtn');
const disableButton = document.getElementById('disableBtn');
const statusDisplay = document.getElementById('status');
const statusText = document.getElementById('statusText');
const fontSelector = document.getElementById('fontSelector');

// A simple key for storage.use the current tab's ID to store its state.
let currentTabId = null;

// Function to update the popup's UI based on the current state (isEnabled)
function updatePopupUI(isEnabled) {
  if (isEnabled) {
    enableButton.disabled = true;
    disableButton.disabled = false;
    statusDisplay.textContent = 'On';
    statusDisplay.style.color = '#4CAF50'; //on
  } else {
    enableButton.disabled = false;
    disableButton.disabled = true;
    statusDisplay.textContent = 'Off';
    statusDisplay.style.color = '#e74c3c'; //  'Off'
  }
}

// 1. First, get the current active tab
chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
  currentTabId = tabs[0].id; // Store the current tab ID

  try {
    // 2. Try to get the state for THIS specific tab from storage
    const data = await chrome.storage.session.get([currentTabId.toString()]);
    const isCurrentlyEnabled = data[currentTabId] === true;

    const savedSettings = await chrome.storage.sync.get(['chosenFont']);
    const chosenFont = savedSettings.chosenFont || "'Comic Sans MS', cursive, sans-serif";
    fontSelector.value = chosenFont;

    // 3. Update the UI with the retrieved state
    updatePopupUI(isCurrentlyEnabled);

  } catch (error) {
    // If anything fails (e.g., no state stored), assume it's disabled
    console.log("Couldn't get state, defaulting to Off.", error);
    updatePopupUI(false);
  }
});

// 4. Listen for a click on the "Enable" button
enableButton.addEventListener('click', async () => {
  // Send the message to the content script to ENABLE
  chrome.tabs.sendMessage(currentTabId, { action: "enable" });
  // Save the state for this tab: ON
  await chrome.storage.session.set({ [currentTabId]: true });
  // Update the UI to reflect the new state
  updatePopupUI(true);
});

// 5. Listen for a click on the "Disable" button
disableButton.addEventListener('click', async () => {
  // Send the message to the content script to DISABLE
  chrome.tabs.sendMessage(currentTabId, { action: "disable" });
  // Save the state for this tab: OFF
  await chrome.storage.session.set({ [currentTabId]: false });
  // Update the UI to reflect the new state
  updatePopupUI(false);
});

// Listen for font selection changes
fontSelector.addEventListener('change', async () => {
  // Save the chosen font to sync storage
  await chrome.storage.sync.set({ chosenFont: fontSelector.value });
  // If the extension is already enabled on this tab, apply the new font immediately
  chrome.tabs.sendMessage(currentTabId, { action: "changeFont", font: fontSelector.value });
});