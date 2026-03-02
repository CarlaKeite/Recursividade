//implementacao

function torreDeHanoi(n, origem, destino, auxiliar) {
    if (n === 1) {
        console.log(`Mover disco 1 de ${origem} para ${destino}`);
        return;
    }

    torreDeHanoi(n - 1, origem, auxiliar, destino);

    console.log(`Mover disco ${n} de ${origem} para ${destino}`);

    torreDeHanoi(n - 1, auxiliar, destino, origem);
}

//Número de movimentos
2^n - 1