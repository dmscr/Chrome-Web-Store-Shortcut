chrome.action.onClicked.addListener((tab) => {
  // Opens the Chrome Web Store in a new tab
  chrome.tabs.create({ url: 'https://chromewebstore.google.com/' });
});