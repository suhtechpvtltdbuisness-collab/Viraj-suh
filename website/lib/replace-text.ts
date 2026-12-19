export function replaceText<V>(list: { from: string; to: string }[], value: V): V {
  if (typeof value !== "string") return value;
  const key = value.trim();
  const found = key && list.find((entry) => entry.from === key);
  return found ? (value.replace(key, () => found.to) as V) : value;
}
