const allUsers = document.getElementById('all-users');
const button = document.getElementById('button-users');


const fetchData = async () => {
    let data = await fetch('https://randomuser.me/api/');
    data = await data.json();
    // console.log(data.results [0].name.first + ' ' + data.results[0].name.last);

    const usersToRender = data.results.map(user => {

        console.log(user);
        return `
        <div class="user-profile">
        <p> ${user.name.first}</p>
        <img src="${user.picture.large}" alt="User Picture">
        </div>
         `
        
    })
        
    allUsers.innerHTML = usersToRender;

}

button.addEventListener("click", async() => {


  if (allUsers.innerHTML.trim().length === 0) {
    allUsers.innerHTML =`<p class ="loading-text" >Loading...</p>`;
    await fetchData();

    allUsers.classList.remove('hidden');
  } else {
    allUsers.classList.toggle('hidden'); 
  }
});




