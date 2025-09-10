 Exercícios Práticos - Laços de Repetição (for, while, do...while, forEach)
===========================================================
*/

// ---------- FOR ----------

// 1. Use um `for` para exibir os números de 1 a 10.
for (let i = 1; i <= 10; i++) {
    console.log(i);                 

// 2. Use um `for` para exibir apenas os números pares de 0 a 20.
    if (i % 2 === 0) {
        console.log(i);         
// 3. Crie um `for` que exiba a tabuada do 5 (de 1 até 10).
    }
    console.log(`5 x ${i} = ${5 * i}`);     
// 4. Use um `for` para somar todos os números de 1 a 100 e exiba o resultado.
    let soma = 0;
    soma += i;      
// 5. Crie um `for` que exiba os elementos de um array `["a", "b", "c", "d"]`.
    const array = ["a", "b", "c", "d"];
    for (let j = 0; j < array.length; j++) {    
// 6. Use um `for` para exibir os quadrados dos números de 1 a 10.
        console.log(array[j]);
    }       
// 7. Crie um `for` que conte de 10 até 1 (contagem regressiva).
    console.log(i * i);
}       
// 8. Crie um `for` percorra um array de notas `[7, 8, 5, 10]` e exiba cada nota.
const notas = [7, 8, 5, 10];
for (let k = 0; k < notas.length; k++) {    
// 9. Crie um `for` que exiba apenas os múltiplos de 3 entre 1 e 30.
    console.log(notas[k]);      
// 10. Use um `for` para inverter e exibir os caracteres de uma string "JavaScript".
}
const str = "JavaScript";           
// ---------- WHILE ----------

// 11. Crie um `while` que exiba os números de 1 a 10.
let m = 1;
while (m <= 10) {       
// 12. Crie um `while` que exiba os números pares de 0 a 20.
    console.log(m);
    m++;    
// 13. Crie um `while` que conte de 10 até 1 (regressivo).
}
let n = 10;     
// 14. Crie um `while` que exiba os múltiplos de 5 de 0 até 50.
while (n >= 1) {
    console.log(n); 
// 15. Crie um `while` que exiba a soma dos números de 1 a 100.
    n--;
}               
// 16. Crie um `while` que percorra um array de nomes `["Ana", "Carlos", "João"]` e exiba cada nome.
const nomes = ["Ana", "Carlos", "João"];
let p = 0;  
// 17. Crie um `while` que exiba os números de 1 a 50, mas pule os múltiplos de 4.
while (p < nomes.length) {
    console.log(nomes[p]);
    p++;    
}           
// 18. Crie um `while` que exiba os dígitos de um número, por exemplo 123 → 1, 2, 3.
const numero = 123;
let numStr = numero.toString(); 
// 19. Crie um `while` que exiba o fatorial de 5 (5! = 120).
let fatorial = 1;
let q = 1;      
// 20. Crie um `while` que calcule a média dos valores de um array `[10, 20, 30, 40]`.
const valores = [10, 20, 30, 40];
let somaValores = 0;            
// ---------- DO...WHILE ----------

// 21. Crie um `do...while` que exiba os números de 1 a 10.
let r = 1;
do {
// 22. Crie um `do...while` que exiba os números pares de 0 a 20.
    console.log(r);
    r++;
}   while (r <= 10);
let s = 0;  
// 23. Crie um `do...while` que exiba os múltiplos de 7 até 70.
do {
    if (s % 2 === 0) {
        console.log(s);
    }
    s++;
} while (s <= 20);
let t = 7;
// 24. Crie um `do...while` que exiba a contagem regressiva de 5 até 1.
do {
    console.log(t);
    t += 7;
} while (t <= 70);
t = 5;          
// 25. Crie um `do...while` que pergunte uma senha até que o usuário acerte ("1234").
do {
    console.log(t);
    t--;
} while (t >= 1);
let senha;      
// 26. Crie um `do...while` que exiba a soma dos números de 1 a 50.
do {
    senha = prompt("Digite a senha:");
} while (senha !== "1234");
let somaDoWhile = 0;    
// 27. Crie um `do...while` que percorra os elementos de um array `[2, 4, 6, 8]` e exiba cada um.
let u = 1;
do {            
// 28. Crie um `do...while` que exiba os números ímpares de 1 a 15.
    somaDoWhile += u;
    u++;
} while (u <= 50);  
// 29. Crie um `do...while` que mostre os caracteres de uma string "Olá" um por um.
const palavra = "Olá";
let v = 0;  
// 30. Crie um `do...while` que simule uma contagem de vidas de um jogo (3 até 0).
do {
    console.log(palavra[v]);        
// ---------- FOREACH ----------

// 31. Use `forEach` para exibir todos os elementos do array `[1, 2, 3, 4]`.
    v++;
} while (v < palavra.length);
let vidas = 3;  
// 32. U  se `forEach` para exibir cada nome em `["Ana", "João", "Maria"]`.
const nomesForEach = ["Ana", "João", "Maria"];
nomesForEach.forEach(function(nome) {       
// 33. Use `forEach` para exibir cada elemento e seu índice no array `["a", "b", "c"]`.
    console.log(nome);
});
const letras = ["a", "b", "c"]; 
// 34. Use `forEach` para exibir o dobro de cada número em `[2, 4, 6, 8]`.
letras.forEach(function(letra, indice) {
    console.log(`Índice: ${indice}, Letra: ${letra}`);
}); 
// 35. Use `forEach` para somar todos os números de `[1, 2, 3, 4, 5]` e exibir o total.
const numeros = [2, 4, 6, 8];
numeros.forEach(function(num) { 
// 36. Use `forEach` para exibir apenas os números pares de `[1, 2, 3, 4, 5, 6]`.
    console.log(num * 2);
}           
// 37. Use `forEach` para exibir a quantidade de caracteres de cada palavra em `["carro", "casa", "sol"]`.
const nums = [1, 2, 3, 4, 5];
let total = 0;      
// 38. Use `forEach` para criar uma string com todos os elementos de `[ "JS", "é", "top" ]` separados por espaço.
const palavras = ["carro", "casa", "sol"];          
// 39. Use `forEach` para calcular o quadrado de cada número em `[1, 2, 3, 4]`.
palavras.forEach(function(palavra) {
    console.log(palavra.length);
});         
// 40. Use `forEach` para exibir a soma acumulada dos números de `[10, 20, 30]`.
nums.forEach(function(n) {
    total += n;
});             