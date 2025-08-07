const animeContainer = document.getElementById('anime-container');
const buttonAnime = document.getElementById('button-anime');


const fetchAnime = async () => {
    let data = await fetch('https://api.jikan.moe/v4/anime?q=naruto');
    data = await data.json();

    const animesToRender = data.data.map(anime => {
        
        return `

        <div class= "anime-card">
            <p>${anime.title}</p>
             <img src="${anime.images.jpg.image_url}" alt="Anime Image">
        </div> `;
    })

    animeContainer.innerHTML = animesToRender.join('');
};

buttonAnime.addEventListener("click", () => {
  fetchAnime();
  animeContainer.classList.toggle('hidden');
});


// buttonAnime.addEventListener("click", fetchAnime);



