//SOMA DOS ELEMENTOS DE UMA LISTA ENCADEADA
//Estrutura

class NodeLista {
    constructor(valor) {
        this.valor = valor;
        this.next = null;
    }
}

//Funcao Recursiva

function somaLista(node) {
    if (node === null) {
        return 0; // caso base
    }

    return node.valor + somaLista(node.next);
}

