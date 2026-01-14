
export type GrammarRef = {
  id: string
  label: string
}

export interface WordAnalysis {
  arabic: string
  meaningBn: string
  root: string
  pos: string
  number: string
  gender: string
  definiteness: string
  i3rab: GrammarRef
  nahwPosition: GrammarRef
  jarrReason?: GrammarRef
  jarrSign?: GrammarRef
}

export interface Ayah {
  ayahNo: number
  text: string
  words: WordAnalysis[]
  tree: any[]
}

export interface Surah {
  surahNo: number
  name: string
  ayahs: Ayah[]
}
