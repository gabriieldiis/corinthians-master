# Video Scroll GSAP

Projeto web simples em HTML, CSS, JavaScript vanilla, GSAP e ScrollTrigger para controlar a timeline de um MP4 com o scroll da pagina.

## Como usar

1. Coloque seu arquivo MP4 em:

   ```text
   video-scroll-gsap/assets/produto.mp4
   ```

2. Abra `video-scroll-gsap/index.html` diretamente no navegador.

O projeto usa CDN para carregar GSAP e ScrollTrigger, entao o navegador precisa ter acesso a internet para buscar essas bibliotecas.

## Como funciona

O elemento `<video>` nao tem controles, nao usa autoplay, nao entra em loop e nao recebe `video.play()`.

Depois que o navegador dispara `loadedmetadata`, o JavaScript le `video.duration` e cria um unico `ScrollTrigger`. A animacao do GSAP faz a ligacao direta entre o progresso do scroll e `video.currentTime`:

```javascript
gsap.to(video, {
  currentTime: video.duration,
  ease: "none",
  scrollTrigger: {
    scrub: true,
    pin: ".video-container"
  }
});
```

Quando o usuario rola para baixo, `currentTime` avanca. Quando rola para cima, `currentTime` retrocede.

## Altura da secao

A duracao espacial da experiencia fica em `style.css`:

```css
.video-section {
  min-height: 360vh;
}
```

Aumente esse valor para deixar a timeline mais longa e suave. Diminua para uma passagem mais rapida.

## Scrub

No `script.js`, `scrub: true` sincroniza a timeline diretamente ao scroll. Para suavizar com um pequeno atraso, use um numero:

```javascript
scrub: 0.6
```

Valores maiores deixam o video seguir o scroll de forma mais amortecida.

## Debug

Para ver os marcadores do ScrollTrigger durante o desenvolvimento, descomente esta linha em `script.js`:

```javascript
// markers: true
```

## Performance e limitacoes

Controlar `currentTime` de um MP4 depende do navegador conseguir buscar frames rapidamente. Videos muito pesados, com bitrate alto ou poucos keyframes podem ficar menos fluidos durante o scroll.

Para melhorar:

- use um MP4 otimizado para web;
- mantenha resolucao e bitrate proporcionais ao uso real;
- exporte com keyframes mais frequentes;
- evite arquivos muito longos para uma unica secao;
- mantenha `preload="auto"` no video.

O projeto evita listeners manuais de scroll, nao recria o video e cria apenas uma instancia de ScrollTrigger.
