/**
 Abaixo de 17 muito abaixo do peso
 Entre 17 à 18,49 abaixo do peso
 Entre 18,5 à 24,99 peso normal
 Entre 25 à 29,99 acima do peso
 */

var peso
var altura
var imc
var resultado

function calcular(event) {
  event.preventDefault()
  peso = document.getElementById('peso').value
  altura = document.getElementById('altura').value

  imc = peso / (altura * altura)

  resultado = document.getElementById('resultado')

  if (imc < 17) {
    resultado.innerHTML =
      '<br /> seu resultado foi: ' +
      imc.toFixed(3) +
      '<br /> Cuidado você está muito abaixo do peso'
  } else if (imc > 17 && imc <= 18.49) {
    resultado.innerHTML =
      '<br /> seu resultado foi: ' +
      imc.toFixed(3) +
      '<br /> Cuidado você está abaixo do peso'
  } else if (imc >= 18.5 && imc <= 24.99) {
    resultado.innerHTML =
      '<br /> seu resultado foi: ' + imc.toFixed(3) + '<br /> Peso normal'
  } else if (imc >= 25 && imc <= 29.99) {
    resultado.innerHTML =
      '<br /> seu resultado foi: ' +
      imc.toFixed(3) +
      '<br /> Cuidado você está acima do peso'
  } else if (imc >= 30) {
    resultado.innerHTML =
      '<br /> seu resultado foi: ' +
      imc.toFixed(3) +
      '<br /> Cuidado, obesidade'
  }

  peso = document.getElementById('peso').value = ''
  altura = document.getElementById('altura').value = ''
}
