class Personagem {
    constructor(nome, descricao) {
        this.nome = nome;
        this.descricao = descricao;
        this.pontos = 0;
    }
}

const personagem1 = new Personagem("Mago Supremo", "Inteligente e estratégico");
const personagem2 = new Personagem("Guerreiro Brutal", "Forte e corajoso");
const personagem3 = new Personagem("Inventor Maluco", "Criativo e imprevisível");


const personagens = [personagem1, personagem2, personagem3];


function calcularResultado() {

    personagens.forEach(p => p.pontos = 0);

    for (let i = 1; i <= 10; i++) {

        let resposta = document.getElementById("pergunta" + i).value;

        if (resposta === "A") {
            personagem1.pontos += 3;
            personagem2.pontos += 1;
            personagem3.pontos += 2;
        } else if (resposta === "B") {
            personagem1.pontos += 1;
            personagem2.pontos += 3;
            personagem3.pontos += 2;
        } else if (resposta === "S") {
            personagem1.pontos = 0;
            personagem2.pontos = 0;
            personagem3.pontos = 0;
        } else {
            personagem1.pontos += 2;
            personagem2.pontos += 1;
            personagem3.pontos += 3;
        }
    }

    let vencedor = personagens[0];

    for (let i = 1; i < personagens.length; i++) {
        if (personagens[i].pontos > vencedor.pontos) {
            vencedor = personagens[i];
        } else if (personagens[i].pontos === 0) {
            alert('Você precisa marcar todas as opções')
            return;
        }
    }

    document.getElementById("resultado").innerHTML =
        "Você é: " + vencedor.nome + "<br>" +
        vencedor.descricao + "<br>" +
        "Pontuação: " + vencedor.pontos;
}