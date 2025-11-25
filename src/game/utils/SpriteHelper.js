/**
 * Helper para criação de sprites pixel art
 * Fornece função auxiliar para desenhar pixels
 */
export function createPixelHelper(graphics) {
  return (color, x, y, w = 1, h = 1) => {
    graphics.fillStyle(color);
    graphics.fillRect(x, y, w, h);
  };
}

