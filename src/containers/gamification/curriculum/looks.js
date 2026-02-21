// curriculum/looks.js - Currículo de Aparência
const looksCurriculum = {
  id: 'looks',
  title: 'Fundamentos de Aparência',
  description: 'Aprenda a fazer seu sprite falar, pensar, trocar fantasias, mudar cenários, controlar tamanho e efeitos visuais.',
  totalPoints: 100,
  steps: [
    {
      id: 'A',
      title: 'Falar e Pensar',
      points: 25,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Falar e Pensar',
          content: 'Esses blocos fazem o personagem falar ou pensar na tela.\n\n"diga ... por 2 segundos" mostra um balão de fala por um tempinho e depois some.\n\n"diga ..." mostra o balão e ele só some quando outro bloco mudar isso.\n\n"pense ..." faz aparecer um balão de pensamento, como se o personagem estivesse pensando em voz baixa.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Balões de Fala e Pensamento',
          content: 'Veja como usar os blocos de falar e pensar para dar vida aos seus personagens.',
          src: '/videos/falar-pensar.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 1 – Mini diálogo',
          content: 'Use apenas blocos de aparência.\n\n1. Faça o sprite pensar alguma coisa, usando um bloco "pense ... por 2 segundos".\n2. Depois faça o sprite dizer uma resposta com "diga ... por 2 segundos".\n3. Crie uma pequena historinha com pelo menos 2 pensamentos e 2 falas diferentes.'
        }
      ]
    },
    {
      id: 'B',
      title: 'Fantasias e Cenários',
      points: 25,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Fantasias e cenários',
          content: 'Fantasias são as "roupas" ou imagens do personagem. Cenários são o "fundo" do palco.\n\n"mude para a fantasia ..." troca o desenho do sprite, como trocar de roupa.\n\n"próxima fantasia" vai para a próxima roupa da lista.\n\n"mude para o cenário ..." troca o fundo do palco.\n\n"próximo cenário" passa para o próximo fundo.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Fantasias e Cenários',
          content: 'Aprenda a trocar as fantasias do seu sprite e mudar os cenários do palco.',
          src: '/videos/fantasias-cenarios.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 2 – Desfile de fantasias',
          content: 'Use apenas blocos de aparência.\n\n1. Faça o sprite começar em uma fantasia escolhida com "mude para a fantasia ...".\n2. Use "próxima fantasia" várias vezes para trocar de roupa.\n3. Entre uma troca e outra, faça o personagem dizer algo sobre a roupa nova, usando blocos "diga".'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 3 – Mudança de cena',
          content: 'Use apenas blocos de aparência.\n\n1. Escolha um cenário para começar usando "mude para o cenário ...".\n2. Depois use "próximo cenário" algumas vezes para criar uma história que muda de lugar (por exemplo: casa, rua, escola).\n3. Em cada cenário, faça o sprite falar algo diferente.'
        }
      ]
    },
    {
      id: 'C',
      title: 'Tamanho e Efeitos Visuais',
      points: 25,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Tamanho e efeitos visuais',
          content: 'Esses blocos mudam como o personagem aparece: o tamanho e os efeitos de cor.\n\n"mude ... no tamanho" aumenta ou diminui o sprite. Número positivo deixa maior, número negativo deixa menor.\n\n"defina o tamanho como 100%" volta o sprite para o tamanho normal.\n\n"mude ... ao efeito cor" pinta o personagem com cores diferentes, como se passasse tinta mágica.\n\n"defina o efeito cor como 0" volta para a cor original.\n\n"remova os efeitos gráficos" tira todos os efeitos (cor, brilho etc.) e deixa o sprite normal.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Tamanho e Efeitos de Cor',
          content: 'Aprenda a alterar o tamanho do seu sprite e aplicar efeitos visuais incríveis.',
          src: '/videos/tamanho-efeitos.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 4 – Crescer e encolher',
          content: 'Use apenas blocos de aparência.\n\n1. Comece com "defina o tamanho como 100%".\n2. Use "mude 10 no tamanho" algumas vezes para o sprite crescer.\n3. Depois use "mude -10 no tamanho" (um número negativo) algumas vezes para ele encolher.\n4. Termine com "defina o tamanho como 100%" para voltar ao normal.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 5 – Arco‑íris de cores',
          content: 'Use apenas blocos de aparência.\n\n1. Deixe o sprite normal com "remova os efeitos gráficos".\n2. Use "mude 25 ao efeito cor" várias vezes e observe as cores mudarem.\n3. Depois use "defina o efeito cor como 0" para voltar à cor original.\n4. Combine com um bloco "diga" para o sprite comentar a mudança de cor.'
        }
      ]
    },
    {
      id: 'D',
      title: 'Mostrar, Esconder e Camadas',
      points: 25,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Mostrar, esconder e camadas',
          content: 'Esses blocos controlam se o personagem aparece ou some e em que lugar da "pilha de desenhos" ele fica.\n\n"mostre" faz o sprite aparecer no palco.\n\n"esconda" faz o sprite sumir, como se ficasse invisível.\n\n"vá para a camada da frente" coloca o personagem na frente dos outros sprites.\n\n"vá para frente 1 camadas" faz ele chegar um pouquinho mais para frente.\n\n"fantasia número" e "cenário número" guardam o número da fantasia ou do cenário atual (podem ser usados mais tarde com outros blocos).'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Mostrar, Esconder e Camadas',
          content: 'Aprenda a controlar quando seu sprite aparece e como organizar as camadas de visualização.',
          src: '/videos/mostrar-esconder-camadas.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 6 – Aparecer e desaparecer',
          content: 'Use apenas blocos de aparência.\n\n1. Comece escondendo o sprite com "esconda".\n2. Depois use "mostre" para ele aparecer, como um truque de mágica.\n3. Faça o sprite dizer algo quando aparecer.\n4. Repita a sequência algumas vezes para treinar a ideia de aparecer e desaparecer.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 7 – Quem fica na frente?',
          content: 'Use apenas blocos de aparência (em um projeto com dois sprites).\n\n1. Em um sprite, use "vá para a camada da frente".\n2. No outro sprite, use "vá para frente 1 camadas" algumas vezes.\n3. Observe qual deles fica na frente dos outros e experimente trocar os blocos entre os sprites.'
        }
      ]
    }
  ]
};

export default looksCurriculum;