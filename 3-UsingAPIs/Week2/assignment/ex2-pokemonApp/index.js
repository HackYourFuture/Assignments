/*------------------------------------------------------------------------------
Full description at: https://github.com/HackYourFuture/Assignments/blob/main/3-UsingAPIs/Week2/README.md#exercise-2-gotta-catch-em-all

Complete the four functions provided in the starter `index.js` file:

`fetchData`: In the `fetchData` function, make use of `fetch` and its Promise 
  syntax in order to get the data from the public API. Errors (HTTP or network 
  errors) should be logged to the console.

`fetchAndPopulatePokemons`: Use `fetchData()` to load the pokemon data from the 
  public API and populate the `<select>` element in the DOM.
  
`fetchImage`: Use `fetchData()` to fetch the selected image and update the 
  `<img>` element in the DOM.

`main`: The `main` function orchestrates the other functions. The `main` 
  function should be executed when the window has finished loading.

Use async/await and try/catch to handle promises.

Try and avoid using global variables. As much as possible, try and use function 
parameters and return values to pass data back and forth.
------------------------------------------------------------------------------*/
async function fetchData(url) {
  const getData = await fetch(url);
  if (!getData.ok) {
    throw new Error('Invalid URL');
  }

  return getData.json();
}

function fetchAndPopulatePokemons(data) {
  const pokemonList = data.results;

  let selector = document.querySelector('select');
  if (!selector) {
    selector = document.createElement('select');
    document.body.appendChild(selector);
  }

  pokemonList.map((pokemon) => {
    const createOption = document.createElement('option');
    createOption.textContent = pokemon.name;
    createOption.value = pokemon.name;
    selector.appendChild(createOption);
  });

  selector.addEventListener('change', async () => {
    try {
      const data = await fetchData(
        `https://pokeapi.co/api/v2/pokemon/${selector.value}`
      );
      fetchImage(data);
    } catch (error) {
      throw new Error(error);
    }
  });

  document.querySelector('button').style.display = 'none';
}

async function fetchImage(data) {
  const pokemonImage = data.sprites.other.home.front_default;

  let imgContainer = document.querySelector('#img-container');
  if (!imgContainer) {
    imgContainer = document.createElement('img');
    imgContainer.id = 'img-container';
    document.body.appendChild(imgContainer);
  }

  imgContainer.src = pokemonImage;
}

function main() {
  const createButton = document.createElement('button');
  createButton.textContent = "Catch 'em all";
  document.body.appendChild(createButton);

  createButton.addEventListener('click', async () => {
    try {
      const data = await fetchData(
        'https://pokeapi.co/api/v2/pokemon?limit=151'
      );
      fetchAndPopulatePokemons(data);
    } catch (error) {
      throw new Error(error);
    }
  });
}

window.addEventListener('load', main);
