const entradaDescricao = document.getElementById('entradaDescricao');
const seletorPrioridade = document.getElementById('seletorPrioridade');
const botaoAdicionar = document.getElementById('botaoAdicionar');
const listaExibicao = document.getElementById('listaExibicao');

let armazenamentoTarefas = [];

function atualizarTela() {
    listaExibicao.innerHTML = '';

    for (let indice = 0; indice < armazenamentoTarefas.length; indice++) {
        const elementoCriado = criarElementoTarefa(armazenamentoTarefas[indice]);
        listaExibicao.appendChild(elementoCriado);
    }
}

function alternarStatusTarefa(idAlvo) {
    for (let indice = 0; indice < armazenamentoTarefas.length; indice++) {
        if (armazenamentoTarefas[indice].idIdentificador === idAlvo) {
            armazenamentoTarefas[indice].concluida = !armazenamentoTarefas[indice].concluida;
        }
    }
    atualizarTela();
}

function criarElementoTarefa(objetoTarefa) {
    const elementoLista = document.createElement('li');
    elementoLista.classList.add('itemTarefa');

    if (objetoTarefa.concluida) {
        elementoLista.classList.add('itemTarefaConcluida');
    }

    if (objetoTarefa.prioridade === 'baixa') {
        elementoLista.classList.add('prioridadeBaixa');
    } else if (objetoTarefa.prioridade === 'media') {
        elementoLista.classList.add('prioridadeMedia');
    } else if (objetoTarefa.prioridade === 'alta') {
        elementoLista.classList.add('prioridadeAlta');
    }

    const recipienteConteudo = document.createElement('div');
    recipienteConteudo.classList.add('conteudoTarefa');

    const caixaAlternancia = document.createElement('input');
    caixaAlternancia.type = 'checkbox';
    caixaAlternancia.classList.add('caixaSelecao');
    caixaAlternancia.checked = objetoTarefa.concluida;

    caixaAlternancia.addEventListener('change', function () {
        alternarStatusTarefa(objetoTarefa.idIdentificador);
    });

    const elementoTexto = document.createElement('span');
    elementoTexto.classList.add('textoTarefa');
    elementoTexto.textContent = objetoTarefa.descricao;

    recipienteConteudo.appendChild(caixaAlternancia);
    recipienteConteudo.appendChild(elementoTexto);
    elementoLista.appendChild(recipienteConteudo);

    return elementoLista;
}

function adicionarTarefa() {
    const descricaoTarefa = entradaDescricao.value.trim();
    const prioridadeTarefa = seletorPrioridade.value;

    if (descricaoTarefa === '') {
        return;
    }

    const novaTarefa = {
        idIdentificador: Date.now(),
        descricao: descricaoTarefa,
        prioridade: prioridadeTarefa,
        concluida: false
    };

    armazenamentoTarefas.push(novaTarefa);
    entradaDescricao.value = '';
    atualizarTela();
}

botaoAdicionar.addEventListener('click', adicionarTarefa);

entradaDescricao.addEventListener('keypress', function (eventoTecla) {
    if (eventoTecla.key === 'Enter') {
        adicionarTarefa();
    }
});