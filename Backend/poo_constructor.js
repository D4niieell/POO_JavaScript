/*
1) O que são constructores em JS

2) Constructores são funções usadas para criar e inicializar objetos

3) De forma mais simples: é uma receita para criar objetos   
*/

class Person {
    constructor (nome, idade) {
        this.nome = nome;
        this.idade = idade;

    }
};

const person1 = new Person ("Daniel", 20);
const person2 = new Person ("João Pedro", 19);

console.log(person1);
console.log(person2);

const objeto = {
    person: (nome, idade) => {
        return {
            nome: nome,
            nome: idade,
        };
    },
};

/*
Vantagens de usar constructores:
- código mais limpo 
- código mais organizado
- código mais fácil de manter
- código mais reutilizável
- código mais escálavel
*/

/*
Desvantagens de usar constructores:
- código mais verboso
- código mais complexo
- código mais difícil de ler
- código mais difícil de depurar
- código mais difícil de testar
*/