/**
 * Aggressively strips studio white backgrounds, grey floor shadows under boots,
 * white anti-aliased edge rims, and small trapped white gaps (arm/leg/bootlace pockets)
 * while preserving silver-white hair, chest badges, and uniform highlights.
 */
export async function removeWhiteBackground(src: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(src);
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const total = w * h;

        const headCutY = Math.floor(h * 0.16);
        const floorShadowY = Math.floor(h * 0.85);

        const isBgCandidate = (idx: number): boolean => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const chroma = max - min;
          const lum = (r + g + b) / 3;
          const y = Math.floor(idx / w);

          // Protect silver-white hair crown in upper 16%
          if (y <= headCutY) {
            return lum >= 238 && chroma <= 14;
          }
          // Floor shadow under & behind boots: flood-fill neutral light/mid-grey studio shadow
          // Stops cleanly at the dark boot leather/rubber outline (lum < 102)
          if (y >= floorShadowY) {
            return lum >= 102 && chroma <= 14;
          }
          // Body contour: clean white + light studio spill
          return lum >= 214 && chroma <= 18;
        };

        const isBackground = new Uint8Array(total);
        const visited = new Uint8Array(total);
        const queue = new Int32Array(total);

        const bfsComponent = (startIdx: number, markAsBg: boolean): number[] => {
          let head = 0;
          let tail = 0;
          queue[tail++] = startIdx;
          visited[startIdx] = 1;
          const pixels: number[] = [];

          while (head < tail) {
            const cur = queue[head++];
            pixels.push(cur);
            if (markAsBg) isBackground[cur] = 1;

            const x = cur % w;
            const y = (cur - x) / w;

            if (x > 0) {
              const n = cur - 1;
              if (!visited[n] && isBgCandidate(n)) {
                visited[n] = 1;
                queue[tail++] = n;
              }
            }
            if (x < w - 1) {
              const n = cur + 1;
              if (!visited[n] && isBgCandidate(n)) {
                visited[n] = 1;
                queue[tail++] = n;
              }
            }
            if (y > 0) {
              const n = cur - w;
              if (!visited[n] && isBgCandidate(n)) {
                visited[n] = 1;
                queue[tail++] = n;
              }
            }
            if (y < h - 1) {
              const n = cur + w;
              if (!visited[n] && isBgCandidate(n)) {
                visited[n] = 1;
                queue[tail++] = n;
              }
            }
          }
          return pixels;
        };

        // 0. Strip stray dark/black border lines along outer 10px edges (e.g. scan/crop borders)
        const edgeScan = Math.min(10, Math.floor(Math.min(w, h) / 10));
        const isDarkBorderPixel = (idx: number): boolean => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const chroma = Math.max(r, g, b) - Math.min(r, g, b);
          const lum = (r + g + b) / 3;
          return lum <= 75 && chroma <= 16;
        };

        let leftStart = 0;
        for (let x = 0; x < edgeScan; x++) {
          let dark = 0;
          for (let y = 0; y < h; y++) if (isDarkBorderPixel(y * w + x)) dark++;
          if (dark >= h * 0.85) {
            for (let y = 0; y < h; y++) {
              const idx = y * w + x;
              isBackground[idx] = 1;
              visited[idx] = 1;
            }
            leftStart = x + 1;
          } else {
            break;
          }
        }

        let rightEnd = w - 1;
        for (let x = w - 1; x >= w - edgeScan; x--) {
          let dark = 0;
          for (let y = 0; y < h; y++) if (isDarkBorderPixel(y * w + x)) dark++;
          if (dark >= h * 0.85) {
            for (let y = 0; y < h; y++) {
              const idx = y * w + x;
              isBackground[idx] = 1;
              visited[idx] = 1;
            }
            rightEnd = x - 1;
          } else {
            break;
          }
        }

        let topStart = 0;
        for (let y = 0; y < edgeScan; y++) {
          let dark = 0;
          for (let x = 0; x < w; x++) if (isDarkBorderPixel(y * w + x)) dark++;
          if (dark >= w * 0.85) {
            for (let x = 0; x < w; x++) {
              const idx = y * w + x;
              isBackground[idx] = 1;
              visited[idx] = 1;
            }
            topStart = y + 1;
          } else {
            break;
          }
        }

        let botEnd = h - 1;
        for (let y = h - 1; y >= h - edgeScan; y--) {
          let dark = 0;
          for (let x = 0; x < w; x++) if (isDarkBorderPixel(y * w + x)) dark++;
          if (dark >= w * 0.85) {
            for (let x = 0; x < w; x++) {
              const idx = y * w + x;
              isBackground[idx] = 1;
              visited[idx] = 1;
            }
            botEnd = y - 1;
          } else {
            break;
          }
        }

        // 1. Seed BFS from outer borders (inside any stripped dark borders)
        for (let x = leftStart; x <= rightEnd; x++) {
          const topIdx = topStart * w + x;
          if (!visited[topIdx] && isBgCandidate(topIdx)) bfsComponent(topIdx, true);
          const botIdx = botEnd * w + x;
          if (!visited[botIdx] && isBgCandidate(botIdx)) bfsComponent(botIdx, true);
        }
        for (let y = topStart; y <= botEnd; y++) {
          const leftIdx = y * w + leftStart;
          if (!visited[leftIdx] && isBgCandidate(leftIdx)) bfsComponent(leftIdx, true);
          const rightIdx = y * w + rightEnd;
          if (!visited[rightIdx] && isBgCandidate(rightIdx)) bfsComponent(rightIdx, true);
        }

        // 2. Detect enclosed white/grey pockets (arm/torso gaps, leg gaps, carabiner/bootlace loops)
        const pocketMinY = Math.floor(h * 0.18);
        const lowerBodyY = Math.floor(h * 0.4);
        for (let i = 0; i < total; i++) {
          if (visited[i] || !isBgCandidate(i)) continue;
          const comp = bfsComponent(i, false);

          let sumLum = 0;
          let sumChroma = 0;
          let minY = h;
          for (let k = 0; k < comp.length; k++) {
            const idx = comp[k];
            const py = Math.floor(idx / w);
            if (py < minY) minY = py;
            const p = idx * 4;
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            sumLum += (r + g + b) / 3;
            sumChroma += Math.max(r, g, b) - Math.min(r, g, b);
          }

          if (minY <= pocketMinY) continue;
          const minSize = minY >= lowerBodyY ? 4 : 18;
          if (comp.length < minSize) continue;

          const avgLum = sumLum / comp.length;
          const avgChroma = sumChroma / comp.length;
          const lumThreshold = minY >= lowerBodyY ? 198 : 225;
          if (avgLum >= lumThreshold && avgChroma <= 14) {
            for (let k = 0; k < comp.length; k++) {
              isBackground[comp[k]] = 1;
            }
          }
        }

        // 3. Apply transparent alpha
        for (let i = 0; i < total; i++) {
          if (isBackground[i]) {
            data[i * 4 + 3] = 0;
          }
        }

        // 4. Clean 2-pass anti-aliased light halo & color-decontaminate 1px border rims
        const edgeFlag = new Uint8Array(total);
        for (let pass = 0; pass < 2; pass++) {
          edgeFlag.fill(0);
          for (let y = headCutY + 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const i = y * w + x;
              const p = i * 4;
              if (data[p + 3] === 0) continue;

              const touchesTransparent =
                data[(i - 1) * 4 + 3] === 0 ||
                data[(i + 1) * 4 + 3] === 0 ||
                data[(i - w) * 4 + 3] === 0 ||
                data[(i + w) * 4 + 3] === 0;

              if (!touchesTransparent) continue;

              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              const chroma = Math.max(r, g, b) - Math.min(r, g, b);
              const lum = (r + g + b) / 3;

              if (chroma <= 22 && lum >= 92) {
                edgeFlag[i] = lum >= 142 ? 2 : 1;
              }
            }
          }

          for (let i = 0; i < total; i++) {
            const flag = edgeFlag[i];
            if (!flag) continue;
            const p = i * 4;
            if (flag === 2) {
              data[p + 3] = 0;
            } else {
              data[p + 3] = Math.round(data[p + 3] * 0.25);
              data[p] = Math.round(data[p] * 0.45);
              data[p + 1] = Math.round(data[p + 1] * 0.45);
              data[p + 2] = Math.round(data[p + 2] * 0.45);
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(src);
      }
    };

    img.onerror = () => resolve(src);
    img.src = src;
  });
}
