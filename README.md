# Email Carbon Footprint Tracker

## Overview
The **Email Carbon Footprint Tracker** is a Chrome browser extension that estimates the carbon emissions caused by your email usage. It calculates emissions based on visible emails in your inbox, including storage and transmission energy consumption, and displays analytics on a simple dashboard.  

This project aims to raise awareness about digital sustainability and encourages users to adopt eco-friendly email habits.

---

## Features
- Scans the loaded inbox page to count visible emails (no authentication required).  
- Estimates storage usage, energy consumption, and CO₂ emissions.  
- Displays results in a popup dashboard with clear metrics.  
- Lightweight and simple; runs entirely in the browser.  

---

## Installation
1. Clone or download this repository.  
2. Open Chrome and go to `chrome://extensions/`.  
3. Enable **Developer mode** (top-right).  
4. Click **Load unpacked** and select the project folder `EmailCarbonTracker/`.  
5. The extension icon will appear in your toolbar. Click it to see your carbon footprint dashboard.

---


---

## Usage
1. Navigate to your Gmail inbox (or any email client page you target).  
2. Click the extension icon in Chrome.  
3. The popup will show:
   - Total Emails  
   - Estimated Storage (GB)  
   - Energy Consumption (kWh/year)  
   - CO₂ Emission (g/year)  

> The extension updates the email count every 10 seconds to include newly loaded emails.

---

## Methodology
- Each email is assumed to be **75 KB**.  
- Storage energy usage is **0.05 kWh per GB per year**.  
- Carbon emission factor: **300 g CO₂ per kWh**.  
- CO₂ is calculated as:


This approach provides a **rough estimate** for awareness purposes.

---

## Future Improvements
- Support multiple email services (Outlook, Yahoo, etc.)  
- Include email attachments size estimation  
- Add interactive charts for CO₂ breakdown  
- Real-time analytics with notifications for high emissions  

---

## License
This project is for educational purposes. Free to use and modify.



