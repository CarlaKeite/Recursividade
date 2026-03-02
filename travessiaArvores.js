//Estrutura de nó
class Node {
    constructor(valor) {
        this.valor = valor;
        this.left = null;
        this.right = null;
    }
}

//In-Order (Esquerda → Raiz → Direita)

function inOrder(node) {
    if (node !== null) {
        inOrder(node.left);
        console.log(node.valor);
        inOrder(node.right);
    }
}

//Pre-Order (Raiz → Esquerda → Direita)

function preOrder(node) {
    if (node !== null) {
        console.log(node.valor);
        preOrder(node.left);
        preOrder(node.right);
    }
}

//Post-Order (Esquerda → Direita → Raiz)

function postOrder(node) {
    if (node !== null) {
        postOrder(node.left);
        postOrder(node.right);
        console.log(node.valor);
    }
}

