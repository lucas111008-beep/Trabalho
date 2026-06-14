let btCalcularLados = document.querySelector("#btCalcularLados")
let resultadoUm = document.querySelector("#Resultado01")

btCalcularLados.onclick = function(){
    let lado01 = Number(document.querySelector("#Lado01").value)
    let lado02 = Number(document.querySelector("#Lado02").value)
    let lado03 = Number(document.querySelector("#Lado03").value)
    if (lado01 >= lado02+lado03 || lado02 >= lado01+lado03 || lado03 >= lado01+lado02){
        resultadoUm.innerHTML = "Esses lados não formam um triangulo."
    } else if (lado01 == lado02 && lado02 == lado03){
        resultadoUm.innerHTML = "Esse é um triangulo equilatero"
    } else if (lado01 == lado02 || lado02 == lado03 || lado03 == lado01){
        resultadoUm.innerHTML = "Esse é um triangulo isosceles"
    } else {
        resultadoUm.innerHTML = "Esse é um triangulo escaleno"
    }
}

let btCalcularIMC = document.querySelector("#btCalcularIMC")
let resultadoDois = document.querySelector("#Resultado02")

btCalcularIMC.onclick = function(){
    let peso = Number(document.querySelector("#Peso").value)
    let altura = Number(document.querySelector("#Altura").value)/100
    let imc = peso/altura**2
    if (imc >= 40){
        resultadoDois.innerHTML = "Obesidade Grau 03: "+imc.toFixed(1)
    } else if (imc >= 35 && imc <=39.9){
        resultadoDois.innerHTML = "Obesidade Grau 02: "+imc.toFixed(1)
    } else if (imc >= 30 && imc <=34.9){
        resultadoDois.innerHTML = "Obesidade Grau 01: "+imc.toFixed(1)
    } else if (imc >= 25 && imc <=29.9){
        resultadoDois.innerHTML = "Sobrepeso: "+imc.toFixed(1)
    } else if (imc >= 18.5 && imc <=24.9){
        resultadoDois.innerHTML = "Peso Normal: "+imc.toFixed(1)
    } else if (imc <= 18.5){
        resultadoDois.innerHTML = "Abaixo do Peso: "+imc.toFixed(1)
    }
}

let btCalcularTaxaCarro = document.querySelector("#btCalcularTaxaCarro")
let resultadoTres = document.querySelector("#Resultado03")

btCalcularTaxaCarro.onclick = function(){
    let anoCarro = Number(document.querySelector("#AnoCarro").value)
    let valorCarro = Number(document.querySelector("#ValorCarro").value)
    if (anoCarro < 1990){
        let taxa = valorCarro*1.01
        resultadoTres.innerHTML = "Você deve pagar: R$"+taxa.toFixed(2)
    } else {
        let taxa = valorCarro*1.015
        resultadoTres.innerHTML = "Você deve pagar: R$"+taxa.toFixed(2)
    }
}

let btCalcularAumento = document.querySelector("#btCalcularAumento")
let resultadoQuatro = document.querySelector("#Resultado04")

btCalcularAumento.onclick = function(){
    let cargo = Number(document.querySelector("#Cargo").value)
    let salarioAntigo = Number(document.querySelector("#Salario").value)
    if (cargo == 101){
        resultadoQuatro.innerHTML = "Seu salario era R$"+(salarioAntigo).toFixed(2)+
        " agora ele será R$"+(salarioAntigo*1.10).toFixed(2)+"<br> Ele recebeu um aumento de: R$"+
        (salarioAntigo*0.10).toFixed(2)
    } else if (cargo == 102){
        resultadoQuatro.innerHTML = "Seu salario era R$"+(salarioAntigo).toFixed(2)+
        " agora ele será R$"+(salarioAntigo*1.20).toFixed(2)+"<br> Ele recebeu um aumento de: R$"+
        (salarioAntigo*0.20).toFixed(2)
    } else if (cargo == 103){
        resultadoQuatro.innerHTML = "Seu salario era R$"+(salarioAntigo).toFixed(2)+
        " agora ele será R$"+(salarioAntigo*1.30).toFixed(2)+"<br> Ele recebeu um aumento de: R$"+
        (salarioAntigo*0.30).toFixed(2)
    } else if (cargo == 104){
        resultadoQuatro.innerHTML = "Seu salario era R$"+(salarioAntigo).toFixed(2)+
        " agora ele será R$"+(salarioAntigo*1.40).toFixed(2)+"<br> Ele recebeu um aumento de: R$"+
        (salarioAntigo*0.40).toFixed(2)
    }
}

