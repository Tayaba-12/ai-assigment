function updateTime() {
  const now = new Date();
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short'
  };
  const formattedTime = now.toLocaleString('en-US', options);
  document.getElementById("current-time").textContent = formattedTime;
}

// Update the time every second
setInterval(updateTime, 1000);
updateTime();
