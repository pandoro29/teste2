window.onload = exibir();
function resultado(operacao,numeroInicial,segundoNumero) {
    if (operacao == 1) {
        alert(`A soma de ${numeroInicial} mais ${segundoNumero} é igual a ${numeroInicial + segundoNumero}`); 
        respostaFinal();
    } else if (operacao == 2) {
        alert(`A soma de ${numeroInicial} mais ${segundoNumero} é igual a ${numeroInicial - segundoNumero}`); 
        respostaFinal();
    } else if (operacao == 3) {
        alert(`A soma de ${numeroInicial} mais ${segundoNumero} é igual a ${numeroInicial * segundoNumero}`); 
        respostaFinal();
    } else if (operacao == 4) {
       alert(`A soma de ${numeroInicial} mais ${segundoNumero} é igual a ${numeroInicial / segundoNumero}`); 
        respostaFinal();
    }
}
    
    

alert(`A soma de ${numeroInicial} mais ${segundoNumero} é igual a ${resultado()}`);


function exibir() {
          let numeroInicial = parseFloat(prompt('Digite um número incial'));
          let operacao = prompt('Digite 1 para somar, digite 2 para subtrair, 3 para multiplicar e 4 para dividir');
          let segundoNumero = parseFloat(prompt('Digite outro número'));  
          resultado(operacao, numeroInicial, segundoNumero);
}

function respostaFinal() {
    let encerrar = prompt('Digite 0 para encerrar o programa, ou 1 para continuar');
    if (encerrar == 0) {
        alert('Programa finalizado');
    } else if (encerrar == 1) {
        exibir();
    } else {
        alert('Por favor, inserir uma opção válida');
        respostaFinal();
    }
}
