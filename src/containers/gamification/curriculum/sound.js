// curriculum/sound.js - Currículo de Sons
const soundCurriculum = {
  id: 'sound',
  title: 'Fundamentos de Som',
  description: 'Aprenda a tocar sons, controlar volume, ajustar tom e criar efeitos sonoros nos seus projetos Scratch.',
  totalPoints: 50,
  steps: [
    {
      id: 'A',
      title: 'Tocar e Parar Sons',
      points: 25,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Tocar e parar sons',
          content: 'Esses blocos fazem o projeto falar, tocar música ou efeitos.\n\n"toque o som ... até o fim" começa o som e espera ele terminar para continuar o resto do código. É bom para falas completas ou sons importantes.\n\n"toque o som ..." começa o som, mas o código continua rodando ao mesmo tempo. Dá para tocar som enquanto o personagem anda, por exemplo.\n\n"pare todos os sons" desliga todos os sons que estiverem tocando.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Tocar Sons e Efeitos',
          content: 'Aprenda a usar os blocos de som para adicionar áudio aos seus projetos.',
          src: '/videos/tocar-sons.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 1 – Efeito sonoro simples',
          content: 'Use apenas blocos de som.\n\n1. Escolha um som na aba Sons do sprite (por exemplo, um miado ou um toque).\n2. Use "toque o som [seu som] até o fim" e teste.\n3. Depois troque para "toque o som [seu som]" e note que o bloco termina mais rápido.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 2 – Trio de sons',
          content: 'Use apenas blocos de som.\n\n1. Escolha ou adicione pelo menos 3 sons diferentes.\n2. Crie uma sequência de blocos "toque o som ... até o fim" para formar uma "música" curta.\n3. No final, use "pare todos os sons" e veja que tudo realmente para.'
        }
      ]
    },
    {
      id: 'B',
      title: 'Tom, Efeitos e Volume',
      points: 25,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Tom, efeitos e volume',
          content: 'Esses blocos mudam como o som é ouvido: mais agudo, mais grave, mais alto ou mais baixo.\n\n"mude ... no efeito tom" deixa o som mais fino (agudo) ou mais grosso (grave). Número positivo sobe o tom, número negativo desce.\n\n"mude o efeito tom para ..." escolhe um valor exato para o tom.\n\n"remova os efeitos sonoros" volta o som ao normal, sem efeitos.\n\n"mude volume em ..." aumenta ou diminui o volume. Número positivo deixa mais alto, número negativo mais baixo.\n\n"mude o volume para ...%" define um volume certinho, como 50% ou 100%.\n\n"volume" guarda o valor de volume atual, que pode ser lido por outros blocos.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Controle de Tom e Volume',
          content: 'Aprenda a ajustar o tom e volume dos sons para criar efeitos especiais.',
          src: '/videos/tom-volume.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 3 – Voz de desenho animado',
          content: 'Use apenas blocos de som.\n\n1. Escolha um som de voz ou grave um som curto seu.\n2. Use "mude o efeito tom para 100" e toque o som.\n3. Depois use "mude o efeito tom para -100" e toque o mesmo som.\n4. Termine com "remova os efeitos sonoros" para ouvir o som normal novamente.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 4 – Subindo e descendo o volume',
          content: 'Use apenas blocos de som.\n\n1. Comece com "mude o volume para 100%".\n2. Toque um som com "toque o som ...".\n3. Use "mude volume em -10" algumas vezes e toque o som de novo para perceber que ficou mais baixo.\n4. Depois use "mude volume em 10" (ou "mude o volume para 100%") para voltar ao volume inicial.'
        }
      ]
    }
  ]
};

export default soundCurriculum;