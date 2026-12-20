export type CaptionWord = {
  word: string;
  start: number;
  end: number;
};

export type CaptionPhrase = {
  start: number;
  end: number;
  words: CaptionWord[];
};

export type CaptionCard = {
  start: number;
  end: number;
  phrases: CaptionPhrase[];
};

export type VoData = {
  voDuration: number;
  words: (CaptionWord & { segment: number })[];
  phrases: CaptionPhrase[];
  cards: CaptionCard[];
};

export type VoKey = 'pengesyor' | 'pelulus' | 'pka';
