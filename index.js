let API = "https://dummyjson.com/users"
let container = document.querySelector(".container")
async function getUsers(){
    try {
          const res = await fetch(API)
    const data = await res.json()
    console.log(data)
    container.innerHTML = data.users.map((item) => {
        return `
        <div class="card_1">
        <div class="card_title">
         <img src="${item.image}"">
        <h6>${item.firstName}</h6>
        <button>LOREM</button>
        </div>
        </div>`
    }).join("")
    } catch (error) {
        console.log(error)
    }
}
getUsers()



let id = "https://api.escuelajs.co/api/v1/products"
let box = document.querySelector(".box")
async function getName(){
    try {
    const res = await fetch(id)
    const data = await res.json()

    console.log(data)
    box.innerHTML = data.map((category) => {
        return `
        <div class="card_2">
        <div class="card_title_2">
         <img src=${category.images[0]}>
        <h1>${category.title}</h1>
        <button>LOREM</button>
        </div>
        </div>`
    }).join("")

    } catch (error) {
        console.log(error)
        
    }
}getName()


let API1 = "https://api.escuelajs.co/api/v1/users"
let map1 = document.querySelector(".map1")
async function getBox(){
    try {
       const res = await fetch(API1)
    const dada = await res. json()
    console.log(dada);
    map1.innerHTML = dada.map((card) => {
          return  `<div class="card_3">
             <div class="card_title_3">
            <img src="${card.avatar}"">
                   <h1>${card.id}</h1>
                   <h3>${card.name}</h3>
                <h5>${card.email}</h5>
            <button>LOREM</button>

            </div>
          </div>`
    }).join("")
    } catch (error) {
      console.log(error); 
    }
}
getBox()
