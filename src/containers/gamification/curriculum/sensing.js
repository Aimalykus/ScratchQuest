// curriculum/sensing.js - Currículo de Sensores
const sensingCurriculum = {
  id: 'sensing',
  title: 'Fundamentos de Sensores',
  description: 'Aprenda a fazer seu projeto interagir com o usuário e o ambiente através de toque, cores, perguntas, mouse, teclado e sensores de tempo.',
  totalPoints: 130,
  steps: [
    {
      id: 'A',
      title: 'Tocar e Distância',
      points: 30,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Tocar e distância',
          content: 'Esses blocos deixam o Scratch "sentir" se o personagem está encostando em algo ou perto de algo.\n\nEle pode perceber se está tocando em outro ator, em uma cor do cenário ou se está perto do mouse, usando a distância.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Detectando Toque e Distância',
          content: 'Aprenda a usar blocos de sensores para detectar colisões e proximidade.',
          src: '/videos/toque-distancia.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 1 – Pegando o ponteiro',
          content: 'Use blocos de sensores junto com outros blocos.\n\n1. Faça o sprite se mover em direção ao ponteiro do mouse.\n2. Use "tocando em [ponteiro do mouse]?" dentro de um "se ... então".\n3. Quando estiver tocando, faça o sprite dizer "Te peguei!".'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 2 – Zona colorida',
          content: 'Use blocos de cor.\n\n1. Crie uma área colorida no cenário.\n2. Use "tocando na cor [ ]?" para verificar se o sprite entrou nessa área.\n3. Se estiver tocando na cor, faça o sprite mudar de fantasia ou falar algo.'
        }
      ]
    },
    {
      id: 'B',
      title: 'Perguntas, Resposta, Teclado e Mouse',
      points: 30,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Perguntas, resposta, teclado e mouse',
          content: 'Aqui o Scratch pode conversar com quem está jogando e perceber teclado e mouse.\n\nEle pode fazer perguntas, guardar o que a pessoa escreveu em resposta, perceber se uma tecla ou o mouse estão pressionados e saber onde o mouse está no palco.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Interagindo com o Usuário',
          content: 'Aprenda a usar blocos para perguntar e detectar ações do teclado e mouse.',
          src: '/videos/perguntas-teclado-mouse.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 3 – Pergunta e saudação',
          content: 'Use pergunte e resposta.\n\n1. Use "pergunte [Qual o seu nome?] e espere".\n2. Depois faça o sprite dizer algo como "Olá, [resposta]!".\n3. Teste escrevendo nomes diferentes.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 4 – Seguir o mouse com condição',
          content: 'Use sensores do mouse.\n\n1. Faça o sprite apontar para o mouse.\n2. Use "se [mouse pressionado?] então" para que ele só se mova quando o botão do mouse estiver apertado.\n3. Observe que o personagem só segue de verdade quando você clica e segura.'
        }
      ]
    },
    {
      id: 'C',
      title: 'Arrastar e Controlar com o Mouse',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Arrastar e controlar com o mouse',
          content: 'Esse bloco diz se o personagem pode ser arrastado com o mouse ou não.\n\nCom "arrastável", quem está jogando pode pegar o sprite e arrastar pelo palco.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Criando Objetos Arrastáveis',
          content: 'Aprenda a usar o modo de arrasto para criar interações diretas com o mouse.',
          src: '/videos/arrastavel.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 5 – Peças arrastáveis',
          content: 'Use o modo de arrasto.\n\n1. Escolha um sprite que será uma "peça" (por exemplo, um bloco de quebra‑cabeça).\n2. Use "defina modo de arrasto para [arrastável]".\n3. Teste arrastar a peça pelo palco e combine com áreas coloridas (sensores de cor) para criar um mini quebra‑cabeça.'
        }
      ]
    },
    {
      id: 'D',
      title: 'Som e Tempo',
      points: 30,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Som e tempo',
          content: 'Esses blocos medem som e tempo.\n\n"ruído" mostra o quanto de som o microfone está ouvindo.\n\n"cronômetro" conta quantos segundos se passaram desde que foi iniciado.\n\n"zere o cronômetro" volta o contador para zero.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Sensores de Som e Tempo',
          content: 'Aprenda a usar o microfone e o cronômetro para criar jogos interativos.',
          src: '/videos/som-tempo.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 6 – Jogo de grito',
          content: 'Use ruído.\n\n1. Zere o cronômetro se quiser marcar tempo.\n2. Crie um "se [ruído > número] então" para o sprite reagir quando você falar alto ou bater palmas.\n3. Faça o sprite dizer "Que barulho!" quando o ruído estiver alto.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 7 – Corrida contra o tempo',
          content: 'Use o cronômetro.\n\n1. Quando a bandeira verde for clicada, use "zere o cronômetro".\n2. Crie um jogo simples (por exemplo, chegar até um ponto do palco).\n3. Quando o jogador terminar, faça o sprite dizer "Você levou [cronômetro] segundos!".'
        }
      ]
    },
    {
      id: 'E',
      title: 'Informações do Projeto e Usuário',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Informações do projeto e usuário',
          content: 'Esses blocos trazem informações prontas que o Scratch já sabe.\n\nEle pode dizer qual é o número do cenário atual, qual é o ano, quantos dias passaram desde 2000 e o nome de usuário de quem está usando a conta no site.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Informações do Sistema',
          content: 'Aprenda a acessar informações do projeto, data e usuário.',
          src: '/videos/informacoes-sistema.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 8 – Mensagem personalizada',
          content: 'Use informações do projeto.\n\n1. Faça o sprite dizer o ano atual.\n2. Depois faça ele dizer o nome de usuário (ou outra informação disponível).\n3. Combine com "pergunte" e "resposta" para criar uma mensagem divertida com nome da pessoa e ano.'
        }
      ]
    }
  ]
};

export default sensingCurriculum;