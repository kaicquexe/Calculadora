function insert(num) {
    var numero = document.getElementById('resultado').innerHTML;//Cria uma variavel para colocar o numero a caixa
    document.getElementById('resultado').innerHTML = numero + num;//deixa adicionar mais de um numero a caixa
}

function clean() {
    document.getElementById('resultado').innerHTML = "";
}

function back() {
    var resultado = document.getElementById('resultado').innerHTML;
    document.getElementById('resultado').innerHTML = resultado.substring(0, resultado.length - 1);
}


function calcular() {
    var resultado = document.getElementById('resultado').innerHTML;
    if (resultado) {
        document.getElementById('resultado').innerHTML = eval(resultado);//A FUNÇÃO EVAL FAZ TODO O PROCEDIMENTO DE ADIÇÃO, SUBTRAÇÃO, ETC..
    }
    else {
        document.getElementById('resultado').innerHTML = "Nada.."
    }
}