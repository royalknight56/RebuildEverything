export interface SlideElement {
  id: string;
  type: 'text' | 'shape' | 'image';
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
  fontSize?: number;
  fontFamily?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  color?: string;
  align?: 'left' | 'center' | 'right';
  backgroundColor?: string;
  shapeType?: 'rectangle' | 'circle' | 'triangle';
}

export interface Slide {
  id: string;
  elements: SlideElement[];
  background: string;
}
