const ROW_A = new Int32Array(64);
const ROW_B = new Int32Array(64);

const asciiLower = (code: number): number => (code >= 65 && code <= 90 ? code + 32 : code);

/**
 * Zero-allocation bounded Levenshtein distance with early-exit pruning.
 * Returns exact distance in [0, maxDist], or `maxDist + 1` when distance > maxDist.
 */
export function boundedEditDistance(a: string, b: string, maxDist = 2): number {
  let al = a.length;
  let bl = b.length;
  if (Math.abs(al - bl) > maxDist) return maxDist + 1;
  if (al === 0) return bl <= maxDist ? bl : maxDist + 1;
  if (bl === 0) return al <= maxDist ? al : maxDist + 1;
  if (bl > al) {
    const tmpStr = a;
    a = b;
    b = tmpStr;
    const tmpLen = al;
    al = bl;
    bl = tmpLen;
  }
  if (bl >= 64) return maxDist + 1;

  let prev = ROW_A;
  let curr = ROW_B;
  for (let j = 0; j <= bl; j += 1) prev[j] = j;

  for (let i = 1; i <= al; i += 1) {
    curr[0] = i;
    let rowMin = i;
    const ca = asciiLower(a.charCodeAt(i - 1));
    for (let j = 1; j <= bl; j += 1) {
      const cost = ca === asciiLower(b.charCodeAt(j - 1)) ? 0 : 1;
      const del = (prev[j] ?? 0) + 1;
      const ins = (curr[j - 1] ?? 0) + 1;
      const sub = (prev[j - 1] ?? 0) + cost;
      const v = del < ins ? (del < sub ? del : sub) : ins < sub ? ins : sub;
      curr[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > maxDist) return maxDist + 1;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  const dist = prev[bl] ?? maxDist + 1;
  return dist <= maxDist ? dist : maxDist + 1;
}
