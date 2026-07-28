/*
O que é uma herança em JS?

- Herança em JavaScript é um mecanismo que permite que uma classe (chamada classe filha ou subclasse) 
herde propriedades e métodos de outra classe (chamada classe pai o super classe).

- Em outras palavras, é uma forma de reutilizar código  entre classes, sem precisar reescreve-lo.   
*/

class Person {
    constructor (nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    saudacao() {
        console.log(
            `Olá, meu nome é ${this.nome} e eu tenho ${this.idade} anos.`
        );
    }
};

class Aluno extends Person {
    constructor (nome, idade, matrícula) {
        super (nome, idade);
        this.matrícula = matrícula;
    }

    estudar() {
        console.log(
            `${this.nome} está estudando com a matrícula ${this.matrícula}.`
        );
    } 
}

const aluno = new Aluno("Daniel", 20, 123.456);
aluno.saudacao();
aluno.estudar();
