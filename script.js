function updateClock() {
  const clockElement = document.getElementById('clock');
  const now = new Date();
  
  let hours = now.getHours();
  let minutes = now.getMinutes();
  
  minutes = minutes < 10 ? '0' + minutes : minutes;
  
  const timeString = `${hours}:${minutes}`;
  clockElement.textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000);
