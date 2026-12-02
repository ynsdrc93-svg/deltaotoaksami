export interface MetaRecord {
  /** Kararlı kayıt kimliği — yıl/değer/başlık metninden BAĞIMSIZ. */
  id: string
  /** Görüntüleme sırası (dizideki konumdan bağımsız). */
  order: number
  /** false → kayıt silinmeden yayından kalkar. */
  published: boolean
}

export function joinById<M extends MetaRecord, C extends object>(
  meta: readonly M[],
  copy: Readonly<Record<string, C>>,
): (M & C)[] {
  return meta
    .filter((m) => m.published)
    .sort((a, b) => a.order - b.order)
    .flatMap((m) => {
      const c = copy[m.id]
      if (!c) {
        if (import.meta.env.DEV) console.warn(`[joinById] "${m.id}" için içerik yok — kayıt atlandı.`)
        return []
      }
      return [{ ...m, ...c }]
    })
}
