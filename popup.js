const factEl = document.getElementById("fact");
const button = document.getElementById("getFactBtn");

button.addEventListener("click", async () => {
  factEl.textContent = "Loading...";

  try {
    const response = await fetch("https://uselessfacts.jsph.pl/random.json?language=en");

    if (response.status === 429) {
      factEl.textContent = "You exceeded the daily limit! Try again later.";
      return;
    }

    if (!response.ok) {
      factEl.textContent = `Error: ${response.status} ${response.statusText}`;
      return;
    }

    const data = await response.json();
    factEl.textContent = data.text;
  } catch (err) {
    factEl.textContent = "Failed to fetch fact. Try again!";
    console.error(err);
  }
});