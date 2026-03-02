//BUSCA EM ÁRVORE BINÁRIA DE BUSCA (BST)
function buscarBST(node, valor) {
    if (node === null) {
        return false; // não encontrado
    }

    if (valor === node.valor) {
        return true;
    }

    if (valor < node.valor) {
        return buscarBST(node.left, valor);
    } else {
        return buscarBST(node.right, valor);
    }
}
