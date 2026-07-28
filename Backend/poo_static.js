/*
O que é static?

- A palavra-chave `static` em JavaScript é usada para definir propeiedades e métodos que pertecem a própria classe,
em vez de pertencerem a instâncias específicas desta classe. 

- Quando você decalara uma propriedade ou método com `static`, você precisa criar um objeto (instância) de classe para acessa-lo.
Em vez disso, você pode chamá-lo diretamente na classe.  
*/

class Pessoa {
    static numeroDePessoas = 0;

    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
        Pessoa.numeroDePessoas++;
    }

    static saudacao() {
        console.log("Olá, eu sou uma classe!");
    }
}

const pessoa1 = new Pessoa("Daniel", 20);
const pessoa2 = new Pessoa("João Pedro", 18);
const pessoa3 = new Pessoa("João Paulo", 25);

console.log(Pessoa.numeroDePessoas);

class Aluno extends Pessoa{
    constructor(nome, idade, matricula) {
        super(nome, idade);
        this.matricula = matricula;
    }
}
const aluno1 = new Aluno("Pedro", 22, "456123");
console.log(aluno1);
