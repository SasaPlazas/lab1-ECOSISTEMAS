const allProducts = document.getElementById('all-products');
const buttonStore = document.getElementById('button-store');


const fetchProducts = async () => {
    let data = await fetch('https://fakestoreapi.com/products');
    data = await data.json();
    // console.log(data.results [0].name.first + ' ' + data.results[0].name.last);
    console.log(data);
    
    const productsToRender = data.map(products => {

        console.log(products);
        return `
        <div class="the-products">
        <p> ${products.title}</p>
        <img src="${products.image}" alt="product">
        </div>
         `
        
    }).join("")
        
    allProducts.innerHTML = productsToRender;

}

buttonStore.addEventListener("click", async() => {

  if (allProducts.innerHTML.trim().length === 0) {
    allProducts.innerHTML = `<p class="loading-text">Loading...</p>`; 
    await fetchProducts();
    allProducts.classList.remove('hidden');
  } else {
    allProducts.classList.toggle('hidden'); 
  }
});