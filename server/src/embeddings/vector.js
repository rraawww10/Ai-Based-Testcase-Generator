const VECTOR_SIZE = 96;

export const createEmbedding = (text = "") => {
  const vector = Array.from({ length: VECTOR_SIZE }, () => 0);
  const tokens = String(text).toLowerCase().match(/[a-z0-9_]+/g) || [];

  tokens.forEach((token) => {
    let hash = 0;
    for (let index = 0; index < token.length; index += 1) {
      hash = (hash * 31 + token.charCodeAt(index)) >>> 0;
    }
    vector[hash % VECTOR_SIZE] += 1;
  });

  const magnitude = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0)) || 1;
  return vector.map((value) => Number((value / magnitude).toFixed(6)));
};

export const cosineSimilarity = (left = [], right = []) => {
  const length = Math.min(left.length, right.length);
  let score = 0;
  for (let index = 0; index < length; index += 1) {
    score += left[index] * right[index];
  }
  return score;
};
