const movementCurriculum = {
  id: 'movement',
  title: 'Fundamentos de Movimento',
  description: 'Aprenda a movimentar objetos no Scratch com blocos de movimento, girar, teletransportar, deslizar e trabalhar com coordenadas.',
  totalPoints: 80,
  steps: [
    {
      id: 'A',
      title: 'Andar e Virar',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Andar e Virar',
          content: 'O personagem do Scratch pode andar e virar.\n\nO bloco "mova 10 passos" faz o personagem andar para frente, como se desse passos. Se você aumentar o número, ele anda mais; se diminuir, anda menos.\n\nOs blocos "gire ↻ 15 graus" e "gire ↺ 15 graus" fazem o personagem virar para um lado ou para o outro. É como quando você vira o corpo para olhar para outro lugar.\n\nO bloco "aponte para a direção 90" faz o personagem olhar para uma direção certinha, por exemplo, para a direira.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Andar e Virar',
          content: 'Assista este vídeo para ver como usar os blocos de andar e virar no Scratch.',
          src: '/gamification/videos/andar-virar.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 1 – Passeio em linha reta',
          content: 'Use apenas blocos de movimento.\n\n1. Faça o personagem apontar para a direita com "aponte para a direção 90".\n2. Use "mova 10 passos" algumas vezes para ele "andar" até o outro lado do palco.\n3. Experimente mudar o número do bloco "mova" para ver o que acontece.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 2 – Caminho em quadrado',
          content: 'Use apenas blocos de movimento.\n\n1. Faça o personagem andar um pouco com "mova 10 passos".\n2. Depois use "gire ↻" sempre com o mesmo valor (por exemplo, 90 graus).\n3. Repita a sequência "andar + girar" até ele desenhar um caminho parecido com um quadrado no palco.'
        }
      ]
    },
    {
      id: 'B',
      title: 'Ir para Lugares',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Ir para lugares: teletransporte e deslizamento',
          content: 'Esses blocos fazem o personagem aparecer em lugares diferentes do palco.\n\n"Vá para posição aleatória" é um teletransporte surpresa: cada vez o boneco aparece em um ponto diferente.\n\n"Vá para x: _ y: _" leva o personagem para um lugar exato, usando números como num mapa.\n\n"Deslize por 1 segs. até ..." faz o personagem ir até o lugar escolhido devagarinho, como se estivesse deslizando.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Teletransporte e Deslizamento',
          content: 'Veja como usar os blocos de teletransporte e deslizamento para mover seu personagem.',
          src: '/videos/teletransporte-deslizamento.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 3 – Teletransporte maluco',
          content: 'Use apenas blocos de movimento.\n\n1. Coloque vários blocos "vá para posição aleatória", um embaixo do outro.\n2. Clique nos blocos e observe o personagem "pular" para lugares diferentes do palco.\n3. Experimente misturar "vá para x: _ y: _" e "vá para posição aleatória" e veja a diferença entre surpresa e lugar exato.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 4 – Passeio suave pelo palco',
          content: 'Use apenas blocos de movimento.\n\n1. Use "vá para x: 0 y: 0" para começar no centro do palco.\n2. Crie uma sequência com vários blocos "deslize por 1 segs. até x: _ y: _", escolhendo pontos diferentes.\n3. Mude o número de segundos para deixar o passeio mais rápido ou mais lento.'
        }
      ]
    },
    {
      id: 'C',
      title: 'Seguir e Quicar',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Seguir e quicar: mouse e borda',
          content: 'Com esses blocos, o personagem pode seguir algo e não escapar do palco.\n\n"Aponte para ponteiro do mouse" faz o personagem olhar para onde o mouse está. Se você combinar com "mova 10 passos", ele pode "correr atrás" do mouse.\n\n"Se tocar na borda, volte" faz o personagem bater na borda e voltar, como uma bolinha que quica na parede.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Seguir Mouse e Quicar',
          content: 'Aprenda a fazer seu personagem seguir o mouse e quicar nas bordas do palco.',
          src: '/videos/seguir-quicar.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 5 – Caça ao mouse',
          content: 'Use apenas blocos de movimento.\n\n1. Use "aponte para ponteiro do mouse".\n2. Embaixo dele, coloque alguns blocos "mova 10 passos".\n3. Clique várias vezes e mova o mouse: o personagem deve tentar ir atrás do ponteiro.'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 6 – Bolinha que quica',
          content: 'Use apenas blocos de movimento.\n\n1. Escolha uma direção com "aponte para a direção 90" ou outra de sua escolha.\n2. Coloque vários blocos "mova 10 passos" em sequência.\n3. No final, adicione "se tocar na borda, volte".\n4. Clique várias vezes na sequência e veja o personagem ir, bater na borda e voltar, como se estivesse quicando.'
        }
      ]
    },
    {
      id: 'D',
      title: 'Mexendo com Números',
      points: 20,
      sections: [
        {
          type: 'text',
          icon: 'leaf',
          title: 'Mexendo com números: x e y',
          content: 'O palco do Scratch tem dois números importantes: x e y.\n\nx diz se o personagem está mais para a esquerda ou para a direita. Quando você adiciona um número em x, ele anda para um lado; se o número for negativo, anda para o outro.\n\ny diz se o personagem está mais para cima ou para baixo. Se você adiciona um número positivo em y, ele sobe; com número negativo, desce.\n\n"mude x para" e "mude y para" colocam o personagem em uma linha exata do palco, como marcar um ponto em um gráfico simples.'
        },
        {
          type: 'video',
          icon: 'tv',
          title: 'Vídeo: Coordenadas X e Y',
          content: 'Entenda como as coordenadas X e Y funcionam no palco do Scratch.',
          src: '/videos/coordenadas-xy.mp4'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 7 – Escadinha para cima',
          content: 'Use apenas blocos de movimento.\n\n1. Comece com "mude x para 0" e "mude y para 0" para deixar o personagem no centro.\n2. Depois use várias vezes "adicione 10 a x" e "adicione 10 a y", alternando entre eles.\n3. Observe o personagem subir fazendo um caminho em "escadinha".'
        },
        {
          type: 'challenge',
          icon: 'star',
          title: 'Desafio 8 – Voltar para o centro',
          content: 'Use apenas blocos de movimento.\n\n1. Primeiro, faça o personagem andar para vários lados usando "adicione 10 a x" e "adicione 10 a y".\n2. Depois, crie uma pequena sequência com "mude x para 0" e "mude y para 0".\n3. Teste o código: não importa onde o personagem esteja, ele deve "voltar para casa", o centro do palco.'
        }
      ]
    }
  ]
};

export default movementCurriculum;
