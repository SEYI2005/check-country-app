const countriesContainer = document.querySelector(".countries");
const button = document.querySelector(".btn-country");
const country = prompt("Enter a country:");
const error = document.querySelector(".error");

async function fetchData() {
  try {
    if (!country) {
      error.textContent = "Please Enter a Country";
      error.classList.remove("hide");
      throw new Error("Country name is required");
    }

    const url = `https://restcountries.com/v2/name/${country}`;

    // Fetch data from the API
    const response = await fetch(url);

    if (!response.ok) {
      error.classList.remove("hide");
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const [data] = await response.json();
    console.log(data);

    console.log(data); // Output the fetched data
    const html = `<article class="country">
          <img class="country__img" src="${data.flag}" />
          <div class="country__data">
            <h3 class="country__name">${data.name}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${data.population}</p>
            <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
            <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
    
          </div>
        </article>`;

    countriesContainer.insertAdjacentHTML("beforeend", html);
    countriesContainer.style.opacity = 1;
    button.disabled = true;
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
}

button.addEventListener("click", fetchData);
