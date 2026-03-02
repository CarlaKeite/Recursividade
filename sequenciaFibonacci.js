//implementacao recursiva simples
function fibonacci(n) {
    if (n === 0) return 0; // caso base
    if (n === 1) return 1; // caso base

    return fibonacci(n - 1) + fibonacci(n - 2);
}

//complexidade

T(n) = T(n-1) + T(n-2) + O(1)

//Otimização com Memoization

function fibonacciMemo(n, memo = {}) {
    if (n in memo) return memo[n];

    if (n === 0) return 0;
    if (n === 1) return 1;

    memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
    return memo[n];
}

