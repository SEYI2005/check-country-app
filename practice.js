const countriesContainer = document.querySelector(".countries");
const button = document.querySelector(".btn-country");
const buttonReload = document.querySelector(".btn-reload");
const error = document.querySelector(".error");

// Fetch and display country data
async function fetchData() {
  try {
    // Hide the original button and show reload
    button.style.display = "none";
    buttonReload.classList.remove("hide");

    // Prompt user for country
    const country = prompt("Enter a country:");
    if (!country) {
      error.classList.remove("hide");
      error.textContent = "Please Enter a Country";
      throw new Error("Country name is required");
    } else if (country.trim() === "") {
      error.classList.remove("hide");
      error.textContent = "Country name cannot be empty";
      throw new Error("Country name cannot be empty");
    } else if (country) {
      // Hide any previous error
      error.classList.add("hide");
      error.textContent = "";
      const url = `https://restcountries.com/v2/name/${country}`;
      const response = await fetch(url);
      if (!response.ok) {
        error.classList.remove("hide");
        error.textContent = "Country not Found";
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const [data] = await response.json();
      // Clear any previous country before displaying a new one
      countriesContainer.innerHTML = "";
      const html = `<article class="country">
      <img class="country__img" src="${data.flag}" />
      <div class="country__data">
        <h3 class="country__name">${data.name}</h3>
        <h4 class="country__region">${data.region}</h4>
        <p class="country__row"><span>👫</span>${data.population.toLocaleString()}</p>
        <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
        <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
      </div>
    </article>`;
      countriesContainer.insertAdjacentHTML("beforeend", html);
      countriesContainer.style.opacity = 1;

      // Disable button to prevent fetching again (already hidden though)
      button.disabled = true;
    }
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
}

function ReloadButton() {
  // Reset UI state
  countriesContainer.innerHTML = "";
  button.style.display = "inline-block";
  button.disabled = false;
  buttonReload.classList.add("hide");
  error.classList.add("hide");
  error.textContent = "";
}

// Button events
button.addEventListener("click", fetchData);
buttonReload.addEventListener("click", ReloadButton);
