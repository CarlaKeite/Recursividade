//implementacao
function fatorial(n) {
    if (n < 0) {
        throw new Error("Número deve ser positivo");
    }

    // Caso base
    if (n === 0 || n === 1) {
        return 1;
    }

    // Chamada recursiva
    return n * fatorial(n - 1);
}

console.log(fatorial(5)); // 120

//Complexidade
T(n) = T(n-1) + O(1)