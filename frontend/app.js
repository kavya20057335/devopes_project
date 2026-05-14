const messageElement = document.getElementById("message");
const refreshButton = document.getElementById("refreshBtn");

async function loadMessage() {
  try {
    const response = await fetch("/api/message");
    const data = await response.json();
    messageElement.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    messageElement.textContent = `Error: ${error.message}`;
  }
}

refreshButton.addEventListener("click", loadMessage);
