// curriculum/events.js - Currículo de Eventos
const eventsCurriculum = {
  id: 'events',
  title: 'Fundamentos de Eventos',
  description: 'Aprenda a controlar quando e como seu código executa, respondendo a cliques, teclas, sons e mensagens.',
  totalPoints: 75,
  steps: [
    {
      id: 'A',
      title: 'Iniciar o Projeto',
      points: 15,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Iniciar o projeto',
          content: 'Esse bloco é como o botão de ligar do seu código.\n\nQuando a bandeira verde é clicada, tudo o que estiver embaixo desse bloco começa. É o jeito mais comum de iniciar o jogo ou a animação.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Iniciando com a Bandeira Verde',
          content: 'Aprenda a usar a bandeira verde para começar seus projetos.',
          src: '/videos/bandeira-verde.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 1 – Começo organizado',
          content: 'Use apenas blocos de eventos (e outros blocos que você já conhece, mas sempre começando com eventos).\n\n1. Crie um script que começa com "quando bandeira verde for clicado".\n2. Embaixo dele, faça o sprite dizer uma mensagem de "Bem‑vindo" e depois se mover um pouco.\n3. Teste sempre clicando na bandeira verde para entender que é ali que tudo começa.'
        }
      ]
    },
    {
      id: 'B',
      title: 'Reagir a Ações',
      points: 30,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Reagir a ações: teclado, clique, cenário e som',
          content: 'Esses blocos fazem o personagem reagir a alguma coisa que acontece.\n\n"quando a tecla ... for pressionada" começa o código quando você aperta uma tecla do teclado.\n\n"quando este ator for clicado" começa o código quando você clica no sprite com o mouse.\n\n"quando o cenário mudar para ..." é ativado quando o fundo do palco muda para aquele cenário.\n\n"quando ruído > 10" dispara quando o microfone escuta um som mais alto que o número escolhido.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Reagindo a Teclas, Cliques e Sons',
          content: 'Aprenda a fazer seu código responder a diferentes ações do usuário.',
          src: '/videos/reagir-acoes.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 2 – Controle por teclado',
          content: 'Use blocos de eventos para começar o código.\n\n1. Crie um script com "quando a tecla [espaço] for pressionada".\n2. Embaixo, faça o sprite fazer alguma ação simples (por exemplo, pular ou falar).\n3. Troque a tecla para setas e crie ações diferentes para cada tecla.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 3 – Ator clicável',
          content: 'Use blocos de eventos.\n\n1. Use "quando este ator for clicado".\n2. Embaixo, faça o sprite mudar de fantasia ou dizer algo engraçado.\n3. Clique várias vezes no ator para ver a reação.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 4 – Reagir ao som',
          content: 'Use blocos de eventos.\n\n1. Use "quando ruído > 10".\n2. Embaixo, faça o sprite mudar de cor ou dizer "Eu ouvi um som!".\n3. Bata palmas perto do microfone e veja o sprite reagir quando o som ficar alto.'
        }
      ]
    },
    {
      id: 'C',
      title: 'Mensagens entre Atores',
      points: 30,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Mensagens entre atores',
          content: 'Mensagens servem para um ator avisar outro que algo aconteceu.\n\n"transmita [mensagem1]" envia um recado para todos os atores do projeto.\n\n"quando eu receber [mensagem1]" começa o código quando esse recado chega.\n\n"transmita [mensagem1] e espere" manda a mensagem e só continua depois que os outros terminarem o que estão fazendo com essa mensagem.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Comunicação com Mensagens',
          content: 'Aprenda a usar mensagens para coordenar múltiplos sprites.',
          src: '/videos/mensagens.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 5 – Conversa entre dois atores',
          content: 'Use blocos de eventos e mensagens.\n\n1. No ator 1, crie um script com "quando bandeira verde for clicado" e "transmita [começar]".\n2. No ator 2, crie "quando eu receber [começar]" e faça ele dizer "Oi!".\n3. Teste clicando na bandeira verde para ver a mensagem funcionando.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 6 – Cena em duas partes',
          content: 'Use blocos de eventos e mensagens.\n\n1. No ator 1, faça uma ação (como andar ou falar) e depois use "transmita [continua] e espere".\n2. No ator 2, use "quando eu receber [continua]" para começar a parte dele da animação.\n3. Observe que o "e espere" faz o código do ator 1 só continuar depois que tudo que depende da mensagem terminar.'
        }
      ]
    }
  ]
};

export default eventsCurriculum;