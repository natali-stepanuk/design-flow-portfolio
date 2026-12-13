/*
  Розміри PNG/JPEG із заголовка файлу. Спільне для адмінки (keystatic.config.ts)
  і перевірки контенту під час збірки (scripts/check-content.mjs).
*/

/** @param {Uint8Array} bytes @returns {{ width: number, height: number } | null} */
export function imageSize(bytes) {
  const u16 = (i) => (bytes[i] << 8) | bytes[i + 1];
  const u32 = (i) => u16(i) * 65536 + u16(i + 2);

  // WebP: RIFF…WEBP, далі блок VP8X (розширений), VP8 (із втратами) або VP8L (без втрат)
  if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[8] === 0x57 && bytes[9] === 0x45) {
    const le = (i, n) => bytes.slice(i, i + n).reduce((sum, byte, k) => sum + byte * 256 ** k, 0);
    if (bytes[15] === 0x58) return { width: le(24, 3) + 1, height: le(27, 3) + 1 };
    if (bytes[15] === 0x20) return { width: le(26, 2) & 0x3fff, height: le(28, 2) & 0x3fff };
    const bits = le(21, 4);
    return { width: (bits & 0x3fff) + 1, height: (Math.floor(bits / 16384) & 0x3fff) + 1 };
  }

  // PNG: сигнатура, далі блок IHDR з шириною й висотою
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return { width: u32(16), height: u32(20) };
  }

  // JPEG: шукаємо маркер SOFn
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    let i = 2;
    while (i + 9 < bytes.length && bytes[i] === 0xff) {
      const marker = bytes[i + 1];
      if (marker === 0xff) {
        i += 1;
        continue;
      }
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: u16(i + 7), height: u16(i + 5) };
      }
      i += 2 + u16(i + 2);
    }
  }

  return null;
}
