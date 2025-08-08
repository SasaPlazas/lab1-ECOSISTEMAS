const nekoContainer = document.getElementById('neko-container');
const buttonNeko = document.getElementById('button-neko');

const fetchNeko = async () => {
    let data = await fetch('https://nekos.best/api/v2/neko?amount=3');
    data = await data.json();

    const NekosToRender = data.results.map(neko => {
        return `
        <div class="neko-card">
            <img src="${neko.url}" alt="Neko Image">
        </div>`;
    }).join("");

    nekoContainer.innerHTML = NekosToRender;
};

buttonNeko.addEventListener("click", async () => {
    
    if (nekoContainer.innerHTML.trim().length === 0) {
        nekoContainer.innerHTML = '<p class="loading-text">Loading...</p>';
        await fetchNeko();
        nekoContainer.classList.remove('hidden');
    } else {
        nekoContainer.classList.toggle('hidden');
    }
});