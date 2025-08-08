const animeContainer = document.getElementById('anime-container');
const buttonAnime = document.getElementById('button-anime');
const searchBar = document.querySelector('#search-bar');


animeContainer.classList.add('hidden');
searchBar.classList.add('hidden');

let animesHTML = ""; 
let allAnimes = []; 

const fetchAnime = async (q) => {
    if (allAnimes.length === 0) {
        let data = await fetch(`https://api.jikan.moe/v4/anime?q=${q}`);
        data = await data.json();
        allAnimes = data.data.slice(0, 10);
    }

    animesHTML = allAnimes
        .filter(anime => anime.title.toLowerCase().includes(searchBar.value.toLowerCase()))
        .map(anime => `
            <div class="anime-card">
                <p>${anime.title}</p>
                <img src="${anime.images.jpg.image_url}" alt="Anime Image">
            </div>
        `).join('');

    animeContainer.innerHTML = animesHTML;
};

searchBar.addEventListener('input', fetchAnime);

// searchBar.addEventListener('input', () => {
//     fetchAnime();

//     console.log(`Searching for: ${searchBar.value}`);
    
// });



buttonAnime.addEventListener("click", () => {
    const isHidden = animeContainer.classList.contains('hidden');
    if (isHidden) {
        animeContainer.classList.remove('hidden');
        searchBar.classList.remove('hidden');
        fetchAnime("Bleach");
    } else {
        animeContainer.classList.add('hidden');
        searchBar.classList.add('hidden');
    }
});




