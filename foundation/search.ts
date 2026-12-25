import { catalog, categories } from "./catalog";
export const normalize = (v: string) =>
  v
    .toLowerCase()
    .normalize("NFC")
    .replace(/[ሐ-ሖኀ-ኆሠ-ሦዐ-ዖፀ-ፆ]/g, (x) => {
      const n = x.charCodeAt(0);
      return String.fromCharCode(
        n -
          (n >= 0x1340
            ? 0x8
            : n >= 0x12d0
              ? 0x30
              : n >= 0x1280
                ? 0x80
                : n >= 0x1220
                  ? -0x10
                  : 0x10),
      );
    })
    .replace(/[\s-]+/g, "");

export function findServices(query: string, filter: number | null = null) {
  const key = normalize(query);
  const choices = [0, 5, 2, 6, 4];
  return catalog.filter((item) =>
    filter === null
      ? [item.en, item.am, item.synonyms].some((value) =>
          normalize(value).includes(key),
        )
      : filter === -1 || item.category === categories[choices[filter]],
  );
}
