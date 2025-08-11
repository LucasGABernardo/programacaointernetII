let cursos = [
    {
        nome: "ADS", 
        coordenador: "Reane",
        duracao: 6,
        periodos: [
            {
                nome: "2° Período",
                disciplinas: [
                    {
                        nome: "Cálculo I",
                        professor: "Dane"
                    },
                    {
                        nome: "Banco de Dados",
                        professor: "Geise"
                    }
                ]
            },
            {
                nome: "4° Período",
                disciplinas: [
                    {
                        nome: "Estrutura de Dados",
                        professor: "Alencar"
                    },
                    {
                        nome: "Programação pra Internet II",
                        professor: "Daniel"
                    }
                ]
            }
        ]
    },
    {
        nome: "CC",
        coordenador: "Marcelo",
        duracao: 8,
        periodos: [
            {
                nome: "2° Período",
                disciplinas: [
                    {
                        nome: "Arquitetura e Organização",
                        professor: "Ailton"
                    },
                    {
                        nome: "Projeto Integrador Extensionista",
                        professor: "Grassi"
                    }
                ]
            },
            {
                nome: "4° Período",
                disciplinas: [
                    {
                        nome: "Banco de Dados CC",
                        professor: "Geise"
                    },
                    {
                        nome: "Introdução Administrativa",
                        professor: "Renata"
                    }
                ]
            }
        ]
    }
]

console.log(cursos[1]["periodos"][0]["disciplinas"][1]["nome"])

for (let periodo of cursos [0]["periodos"]){
    for (let disc of periodo["disciplinas"]){
        console.log(disc["nome"])
    }
}

let busca_prof = "Geise"

for (let curso of cursos) {
    for (let periodo of curso["periodos"]) {
        for (let disc of periodo["disciplinas"]) {
            if(disc ["professor"] == busca_prof)
            console.log(disc["nome"])
        }
    }
}

// console.log(cursos[1]["coordenador"])

// let str = JSON.stringify(cursos)
// console.log(str)
// console.log(cursos)

// let str_python = '[{"nome":"ADS","coordenador":"Reane","duracao":6},{"nome":"CC","coordenador":"Marcelo","duracao":8}]'

// let obj_js = JSON.parse(str_python)
// console.log(obj_js)