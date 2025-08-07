const nekoContainer = document.getElementById('neko-container');
const buttonNeko= document.getElementById('button-neko');

const fetchNeko = async () => {
    let data = await fetch('https://nekos.best/api/v2/neko?amount=3');
    data = await data.json();

    const NekosToRender= data.results.map(neko => {
        console.log(neko);
        
        return `
        <div class= "neko-card">
            <img src="${neko.url}" alt="Neko Image">
        </div> `;
    }).join("");

    nekoContainer.innerHTML = NekosToRender;
};



buttonNeko.addEventListener("click", () => {
  fetchNeko();
  nekoContainer.classList.toggle('hidden');
});
