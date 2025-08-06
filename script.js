const statusEl = document.getElementById("status");

fetch("https://api.mcsrvstat.us/2/Actionlabs1.aternos.me")
  .then(response => response.json())
  .then(data => {
    if (data.online) {
      statusEl.textContent = "🟢 Online";
      statusEl.style.color = "lime";
    } else {
      statusEl.textContent = "🔴 Offline";
      statusEl.style.color = "red";
    }
  })
  .catch(error => {
    statusEl.textContent = "⚠️ Erro ao verificar";
    statusEl.style.color = "orange";
    console.error("Erro:", error);
  });
