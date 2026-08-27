# NextGen Productivity Dashboard

A sleek, glassmorphism-style productivity dashboard that combines a live clock, daily motivational quotes, a smart task manager with time-based alarms, and movie search — all in one beautifully designed interface.

## Features

- **Live Digital Clock & Date** — updates in real time every second
- **Rotating Motivational Quotes** — changes automatically every 5 seconds
- **Task Manager** — add tasks with a specific time, mark them complete, or delete them
- **Task Alarms** — get a sound + popup reminder when a task's scheduled time arrives
- **Movie Search** — search movies live using the OMDb API, with poster previews in a dropdown
- **Completion Celebration** — a congratulatory message appears when all tasks are completed
- **Persistent Storage** — tasks are saved in the browser using `localStorage`, so they remain after refresh
- **Glassmorphism UI** — frosted-glass panels with animated background orbs for a modern aesthetic

## 🛠️ Built With

- **HTML5**
- **CSS3** (glassmorphism, animations, custom scrollbar styling)
- **JavaScript (Vanilla JS)**
- **[OMDb API](https://www.omdbapi.com/)** — for movie search functionality
- **Google Fonts** — Poppins

## Project Structure# NextGen Productivity Dashboard
nextgen-productivity-dashboard/
├── index.html
├── style.css
├── script.js
└── README.md



## 🚀 How to Run

1. Clone the repository:
```bash
   git clone https://github.com/<your-username>/nextgen-productivity-dashboard.git
```
2. Open the folder and simply open `index.html` in your browser — no build tools or installation required.

##  API Key Setup

This project uses the OMDb API for movie search. To use your own key:
1. Get a free API key from [omdbapi.com](https://www.omdbapi.com/apikey.aspx)
2. Open `script.js` and replace the value here:
```javascript
   const CONFIG = {
       API_KEY: 'YOUR_API_KEY_HERE',
       BASE_URL: 'https://www.omdbapi.com/'
   };
```

##  Preview

*(Add a screenshot of your app here once uploaded — just drag an image into your GitHub README editor)*

##  Author

**Kunti Sarki**
Computer Science Student
🔗 [GitHub](https://github.com/kuntisarki501-netizen)

## About

Built as a personal project to practice front-end development, API integration, and UI design with a modern glassmorphism aesthetic.
