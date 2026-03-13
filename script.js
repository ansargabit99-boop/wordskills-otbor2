const inputElement = document.querySelector('input')
const regions = document.querySelector('select')
let dark = false
async function getData() {
    const response = await fetch('data.json')
    const data = await response.json()
    function renderFlags() {
        let html = ''
        data.forEach(e=>
           { html+=`<div class="flag" data-country-name="${e.name}>
            <img src="${e.flags.png}" alt="flag-img">
            <div>
                <h3>${e.name}</h3>
                <p>Population: <strong>${e.population}</strong></p>
                 <p>Region:<strong>${e.region}</strong></p>
                ${e.capital ? `Capital:<strong>${e.capital}</strong>` : ''}
            </div>
        </div>`}
        )
        document.querySelector('.flags').innerHTML = html
    }
    renderFlags()
    inputElement.addEventListener('input',()=>{
        let html = ''
        const value = inputElement.value.toLowerCase()
        const searchResults = data.filter(e=>e.name.toLowerCase().includes(value))
        console.log(searchResults)
        searchResults.forEach(e=>{
            html+=`<div class="flag" data-country-name="${e.name}">
            <img src="${e.flags.png}"  alt="flag-img">
            <div>
                <h3>${e.name}</h3>
                <p>Population: <strong>${e.population}</strong></p>
                 <p>Region:<strong>${e.region}</strong></p>
                ${e.capital ? `Capital:<strong>${e.capital}</strong>` : ''}
            </div>
        </div>`
        })
        document.querySelector('.flags').innerHTML = html
    })
    function attachEvents() {
        document.addEventListener('change',(e)=>{
            if(e.target.closest('select')) {
                const region = regions.value.toLowerCase()
                const filtered = data.filter(e=> e.region.toLowerCase() === region)
                let html = ''
                filtered.forEach(e=>{
                     html+=`<div class="flag" data-country-name="${e.name}">
            <img class="${e.flags.png}" src="" alt="flag-img">
            <div>
                <h3>${e.name}</h3>
                <p>Population: <strong>${e.population}</strong></p>
                 <p>Region:<strong>${e.region}</strong></p>
                ${e.capital ? `Capital:<strong>${e.capital}</strong>` : ''}
            </div>
        </div>`
                })
                document.querySelector('.flags').innerHTML = html
            }
            if(e.target.closest('.dark-light')){
                dark ? document.body.classList.remove('dark-mode') :document.classList.togglr('dark-mode')
            }
        })
    }
    attachEvents()
}
getData()