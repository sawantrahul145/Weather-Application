// Rain animation
function createRain() {
  const rainContainer = document.querySelector('.rain');
  const rainDensity = 100;
  
  for (let i = 0; i < rainDensity; i++) {
    const drop = document.createElement('div');
    drop.className = 'drop';
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.animationDuration = `${0.5 + Math.random() * 1}s`;
    drop.style.animationDelay = `${Math.random() * 2}s`;
    drop.style.height = `${10 + Math.random() * 20}px`;
    drop.style.opacity = `${0.1 + Math.random() * 0.5}`;
    rainContainer.appendChild(drop);
  }
}

// Clock and season
function updateClockAndSeason() {
  const now = new Date();
  const clock = document.getElementById("clock");
  const date = document.getElementById("date");
  const season = document.getElementById("season");

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  clock.textContent = `${hours}:${minutes}:${seconds}`;

  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();
  date.textContent = `${day}/${month}/${year}`;

  // Determine Season
  const monthNum = now.getMonth() + 1;
  let seasonText = "Unknown";
  if ([12, 1, 2].includes(monthNum)) seasonText = "❄️ Winter";
  else if ([3, 4, 5].includes(monthNum)) seasonText = "🌸 Spring";
  else if ([6, 7, 8].includes(monthNum)) seasonText = "☀️ Summer";
  else if ([9, 10, 11].includes(monthNum)) seasonText = "🍁 Autumn";
  season.textContent = `Season: ${seasonText}`;
}

// Toggle Dark Mode
function toggleDarkMode() {
  const body = document.body;
  const toggle = document.getElementById('dark-mode-toggle');
  const rain = document.querySelector('.rain');
  
  if (toggle.checked) {
    body.classList.add('dark-mode');
    rain.style.display = 'block';
    // Load the rain effect styles
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'style1.css';
    link.id = 'rain-style';
    document.head.appendChild(link);
  } else {
    body.classList.remove('dark-mode');
    rain.style.display = 'none';
    // Remove the rain effect styles
    const rainStyle = document.getElementById('rain-style');
    if (rainStyle) {
      rainStyle.remove();
    }
  }
  
  // Save preference to localStorage
  localStorage.setItem('darkMode', toggle.checked);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  createRain();
  updateClockAndSeason();
  setInterval(updateClockAndSeason, 1000);
  
  // Set up dark mode toggle
  const toggle = document.getElementById('dark-mode-toggle');
  if (toggle) {
    // Load saved preference
    const darkMode = localStorage.getItem('darkMode') === 'true';
    toggle.checked = darkMode;
    if (darkMode) {
      toggleDarkMode();
    } else {
      document.querySelector('.rain').style.display = 'none';
    }
    
    // Add event listener
    toggle.addEventListener('change', toggleDarkMode);
  }
});