const countriesContainer = document.querySelector(".countries");
const button = document.querySelector(".btn-country");
const buttonReload = document.querySelector(".btn-reload");
const error = document.querySelector(".error");

const API_KEY = "rc_live_69d43d50c7cc4c67ab217f55dd52ae63";

async function fetchData() {
  const country = prompt("Enter a country:");

  if (!country || country.trim() === "") {
    error.classList.remove("hide");
    error.textContent = "Please enter a country";
    return;
  }

  try {
    error.classList.add("hide");
    error.textContent = "";

    const url = `https://api.restcountries.com/countries/v5?q=${encodeURIComponent(country.trim())}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.log("Error body:", errorBody);
      throw new Error(`Country not found (status ${response.status})`);
    }

    const result = await response.json();
    console.log("Raw API result:", result);

    // The country objects live at result.data.objects
    const list = result.data?.objects;
    if (!list || list.length === 0) {
      throw new Error("No matching country found");
    }

    const data = list[0];

    const languages = data.languages ? data.languages.map((l) => l.name) : [];
    const currencies = data.currencies || [];
    const flagUrl = `https://flagcdn.com/w320/${data.codes.alpha_2.toLowerCase()}.png`;

    countriesContainer.innerHTML = "";
    const html = `<article class="country">
      <img class="country__img" src="${flagUrl}" />
      <div class="country__data">
        <h3 class="country__name">${data.names.common}</h3>
        <h4 class="country__region">${data.region}</h4>
        <p class="country__row"><span>👫</span>${data.population.toLocaleString()}</p>
        <p class="country__row"><span>🗣️</span>${languages[0] || "N/A"}</p>
        <p class="country__row"><span>💰</span>${currencies[0]?.name || "N/A"}</p>
      </div>
    </article>`;
    countriesContainer.insertAdjacentHTML("beforeend", html);
    countriesContainer.style.opacity = 1;

    button.style.display = "none";
    buttonReload.classList.remove("hide");
    button.disabled = true;
  } catch (err) {
    console.error("An error occurred:", err);
    error.classList.remove("hide");
    error.textContent = err.message || "Something went wrong";
  }
}

function ReloadButton() {
  countriesContainer.innerHTML = "";
  countriesContainer.style.opacity = 0;
  button.style.display = "inline-block";
  button.disabled = false;
  buttonReload.classList.add("hide");
  error.classList.add("hide");
  error.textContent = "";
}

button.addEventListener("click", (e) => {
  e.preventDefault();
  fetchData();
});
buttonReload.addEventListener("click", ReloadButton);
