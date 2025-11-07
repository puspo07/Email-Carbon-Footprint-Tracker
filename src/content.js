// content_script.js
(function scanEmails() {
    // Select all visible email rows (Gmail example, adjust if needed)
    const emailRows = document.querySelectorAll("tr.zA"); 
    const emailCount = emailRows.length;

    // Store the email count in Chrome storage
    chrome.storage.local.set({ emailCount: emailCount }, () => {
        console.log(`Email Carbon Tracker: ${emailCount} emails detected`);
    });

    // Repeat every 10 seconds
    setTimeout(scanEmails, 10000);
})();