let btCalcularCredito = document.querySelector("#btCalcularCredito")
let resultadoCinco = document.querySelector("#Resultado05")

btCalcularCredito.onclick = function(){
    let saldomedio = Number(document.querySelector("#SaldoMedio").value)
    if (saldomedio > 0 && saldomedio <= 200) {
        resultadoCinco.innerHTML = "Seu saldo médio foi R$"+saldomedio.toFixed(2)+
        " Você não tem direito ao Crédito."
    } else if (saldomedio > 200 && saldomedio <= 400){
        resultadoCinco.innerHTML = "Seu saldo médio foi R$"+saldomedio.toFixed(2)+
        " seu Crédito será de R$"+(saldomedio*0.2).toFixed(2)
    } else if (saldomedio > 400 && saldomedio <= 600){
        resultadoCinco.innerHTML = "Seu saldo médio foi R$"+saldomedio.toFixed(2)+
        " seu Crédito será de R$"+(saldomedio*0.3).toFixed(2)
    } else if (saldomedio > 600){
        resultadoCinco.innerHTML = "Seu saldo médio foi R$"+saldomedio.toFixed(2)+
        " seu Crédito será de R$"+(saldomedio*0.4).toFixed(2)
    } else {
        resultadoCinco.innerHTML = "Favor informar um valor válido."
    }
}

let btCalcularLanche = document.querySelector("#btCalcularLanche")
let resultadoSeis = document.querySelector("#Resultado06")

btCalcularLanche.onclick = function(){
    let lanche = Number(document.querySelector("#Lanche").value)
    let quantidade = Number(document.querySelector("#Quantidade").value)
    if (lanche == 1){
        resultadoSeis.innerHTML = "Por "+quantidade+"x Cachorro Quente você irá pagar R$"+
        (quantidade*11).toFixed(2)
    } else if (lanche == 2){
        resultadoSeis.innerHTML = "Por "+quantidade+"x Bauru você irá pagar R$"+
        (quantidade*8.5).toFixed(2)
    } else if (lanche == 3){
        resultadoSeis.innerHTML = "Por "+quantidade+"x Misto Quente você irá pagar R$"+
        (quantidade*8).toFixed(2)
    } else if (lanche == 4){
        resultadoSeis.innerHTML = "Por "+quantidade+"x Hamburger você irá pagar R$"+
        (quantidade*9).toFixed(2)
    } else if (lanche == 5){
        resultadoSeis.innerHTML = "Por "+quantidade+"x Cheeseburger você irá pagar R$"+
        (quantidade*10).toFixed(2)
    } else if (lanche == 6){
        resultadoSeis.innerHTML = "Por "+quantidade+"x Refrigerante você irá pagar R$"+
        (quantidade*4.5).toFixed(2)
    }
}

let btCalcularPagamento = document.querySelector("#btCalcularPagamento")
let resultadoSete = document.querySelector("#Resultado07")

btCalcularPagamento.onclick = function(){
    let precoProduto = Number(document.querySelector("#PrecoProduto").value)
    let formaPagamento = Number(document.querySelector("#FormaPagamento").value)
    if (formaPagamento == 1){
        resultadoSete.innerHTML = "Você irá pagar R$"+
        (precoProduto-precoProduto*0.10).toFixed(2)
    } else if (formaPagamento == 2){
        resultadoSete.innerHTML = "Você irá pagar R$"+
        (precoProduto-precoProduto*0.15).toFixed(2)
    } else if (formaPagamento == 3){
        resultadoSete.innerHTML = "Você irá pagar R$"+
        (precoProduto).toFixed(2)
    } else {
        resultadoSete.innerHTML = "Você irá pagar R$"+
        (precoProduto+precoProduto*0.10).toFixed(2)
    }
}

let btCalcularProfessor = document.querySelector("#btCalcularProfessor")
let resultadoOito = document.querySelector("#Resultado08")

btCalcularProfessor.onclick = function(){
    let qtdAula = Number(document.querySelector("#QtdAula").value)
    let nivelProfessor = Number(document.querySelector("#NivelProfessor").value)
    let valorHoraAula = 0
    if (nivelProfessor == 1){
        valorHoraAula = 12
    } else if (nivelProfessor == 2){
        valorHoraAula = 17
    } else {
        valorHoraAula = 25
    }
    resultadoOito.innerHTML = "O salário a ser pago é R$"+(valorHoraAula*qtdAula*4.5).toFixed(2)
}