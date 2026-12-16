# Handoff — Sudeste Assinatura, Vídeo 13 "Sozinho no carro" (Reels 1080×1920, 43,8 s)

## ⚠ LEIA PRIMEIRO: o escopo é SÓ colocar os vídeos de fundo
O design está aprovado. A única tarefa é colocar 5 vídeos nas áreas pretas das Telas 2 a 6 e exportar o MP4 final. Não faça:
- mudar fonte, tamanho, entrelinha, peso, alinhamento, posição, margens ou cantos arredondados
- requebrar textos: cada string em `OM_SCENES` é UMA linha (`whiteSpace: nowrap`)
- trocar os ícones ou o carro por biblioteca, emoji ou foto: são SVG desenhados à mão no `scenesSudeste13.jsx`
- trocar cores, tempos ou transições, nem tornar o palco responsivo (é um quadro fixo de 1080×1920)
- mexer nos marcadores `**…**` (negrito) e `==…==` (marca-texto) dos textos

**Teste de aceite:** compare com `reference/*.jpg` e com `Sudeste Assinatura Video 13 - referencia.mp4`. Tudo deve ficar idêntico, exceto o vídeo no lugar do preto (e um degradê escuro discreto atrás do logo, que só aparece quando há vídeo).

## Como rodar
Na pasta: `npx serve .` (ou `python3 -m http.server`) e abra `Sudeste Assinatura Video 13.dc.html`. Não abra por `file://`.
Funciona sem internet: React, Babel e a fonte estão na pasta. Espaço = play/pause, ←/→ = avançar/voltar.

## Telas
| Tela | Tempo (s) | Vídeo | Assunto do vídeo | Duração mínima | Referência |
|---|---|---|---|---|---|
| 1 | 0 – 6,3 | não | capa: carro chega, vidro abre, zoom na janela | – | `01-tela-1.jpg` (4,5 s) |
| 2 | 6,3 – 11,8 | **SIM** | cantar como num show | 5,5 s | `02-tela-2.jpg` (11,3 s) |
| 3 | 11,8 – 17,3 | **SIM** | falar sozinho | 5,5 s | `03-tela-3.jpg` (16,8 s) |
| 4 | 17,3 – 22,8 | **SIM** | repetir a mesma música | 5,5 s | `04-tela-4.jpg` (22,3 s) |
| 5 | 22,8 – 28,8 | **SIM** | ensaiar conversas | 6 s | `05-tela-5.jpg` (28,3 s) |
| 6 | 28,8 – 35,3 | **SIM** | videoclipe olhando pela janela | **7,5 s** (continua atrás do painel no começo da Tela 7) | `06-tela-6.jpg` (34,8 s) |
| 7 | 35,3 – 43,8 | não | ícones + pergunta final | – | `07-tela-7.jpg` (42,5 s) |

O preto da janela do carro na Tela 1 é só passagem para a Tela 2: deixe preto.

## Como colocar os vídeos (única edição necessária)
1. Coloque os arquivos em `videos/`: `tela2.mp4`, `tela3.mp4`, `tela4.mp4`, `tela5.mp4`, `tela6.mp4`. Formato: 9:16, 1080×1920, H.264, 30 fps, sem áudio, com keyframes frequentes (`-g 15`), para a busca quadro a quadro ser precisa.
2. No `.dc.html`, em `window.OM_SCENES`, acrescente o campo `video` em cada cena. Exemplo na Tela 2:
   `{ name: "Tela 2", layout: "situation", tone: "mint", icon: "mic", dur: 5.5, video: { src: "videos/tela2.mp4", start: 0, end: 5.5 }, big: […], punch: […] }`
   - `start` / `end`: trecho do arquivo, em segundos. `end - start` deve ser ≥ a duração mínima da tabela (se for menor, o trecho recomeça).
   - `pos` (opcional): enquadramento, igual ao `object-position` do CSS. Ex.: `pos: "50% 20%"`.

O componente `VideoArea` já faz o resto: ocupa o quadro inteiro atrás do painel (`object-fit: cover`), começa em `start` quando a tela entra e acompanha a linha do tempo.

**Área visível:** o painel cobre de y = 1080 até o fim, e o ícone ocupa x 800–1000 a partir de y = 980. O logo fica em y 200–247. Rosto e ação devem ficar entre y ≈ 280 e 960. Se o arquivo for 9:16 e o assunto estiver mais baixo, reenquadre o arquivo antes com ffmpeg (`pos` não tem efeito quando a proporção já é 9:16).

## Exportar o MP4 (30 fps, 1314 quadros)
Use Playwright com Google Chrome (`channel: 'chrome'`; o Chromium padrão pode não tocar H.264) e viewport de 1080×1965: nesse tamanho o palco fica em escala 1, em y = 4.
1. Elemento: `document.querySelector('[data-om-exportable-video-with-duration-secs]')`
2. Por quadro: `el.dispatchEvent(new CustomEvent('data-om-seek-to-time-frame', { detail: { time: f / 30, sync: true }, bubbles: true }))`
3. Espere cada `<video>` terminar a busca (`!v.seeking && v.readyState >= 2`) antes de capturar. O player só busca quando a diferença passa de 0,05 s; para captura sem repetir quadros, defina `v.currentTime` com o tempo exato (`start` + tempo dentro da cena) depois do passo 2 e espere `seeked`.
4. Capture com `clip: { x: 0, y: 4, width: 1080, height: 1920 }` e envie ao ffmpeg (H.264, yuv420p, bt709).

O vídeo de referência não tem áudio.

## Visual (para conferência)
- Cores: verde água `#00d1b2`, branco Sudeste `#efefef`, verde escuro `#034845` (textos e ícones), preto `#000000`.
- Fonte: DM Sans variável (`fonts/`, licença OFL), já ligada na página.
- Tamanhos: capa 86/98 e 64/76; títulos dos tópicos 88 (Telas 2, 4, 6) e 98 (Telas 3, 5); texto do retângulo 50/66 em todas; tela final 88/102 e 64/80.
- Painel: canto superior esquerdo com raio 150, sempre do mesmo lado. Na troca de tela a cor nova sobe por dentro do painel, que não se move.

## Arquivos
- `Sudeste Assinatura Video 13.dc.html`: página, textos e tempos
- `scenesSudeste13.jsx`: telas, ícones e carro
- `animations-v2.jsx`, `tweaks-panel.jsx`, `support.js`, `vendor/`: motor, não editar
- `assets/`: logos; `assets/icones/`: cópias em SVG dos ícones e do carro, só para consulta (a página não usa)
- `fonts/`, `videos/` (vazia, para os 5 vídeos), `reference/`
