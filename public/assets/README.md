# Pasta de Assets

Coloque suas imagens aqui para substituir os sprites programáticos.

## Arquivos suportados:

- **astronaut.png** (ou .jpg, .gif) - Imagem do astronauta
- **rocket.png** (ou .jpg, .gif) - Imagem do foguete

## Formatos suportados:
- PNG (recomendado para pixelart)
- JPG
- GIF (apenas frame estático, não animado)

## Tamanhos recomendados:
- Astronauta: ~32x48 pixels (ou múltiplos disso)
- Foguete: ~32x32 pixels (ou múltiplos disso)

## Nota sobre GIFs animados:
O Phaser.js não suporta GIFs animados diretamente. Para animações, você precisa:
1. Converter o GIF em uma spritesheet
2. Usar `this.load.spritesheet()` ao invés de `this.load.image()`

Se você colocar as imagens aqui, elas serão usadas automaticamente no lugar dos sprites programáticos.

