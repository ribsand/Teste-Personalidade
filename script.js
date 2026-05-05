const perguntas = [
    { id: 1, texto: "Digo muitas vezes SIM, quando no fundo quero dizer NÃO.", categoria: "passiva" },
    { id: 2, texto: "Defendo os meus direitos sem atentar contra os direitos dos outros.", categoria: "assertiva" },
    { id: 3, texto: "Quando não conheço bem uma pessoa prefiro dissimular aquilo que penso ou sinto.", categoria: "manipulacao" },
    { id: 4, texto: "Sou, a maior parte das vezes, autoritário e decidido.", categoria: "agressiva" },
    { id: 5, texto: "Geralmente, é mais fácil e mais engenhoso actuar por interposta pessoa do que directamente.", categoria: "manipulacao" },
    { id: 6, texto: "Não receio criticar os outros e dizer-lhes aquilo que penso.", categoria: "agressiva" },
    { id: 7, texto: "Não ouso recusar certas tarefas que não fazem parte das minhas atribuições.", categoria: "passiva" },
    { id: 8, texto: "Não tenho receio de manifestar a minha opinião, mesmo face a interlocutores hostis.", categoria: "assertiva" },
    { id: 9, texto: "Quando há debate, prefiro retrair-me e 'ver o que é que a coisa dá'.", categoria: "manipulacao" },
    { id: 10, texto: "Várias vezes sou censurado por ter espírito de contradição.", categoria: "agressiva" },
    { id: 11, texto: "Tenho dificuldade em escutar os outros.", categoria: "agressiva" },
    { id: 12, texto: "Faço tudo o que posso para ficar 'no segredo dos deuses' e tenho-me dado bem com isso.", categoria: "manipulacao" },
    { id: 13, texto: "Consideram-me, em geral, bastante 'ardiloso' e hábil nas relações com os outros.", categoria: "manipulacao" },
    { id: 14, texto: "Mantenho com os outros relações mais fundadas sobre a confiança do que sobre a dominação ou o calculismo.", categoria: "assertiva" },
    { id: 15, texto: "Prefiro nunca pedir ajuda a um colega, ele poderá pensar que eu não sou competente.", categoria: "passiva" },
    { id: 16, texto: "Sou tímido e tenho grandes bloqueios quando tenho que realizar uma acção pouco habitual.", categoria: "passiva" },
    { id: 17, texto: "Chamam-me 'sopinhas de leite', fico enervado e isso faz com que os outros se riam.", categoria: "passiva" },
    { id: 18, texto: "Sinto-me bastante à vontade nas relações face a face.", categoria: "assertiva" },
    { id: 19, texto: "Faço 'fitas' muitas vezes; é a melhor maneira de conseguir o que quero.", categoria: "manipulacao" },
    { id: 20, texto: "Sou um tagarela e corto a palavra aos outros sem me dar conta disso.", categoria: "agressiva" },
    { id: 21, texto: "Sou ambicioso e estou pronto a fazer o que for necessário para realizar os meus objectivos.", categoria: "agressiva" },
    { id: 22, texto: "Em geral, sei a quem recorrer e quando fazê-lo; é importante para ser bem sucedido.", categoria: "manipulacao" },
    { id: 23, texto: "Em caso de desacordo, procuro compromissos realistas assentes na base dos interesses mútuos.", categoria: "assertiva" },
    { id: 24, texto: "Prefiro 'pôr as cartas na mesa'.", categoria: "assertiva" },
    { id: 25, texto: "Tenho tendência para deixar para mais tarde as coisas que tenho para fazer.", categoria: "passiva" },
    { id: 26, texto: "Deixo, muitas vezes, um trabalho a meio sem o acabar.", categoria: "passiva" },
    { id: 27, texto: "Em geral, mostro aquilo que sou, sem dissimular os meus sentimentos.", categoria: "assertiva" },
    { id: 28, texto: "É preciso muita coisa para me intimidarem.", categoria: "agressiva" },
    { id: 29, texto: "Meter medo aos outros pode ser um bom meio para garantir o poder.", categoria: "agressiva" },
    { id: 30, texto: "Quando 'me levam à certa' uma vez, vingo-me na seguinte.", categoria: "agressiva" },
    { id: 31, texto: "Quando se critica alguém, é muito eficaz censurar-lhe o facto de ele não seguir os seus próprios princípios.", categoria: "manipulacao" },
    { id: 32, texto: "Sei tirar partido do 'sistema'; sou 'desenrascado'.", categoria: "manipulacao" },
    { id: 33, texto: "Sou capaz de ser eu próprio, continuando a ser aceite socialmente.", categoria: "assertiva" },
    { id: 34, texto: "Quando não estou de acordo sei dizê-lo desapaixonadamente e com clareza.", categoria: "assertiva" },
    { id: 35, texto: "Preocupo-me em não incomodar os outros.", categoria: "passiva" },
    { id: 36, texto: "Tenho sérias dificuldades em fazer opções.", categoria: "passiva" },
    { id: 37, texto: "Não gosto de ser a única pessoa dentro de um grupo a pensar de determinada maneira.", categoria: "passiva" },
    { id: 38, texto: "Não tenho receio de falar em público.", categoria: "assertiva" },
    { id: 39, texto: "A vida 'é uma selva'.", categoria: "agressiva" },
    { id: 40, texto: "Não tenho receio de enfrentar os desafios perigosos e arriscados.", categoria: "agressiva" },
    { id: 41, texto: "Criar conflitos pode ser mais eficaz do que reduzir as tensões.", categoria: "manipulacao" },
    { id: 42, texto: "A franqueza é a melhor maneira de ganharmos confiança nas nossas relações com os outros.", categoria: "manipulacao" },
    { id: 43, texto: "Sei escutar e não corto a palavra aos outros.", categoria: "assertiva" },
    { id: 44, texto: "Levo até ao fim aquilo que decidi fazer.", categoria: "assertiva" },
    { id: 45, texto: "Não tenho medo de expressar os meus sentimentos, tal e qual como os sinto.", categoria: "assertiva" },
    { id: 46, texto: "Tenho jeito 'para levar as pessoas' e fazê-las aderir às minhas ideias.", categoria: "manipulacao" },
    { id: 47, texto: "Sei elogiar as pessoas para obter o que pretendo.", categoria: "manipulacao" },
    { id: 48, texto: "Tenho dificuldade em controlar o tempo em que estou no uso da palavra.", categoria: "agressiva" },
    { id: 49, texto: "Sei manejar bem a ironia mordaz.", categoria: "agressiva" },
    { id: 50, texto: "Sou servil e tenho uma vida simples; às vezes até me deixo explorar um pouco.", categoria: "passiva" },
    { id: 51, texto: "Gosto mais de observar do que de participar.", categoria: "passiva" },
    { id: 52, texto: "Gosto mais de estar nos 'bastidores' do que na primeira fila.", categoria: "passiva" },
    { id: 53, texto: "Não penso que a manipulação seja uma solução eficaz.", categoria: "assertiva" },
    { id: 54, texto: "Não é necessário anunciar depressa demais as nossas intenções; isso pode causar-nos dissabores.", categoria: "manipulacao" },
    { id: 55, texto: "Choco muitas vezes as pessoas com as minhas atitudes.", categoria: "agressiva" },
    { id: 56, texto: "Prefiro ser lobo a ser cordeiro.", categoria: "agressiva" },
    { id: 57, texto: "Para obter o que pretendo, utilizo muitas vezes a manipulação, é a forma mais prática.", categoria: "manipulacao" },
    { id: 58, texto: "Sei, em geral, protestar com eficácia, sem agressividade excessiva.", categoria: "assertiva" },
    { id: 59, texto: "Penso que os problemas não podem ser realmente resolvidos sem procurarmos as suas causas profundas.", categoria: "passiva" },
    { id: 60, texto: "Não gosto de ser mal visto.", categoria: "passiva" }
];

