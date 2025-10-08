
let inputValue = document.querySelector('#searchInput')
let userContainer = document.querySelector('.userContainer')
const users = [
    {
        profileUrl: 'https://live.staticflickr.com/7866/33578260678_e765501f14_c.jpg',
        name: 'preeti',
        email: 'preet@gmail.com'
    },

    {
        profileUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFU-U0bpsBo3KLcqsFVWfXFdE7JmqIhK63VJynsoBfXAAHEL2udVYwLGv4JBLIYy_Ys98&usqp=CAU',
        name: 'saloni',
        email: 'sofia@saloni.gmail.com'
    },

    {
        profileUrl: 'https://i.pinimg.com/736x/79/0f/cb/790fcb92f52ca01e666de0c49bf6075e.jpg',
        name: 'anmika',
        email: 'chauhan@gmail.com'
    },
    {
        profileUrl: 'https://i.pinimg.com/564x/9d/a5/25/9da525dca998a0c31d6bf13af2e0c87e.jpg',
        name: 'Neha Malik',
        email: 'malik@gmail.com'
    },
    {
        profileUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-wqqMdOYLp9Hq3Ttpdkq1iMtQzZmky_uiVQ&s',
        name: 'Ketika Sharma',
        email: 'similar@gmail.com'
    },
    {
        profileUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7deq4HQtalTkx37vvPWiT1vkRcrIwXu_Cdg&s',
        name: 'Bhanvi',
        email: 'mirza@gmail.com'
    }
]
users.sort((a, b) => a.name.localeCompare(b.name))
function renderUser(arr) {
    userContainer.innerHTML = ""
    arr.map((obj) => {
        let { profileUrl, name, email } = obj
        let div = document.createElement('div')
        div.className = 'userItem'
        div.innerHTML = `
      <div class="image">
        <img src=${profileUrl}>
      </div>
      <div class="userDetails">
        <h3>${name}</h3>
        <p>${email}</p>
      </div>`
        userContainer.append(div)
    })

}
renderUser(users)

function handleSearch(e) {
    let value = e.target.value.trim() 
        let filteredArray = users.filter(elem => {
            return (
                elem.name.toLowerCase().includes(value.toLowerCase())
                ||
                elem.email.toLowerCase().includes(value.toLowerCase())
            )
        })
        if(filteredArray.length===0){
            alert('no users available')
        }
    
    renderUser(filteredArray)
}

inputValue.addEventListener('input', handleSearch)