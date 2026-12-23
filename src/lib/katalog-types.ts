export interface KatalogImage { src: string; caption: string }
// kunci = id motor (contoh: 'beat-sporty-cbs')
export type KatalogMap = Record<string, KatalogImage[]>;
