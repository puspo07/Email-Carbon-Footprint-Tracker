// popup.js
document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.local.get(["emailCount"], (data) => {
        const emailCount = data.emailCount || 0;
        const avgEmailKB = 75; // average email size
        const storageGB = (emailCount * avgEmailKB) / 1e6; // GB

        const energyKWh = storageGB * 0.05; // energy per GB-year
        const co2g = energyKWh * 300; // g CO2 per kWh

        document.getElementById("emailCount").textContent = emailCount;
        document.getElementById("storage").textContent = storageGB.toFixed(4);
        document.getElementById("energy").textContent = energyKWh.toFixed(4);
        document.getElementById("co2").textContent = co2g.toFixed(2);
    });
});
