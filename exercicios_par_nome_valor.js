/*
===========================================================
Exercícios Práticos - Par Nome/Valor
===========================================================
*/

// 1. Declare uma variável string e exiba seu valor no console.
const minhaString = "Olá, Mundo!";
// 2. Crie um objeto com pelo menos 3 pares nome/valor e exiba uma das propriedades.
const meuObjeto = { nome: 'João', idade: 28, cidade: 'Curitiba' };  
// 3. Crie um array com 5 elementos e exiba o terceiro elemento.
const meuArray = [10, 20, 30, 40, 50];
console.log(meuArray[2]); // Exibe o terceiro elemento (30)
// 4. Crie um objeto e adicione uma nova propriedade dinamicamente.
meuObjeto.profissao = 'Engenheiro';
// 5. Mostre como acessar um valor de um objeto usando colchetes e uma variável.
const chave = 'nome';
console.log(meuObjeto[chave]); // Acessa a propriedade 'nome' usando colchetes e variável
// 6. Crie uma função que recebe um objeto e exibe as chaves e valores (usando for...in).
function exibirChavesValores(obj) {
// 7. Declare um objeto aninhado (objeto dentro de objeto) e exiba um valor profundo.
    for (let chave in obj) {
        console.log(`${chave}: ${obj[chave]}`);
    }
// 8. Crie um array e mostre que o índice é o nome e o valor é o conteúdo.
    const pessoa = {        
        nome: 'Maria',
        idade: 32,
// 9. Crie uma variável com escopo global e outra local dentro de função e mostre seus valores.
        endereco: { 
// 10. Modifique o valor de uma propriedade de um objeto e exiba antes e depois.
            rua: 'Av. Brasil',