let pontuacao = { passiva: 0, agressiva: 0, manipulacao: 0, assertiva: 0 };
let indiceAtual = 0;
let historicoRespostas = [];

function atualizarInterface() {
    const elTexto = document.getElementById("pergunta-texto");
    const elNum = document.getElementById("num-atual");
    const btnVoltar = document.getElementById("btn-voltar");

    if (indiceAtual < perguntas.length) {
        elTexto.innerText = perguntas[indiceAtual].texto;
        elNum.innerText = indiceAtual + 1;
        btnVoltar.style.display = indiceAtual > 0 ? "inline-block" : "none";
    } else {
        exibirResultado();
    }
}

function responder(escolha) {
    historicoRespostas.push(escolha);
    if (escolha === 'Concordo') {
        const cat = perguntas[indiceAtual].categoria;
        pontuacao[cat]++;
    }
    indiceAtual++;
    atualizarInterface();
}

function voltarAtras() {
    if (indiceAtual > 0) {
        indiceAtual--;
        const ultimaEscolha = historicoRespostas.pop();
        if (ultimaEscolha === 'Concordo') {
            const cat = perguntas[indiceAtual].categoria;
            pontuacao[cat]--;
        }
        atualizarInterface();
    }
}

function exibirResultado() {
    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("progresso").style.display = "none";
    document.getElementById("resultado").style.display = "block";

    const perfis = Object.keys(pontuacao);
    const vencedor = perfis.reduce((a, b) => pontuacao[a] > pontuacao[b] ? a : b);

    const labels = {
        passiva: "Atitude Passiva ou Submissa",
        agressiva: "Atitude Agressiva",
        manipulacao: "Atitude de Manipulação",
        assertiva: "Atitude Assertiva"
    };

    document.getElementById("perfil-vencedor").innerText = labels[vencedor];
    document.getElementById("detalhes-pontuacao").innerHTML = `
        <p>• Passiva: ${pontuacao.passiva}/15</p>
        <p>• Agressiva: ${pontuacao.agressiva}/15</p>
        <p>• Manipulação: ${pontuacao.manipulacao}/15</p>
        <p>• Assertiva: ${pontuacao.assertiva}/15</p>
        <hr>
        <p style="font-size: 0.9rem; color: #666;">
            <strong>Nota do PDF:</strong> Se o perfil vencedor for o Assertivo, o segundo valor mais alto indica como costuma reagir sob grande stress.
        </p>
    `;
}

window.onload = atualizarInterface;