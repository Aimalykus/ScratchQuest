// curriculum/control.js - Currículo de Controle
const controlCurriculum = {
  id: 'control',
  title: 'Fundamentos de Controle',
  description: 'Aprenda a controlar o fluxo do seu código com pausas, repetições, condições e clones.',
  totalPoints: 120,
  steps: [
    {
      id: 'A',
      title: 'Tempo e Pausa',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Tempo e pausa',
          content: 'Esse bloco faz o código dar uma pausa.\n\nÉ como dizer para o personagem: "faça isso, depois espere um pouquinho, e só então faça a próxima coisa".'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Usando Esperas',
          content: 'Aprenda a usar blocos de espera para controlar o tempo nos seus projetos.',
          src: '/videos/esperas.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 1 – Fala com pausa',
          content: 'Use blocos de controle junto com blocos que você já conhece.\n\n1. Faça o sprite dizer algo.\n2. Coloque "espere 1 seg".\n3. Depois faça o sprite dizer outra frase.\n4. Experimente mudar o número do "espere" para ver a diferença.'
        }
      ]
    },
    {
      id: 'B',
      title: 'Repetir Ações',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Repetir ações',
          content: 'Esses blocos fazem algo acontecer várias vezes, sem você precisar montar o mesmo código muitas vezes.\n\n"repita 10 vezes" executa o que está dentro só aquele número de vezes.\n\n"sempre" repete para sempre enquanto o projeto estiver rodando.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Repetição de Ações',
          content: 'Aprenda a usar blocos de repetição para automatizar ações.',
          src: '/videos/repeticoes.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 2 – Passos repetidos',
          content: 'Use blocos de controle com movimento/aparência.\n\n1. Crie um "repita 10 vezes".\n2. Dentro dele, coloque um bloco de movimento ou de fala.\n3. Veja o sprite repetir a ação automaticamente sem você copiar blocos.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 3 – Animação infinita',
          content: 'Use sempre.\n\n1. Crie um bloco "sempre".\n2. Dentro, faça o sprite se mover um pouco ou mudar de fantasia.\n3. Clique na bandeira verde e veja a ação acontecer o tempo todo, até você parar o projeto.'
        }
      ]
    },
    {
      id: 'C',
      title: 'Condições',
      points: 30,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Condições: só se algo acontecer',
          content: 'Esses blocos usam perguntas do tipo "se isso acontecer, faça aquilo".\n\n"se ... então" executa os blocos de dentro apenas quando a condição é verdadeira.\n\n"se ... então / senão" faz uma coisa quando a condição é verdadeira e outra quando é falsa.\n\n"espere até que ..." faz o código ficar parado até a condição acontecer.\n\n"repita até que ..." continua repetindo o que está dentro até que a condição vire verdadeira.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Tomando Decisões com Condições',
          content: 'Aprenda a usar blocos condicionais para criar lógica nos seus projetos.',
          src: '/videos/condicoes.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 4 – Decisão simples',
          content: 'Use um bloco "se ... então".\n\n1. Escolha uma condição simples (por exemplo, "se estiver tocando na borda", usando sensores).\n2. Dentro do "se", faça o sprite voltar ou dizer algo.\n3. Teste para ver que só acontece quando a condição é verdadeira.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 5 – Esperar o momento certo',
          content: 'Use "espere até que".\n\n1. Faça o sprite dizer "Estou esperando...".\n2. Use "espere até que" com uma condição (por exemplo, uma tecla ser pressionada).\n3. Depois, faça o sprite dizer "Agora sim!".'
        }
      ]
    },
    {
      id: 'D',
      title: 'Parar Tudo',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Parar tudo',
          content: 'Esse bloco é como um botão de parar dentro do código.\n\nCom a opção "todos", ele faz todos os scripts do projeto pararem de rodar.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Controlando a Execução',
          content: 'Aprenda a usar blocos para parar a execução do seu projeto.',
          src: '/videos/parar-tudo.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 6 – Botão de fim',
          content: 'Use "pare todos".\n\n1. Crie uma animação simples que se repete com "sempre".\n2. Em outro script, use um evento (por exemplo, "quando a tecla espaço for pressionada") e coloque "pare todos".\n3. Teste: a animação deve parar quando você apertar a tecla escolhida.'
        }
      ]
    },
    {
      id: 'E',
      title: 'Clones',
      points: 30,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Clones',
          content: 'Clones são cópias temporárias do personagem, criadas pelo código.\n\n"crie clone de [este ator]" faz nascer uma cópia do sprite.\n\n"quando eu começar como um clone" é o início do código que cada cópia vai seguir.\n\n"apague este clone" faz a cópia desaparecer quando não for mais precisa.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Trabalhando com Clones',
          content: 'Aprenda a criar e gerenciar clones para criar múltiplas cópias de sprites.',
          src: '/videos/clones.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 7 – Estrelas que aparecem e somem',
          content: 'Use blocos de clones.\n\n1. Crie um script que, de tempos em tempos, usa "crie clone de [este ator]".\n2. Em "quando eu começar como um clone", faça o clone aparecer, talvez se mover um pouco, e depois usar "apague este clone".\n3. Observe várias cópias surgindo e sumindo sem você precisar duplicar manualmente o sprite.'
        }
      ]
    }
  ]
};

export default controlCurriculum;