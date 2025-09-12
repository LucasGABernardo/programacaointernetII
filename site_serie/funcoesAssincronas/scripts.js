

function main() {
   console.log("OP1")
   soAceitaPares(10)
    .then((resultado) => console.log(resultado))
    .catch((resultado) => console.error(resultado))
   console.log("OP2")
}

function soAceitaPares (numero) {
    let promessa = new Promise((resolve , reject) => {
         if (numero % 2 == 0 ) {
            let resultado = "É par! "
            resolve(resultado)
        }else {
            let resultado = "Não é par! "
            reject(resultado)
        }
    })

   return promessa
}

// main()

function getCountries(countryName){
    let endpoint = "https://restcountries.com/v3.1/name/" + countryName

    fetch(endpoint)
        .then( (response) => response.json()) // Pega toda a resposta da requisição e retira apenas o JSON dessa resposta
        .then( (dados) => mostraSite(dados[0]) )
        .catch( (error) => console.log(error))
}

function mostraSite (dados) {
    document.querySelector("#country_name").innerText = dados["name"]["common"]
    document.querySelector("#flag").src = dados["flags"]["png"]
}

// getCountries("Brazil")

let btn = document.querySelector("#btn_search")
let search = document.querySelector("#txt_name")

btn.addEventListener("click", buscarPais)

function buscarPais() {
    let countryName = search.value //pegando o texto do formulário
    getCountries( countryName )
}