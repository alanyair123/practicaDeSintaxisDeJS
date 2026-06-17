  function generarFibonacci(n) {
    if (n <= 0) {
        return [];
    }
    if (n === 1) {
        return [ 0 ];
    }
    
    let resultado = [ 0, 1 ];
    
    for (let i = 2; i < n; i++) {
        resultado.push(resultado[i - 1] + resultado[i - 2]);
    }
    return resultado;
}


console.log("Comprobación n = 1:", generarFibonacci(1)); 
console.log("Comprobación n = 2:", generarFibonacci(2)); 
console.log("Comprobación n = 10:", generarFibonacci(10)); 


