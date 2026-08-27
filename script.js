// ==========================================
// 1. OMDb API CONFIGURATION
// ==========================================
const CONFIG = {
    API_KEY: 'cc96e9c4', // Your OMDB key
    BASE_URL: 'https://www.omdbapi.com/'
};

// ==========================================
// 2. DIGITAL CLOCK, DATE & QUOTES LOGIC
// ==========================================
function updateClock() {
    let now = new Date();
    let h = String(now.getHours()).padStart(2, "0");
    let m = String(now.getMinutes()).padStart(2, "0");
    let s = String(now.getSeconds()).padStart(2, "0");

    // Update the clock on screen
    document.getElementById("time").innerText = `${h}:${m}:${s}`;
    
    // Update Date
    document.getElementById("date").innerText = now.toDateString();

    // Check if any alarms match the current time
    checkAlarm(`${h}:${m}`);
}
setInterval(updateClock, 1000);

const quotes = [
    "Small steps every day lead to big results.",
    "You are closer than you think.",
    "Discipline today, freedom tomorrow.",
    "Progress, not perfection.",
    "Focus. Finish. Repeat.",
    "Your future self will thank you."
];
let quoteIndex = 0;

function changeQuote() {
    document.getElementById("quote").textContent = quotes[quoteIndex];
    quoteIndex = (quoteIndex + 1) % quotes.length;
}
setInterval(changeQuote, 5000);

function playAlarm() {
    let audio = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
    audio.play();
}

// ==========================================
// 3. API MODULE (OMDb Communication)
// ==========================================
const api = {
    async searchMovies(query) {
        try {
            const url = new URL(CONFIG.BASE_URL);
            url.searchParams.append('apikey', CONFIG.API_KEY);
            url.searchParams.append('s', query);
            url.searchParams.append('type', 'movie');
       
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
            
            const data = await response.json();
            if (data.Response === 'False') throw new Error(data.Error);
            
            return data.Search || [];
        } catch (error) {
            return []; 
        }
    },
    async searchWithFallback(query) {
        return await this.searchMovies(query);
    }
};

// ==========================================
// 4. TASK SYSTEM & STORAGE LOGIC
// ==========================================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function checkCompletion() {
    const messageEl = document.getElementById("completionMessage");
    if (tasks.length > 0 && tasks.every(task => task.completed)) {
        messageEl.textContent = "🎉 Yay! You completed everything. Proud of you!";
    } else {
        messageEl.textContent = "";
    }
}

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        
        // Add completion class to the li if the task is done
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span onclick="toggleComplete(${index})" style="cursor: pointer; flex: 1;">
                ${task.text} ⏰ ${task.time}
            </span>
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        `;

        list.appendChild(li);
    });

    checkCompletion();
}

function addTask() {
    let text = document.getElementById("taskInput").value.trim();
    let time = document.getElementById("timeInput").value;

    if (text === "" || time === "") {
        alert("Please enter both a task and a time.");
        return;
    }

    tasks.push({
        text: text,
        time: time,
        completed: false,
        alerted: false
    });

    // Clear inputs after adding
    document.getElementById("taskInput").value = "";
    document.getElementById("timeInput").value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// ==========================================
// 5. TOP MOVIE SEARCH LOGIC (Dropdown)
// ==========================================
const movieSearchInput = document.getElementById("movieSearchInput");
const movieDropdown = document.getElementById("movieDropdown");
let typingTimer; 

if (movieSearchInput && movieDropdown) {
    movieSearchInput.addEventListener("input", function() {
        clearTimeout(typingTimer);
        const query = movieSearchInput.value.trim();
        
        if (query.length < 3) {
            movieDropdown.style.display = "none";
            return;
        }

        typingTimer = setTimeout(async () => {
            const movies = await api.searchWithFallback(query);
            renderDropdown(movies);
        }, 500);
    });

    function renderDropdown(movies) {
        movieDropdown.innerHTML = ''; 

        if (movies.length === 0) {
            movieDropdown.style.display = "none";
            return;
        }

        movieDropdown.style.display = "block"; 

        movies.forEach(movie => {
            const div = document.createElement("div");
            div.className = "dropdown-item";
            
            const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/40x60?text=No+Img';
            
            div.innerHTML = `
                <img src="${posterUrl}" alt="${movie.Title}">
                <span>${movie.Title} (${movie.Year})</span>
            `;

            // When clicked, add to Task Input so user can set the alarm time!
            div.addEventListener("click", () => {
                document.getElementById("taskInput").value = `🍿 Watch: ${movie.Title}`;
                movieSearchInput.value = ""; // Clear the search bar
                movieDropdown.style.display = "none"; // Hide the dropdown
                document.getElementById("timeInput").focus(); // Prompt user to pick a time!
            });

            movieDropdown.appendChild(div);
        });
    }

    // Hide dropdown if user clicks anywhere else on the screen
    document.addEventListener("click", function(e) {
        if (!movieSearchInput.contains(e.target) && !movieDropdown.contains(e.target)) {
            movieDropdown.style.display = "none";
        }
    });
}

// ==========================================
// 6. CHECK ALARM LOGIC & INITIALIZATION
// ==========================================
function checkAlarm(currentTime) {
    tasks.forEach(task => {
        if (task.time === currentTime && !task.alerted && !task.completed) {
            playAlarm();
            alert("⏰ Reminder: " + task.text);
            task.alerted = true; // Prevents the alarm from looping continuously
            saveTasks();
        }
    });
}

// Initialize the app on load
renderTasks();
updateClock();
changeQuote();