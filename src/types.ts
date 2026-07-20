export type AnimationType = 'fade-in' | 'slide-up' | 'slide-in-left' | 'scale-in' | 'slide-in-right' | 'slide-down';

export interface BaseElement {
  id: string;
  type: 'text' | 'image' | 'shape';
  top: number;
  left: number;
  width?: number;
  height?: number;
  animation: AnimationType;
  animationDelay: number;
  zIndex: number;
  opacity?: number;
  mixBlendMode?: string;
  transform?: string;
}

export interface TextElement extends BaseElement {
  type: 'text';
  content: string;
  fontSize: number;
  color: string;
  fontFamily: string;
  fontWeight: string;
  textAlign: 'left' | 'center' | 'right';
  letterSpacing?: string;
  writingMode?: 'horizontal-tb' | 'vertical-rl';
  textShadow?: string;
  WebkitTextStroke?: string;
}

export interface ImageElement extends BaseElement {
  type: 'image';
  url: string;
  borderRadius?: number;
  filter?: string;
  border?: string;
  boxShadow?: string;
}

export interface ShapeElement extends BaseElement {
  type: 'shape';
  backgroundColor?: string;
  borderRadius?: number;
  border?: string;
  boxShadow?: string;
}

export type TemplateElement = TextElement | ImageElement | ShapeElement;

export interface Template {
  id: string;
  name: string;
  category: string;
  background: string;
  elements: TemplateElement[];
}

