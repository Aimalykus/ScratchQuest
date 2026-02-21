// curriculum/operators.js - Currículo de Operadores
const operatorsCurriculum = {
  id: 'operators',
  title: 'Fundamentos de Operadores',
  description: 'Aprenda a fazer cálculos matemáticos, comparações, trabalhar com texto e lógica para criar projetos mais inteligentes.',
  totalPoints: 110,
  steps: [
    {
      id: 'A',
      title: 'Contas Básicas',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Contas básicas',
          content: 'Esses blocos fazem contas de matemática dentro do Scratch.\n\nEles servem para calcular números que depois podem ir para movimento, tamanho, tempo, pontos do jogo e muito mais.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Operações Matemáticas',
          content: 'Aprenda a usar os blocos de adição, subtração, multiplicação e divisão.',
          src: '/videos/contas-basicas.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 1 – Calculadora de fala',
          content: 'Use apenas operadores junto com aparência.\n\n1. Monte um bloco () + () com números simples (por exemplo, 3 e 5).\n2. Faça o sprite "dizer" o resultado usando o bloco de fala e o operador dentro dele.\n3. Troque os operadores para testar soma, subtração, multiplicação e divisão.'
        }
      ]
    },
    {
      id: 'B',
      title: 'Número Aleatório',
      points: 15,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Número aleatório',
          content: 'Esse bloco escolhe um número surpresa entre dois valores que você escolher.\n\nÉ como pedir para o Scratch sortear um número, ótimo para jogos, sorteios e movimentos diferentes.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Usando Aleatoriedade',
          content: 'Aprenda a usar números aleatórios para criar surpresas nos seus projetos.',
          src: '/videos/numero-aleatorio.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 2 – Sorteio de passos',
          content: 'Use o número aleatório com movimento.\n\n1. Use "mova (número aleatório entre 1 e 10) passos".\n2. Clique várias vezes e observe que o sprite anda uma distância diferente a cada vez.\n3. Peça para os alunos adivinharem qual número foi sorteado olhando o tamanho do movimento.'
        }
      ]
    },
    {
      id: 'C',
      title: 'Comparações e Lógica',
      points: 30,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Comparações e lógica',
          content: 'Esses blocos fazem perguntas de comparação e combinam respostas de sim/não.\n\n>, < e = comparam dois valores (por exemplo, "minha pontuação é maior que 10?").\n\ne, ou e não juntam condições: "as duas coisas são verdadeiras", "pelo menos uma é verdadeira" ou "é o contrário disso".'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Operadores Lógicos',
          content: 'Aprenda a usar comparações e operadores lógicos para tomar decisões.',
          src: '/videos/comparacoes-logica.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 3 – Adivinhe o número',
          content: 'Use comparações com número aleatório.\n\n1. Sorteie um número com "número aleatório entre 1 e 10" e guarde em uma variável.\n2. Use "se (palpite = número sorteado) então" para o sprite dizer "Acertou!".\n3. Use "se (palpite < número sorteado)" ou >, para o sprite dar dicas de "maior" ou "menor".'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 4 – Condição dupla',
          content: 'Use e e ou.\n\n1. Crie uma condição como (pontos > 5) e (pontos < 10).\n2. Se for verdadeira, faça o sprite dizer "Você está no meio do caminho!".\n3. Depois troque para "ou" e discuta com as crianças o que muda.'
        }
      ]
    },
    {
      id: 'D',
      title: 'Texto (Strings)',
      points: 25,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Texto (strings)',
          content: 'Esses blocos trabalham com palavras e frases.\n\nEles servem para juntar textos, pegar só uma letra, contar quantas letras tem uma palavra e descobrir se um texto contém outra palavra ou letra.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Trabalhando com Texto',
          content: 'Aprenda a manipular palavras e frases usando operadores de texto.',
          src: '/videos/operadores-texto.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 5 – Construindo frases',
          content: 'Use operadores de texto com perguntas.\n\n1. Pergunte o nome da pessoa com "pergunte" e use "resposta".\n2. Use "junte" para formar uma frase como "Olá, " + nome.\n3. Mostre a frase com um bloco de fala.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 6 – Caça à letra',
          content: 'Use "contém" e "tamanho de".\n\n1. Peça um texto ao jogador (por exemplo, o nome de um animal).\n2. Use "[resposta] contém [a]?" em um "se ... então" para dizer se a palavra tem a letra A.\n3. Use "tamanho de [resposta]" para o sprite dizer quantas letras tem.'
        }
      ]
    },
    {
      id: 'E',
      title: 'Contas Especiais',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Contas especiais',
          content: 'Esses operadores são um pouco mais avançados, mas podem ser mostrados de forma simples.\n\n"resto de () por ()" diz o que sobra em uma divisão, útil para descobrir se um número é par ou ímpar.\n\n"arredondamento de ()" aproxima o número para o inteiro mais perto.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Operadores Avançados',
          content: 'Aprenda a usar resto e arredondamento para cálculos mais específicos.',
          src: '/videos/contas-especiais.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 7 – Número par ou ímpar',
          content: 'Use resto de.\n\n1. Pegue um número (escolhido ou sorteado).\n2. Calcule "resto de (número) por 2".\n3. Se o resto for 0, o sprite diz "par"; se for diferente de 0, diz "ímpar".'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 8 – Altura arredondada',
          content: 'Use arredondamento de.\n\n1. Pergunte a altura de alguém em metros (ex: 1.73).\n2. Use "arredondamento de (altura)" para transformar em um número inteiro.\n3. Faça o sprite dizer "Sua altura arredondada é X metros!".'
        }
      ]
    }
  ]
};

export default operatorsCurriculum;