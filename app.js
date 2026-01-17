function gerarNumeroAleatorio(max, min) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    if (ate <= de) {
        alert('O campo do valor máximo deve ser maior que o do valor mínimo.');
        return;
    }
    if (quantidade > (ate - de + 1)) {
        alert('A quantidade de números deve ser menor que o intervalo definido.');
        return;
    }

    let sorteados = []

    for (let i = 0; i < quantidade; i++) {
        let numero = gerarNumeroAleatorio(ate, de);
        while (sorteados.includes(numero)) {
            numero = gerarNumeroAleatorio(ate, de);
        } sorteados.push(numero)
    }
    
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`;

    alterarStatusDoBotao();
}

function alterarStatusDoBotao () {
    let botao = document.getElementById('btn-reiniciar');
    if (botao.classList.contains('container__botao-desabilitado')) {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
        botao.disabled = false;
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
        botao.disabled = true;
    }
}

function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterarStatusDoBotao();
}