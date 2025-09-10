interface BaseCard {
  id: string;
  backgroundColor?: string;
}

export interface TextCard extends BaseCard {
  type: 'text';
  content: string;
  textColor?: string;
}

export interface ImageCard extends BaseCard {
  type: 'image';
  src: string;
  alt?: string;
}

export interface VideoCard extends BaseCard {
  type: 'video';
  src: string;
  poster?: string;
  autoplay?: boolean;
}

export interface TimerCard extends BaseCard {
  type: 'timer';
  duration: number; // duration in seconds
  label?: string;
}

export type CardData = TextCard | ImageCard | VideoCard | TimerCard;