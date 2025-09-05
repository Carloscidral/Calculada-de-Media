let nota1 = document.getElementById('nota1');
let nota2 = document.getElementById('nota2');
let nota3 = document.getElementById('nota3');
let nota4 = document.getElementById('nota4');

let calcularNota = document.getElementById('calcular');
let resultado = document.getElementById('res')

function calcularMedia() {
    let n1 = parseFloat(nota1.value)
    let n2 = parseFloat(nota2.value)
    let n3 = parseFloat(nota3.value)
    let n4 = parseFloat(nota4.value)

    if (isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4)) {
        alert('ERROR! Digite números válidos');
        resultado.textContent = '';
        return;
        
    }

    let media = (n1 + n2 + n3 + n4) / 4;
    if (media < 6) {
        resultado.textContent = `Sua média é ${media.toFixed(1)} você foi reprovado.`
        
    } else {
        resultado.textContent = `Sua média é ${media.toFixed(1)} você foi aprovado. Parabens!`
    }
    
}

calcularNota.addEventListener('click', calcularMedia)