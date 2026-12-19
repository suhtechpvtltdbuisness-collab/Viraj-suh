type Entry = { from: string; to: string };

const lookups = new WeakMap<Entry[], Map<string, string>>();

export function replaceText<V>(list: Entry[], value: V): V {
  if (typeof value !== "string") return value;
  let map = lookups.get(list);
  if (!map) lookups.set(list, (map = new Map(list.map((e) => [e.from, e.to]))));
  const key = value.trim();
  const found = map.get(key);
  return found !== undefined && found !== key ? (value.replace(key, () => found) as V) : value;
}
