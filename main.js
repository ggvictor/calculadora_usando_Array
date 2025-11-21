const valor1 = document.getElementById("Valor1")
const valor2 = document.getElementById("Valor2")
const mais = document.querySelector(".mais")
const menos = document.querySelector(".menos")
const vezes = document.querySelector(".vezes")
const divisao = document.querySelector(".divisao")
const resultado = document.querySelector(".resultado")
let valores = [Number(valor1.value), Number(valor2.value)]

const validDigits = (text) =>{
    return text.replace(/[^0-9]/g, "");
};
const valor1Uptade =(e)=>{
    const uptadeValue = validDigits(e.target.value)
    valor1.value = uptadeValue
}
const valor2Uptade =(e)=>{
    const uptadeValue = validDigits(e.target.value)
    valor2.value = uptadeValue
}
const operacoes = [
    (val) =>{
        let res = 0
        for(v of val){
            res+=v
        }
        return res
    },
    (val) =>{
        let res = 1
        for(v of val){
            res-= v  
        }
        return res
    },
    (val) =>{
        let res = 1
        for(v of val){
            res*=v
        }
        return res
    },
    (val) =>{
        let res = 1
        for(v of val){
            res/=v
        }
        return res
    },
]

mais.addEventListener("click",()=>{
    let valores = [Number(valor1.value), Number(valor2.value)]
    const resulMais = operacoes[0](valores)
    resultado.innerHTML = resulMais
})
menos.addEventListener("click",()=>{
    let valores = [Number(valor1.value), Number(valor2.value)]
    const resulmenos = operacoes[1](valores)
    resultado.innerHTML = resulmenos
})



valor1.addEventListener('input',valor1Uptade)
valor2.addEventListener('input',valor2Uptade)
