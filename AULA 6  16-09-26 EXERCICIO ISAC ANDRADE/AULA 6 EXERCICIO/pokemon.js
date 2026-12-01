const getPokemons = function () {

   let url = 'https://pokeapi.co/api/v2/pokemon/?limit=1&offset=3';

   fetch(url)
     .then(response => response.json())
     .then( data => {
        const cards = document.getElementById('pokemons');
        data.results.forEach( pokemon => {
            const card = document.createElement('div');
            card.className = 'card';
            cards.appendChild(card);

            fetch(pokemon.url)
              .then(response => response.json())
              .then( details => {
                 card.innerHTML = `
                 <div class="card-body">
                    <h2 class="card-title"> ${details.name} </h2>
                 </div>
                 <img src="${details.sprites.front_default}" alt="${details.name}">
                 <div class="card-footer">
                   Pokemon id: ${details.id}
                 </div>
                 `;
              });
        });
     })
     .catch(() => {
        document.getElementById('pokemons').innerHTML = 'Erro ao carregar os Pokémons.';
     });
}
getPokemons();
