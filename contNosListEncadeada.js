//CONTAGEM DE NÓS EM LISTA ENCADEADA
//Implementação

function contarNos(node) {
    if (node === null) {
        return 0;
    }

    return 1 + contarNos(node.next);
}