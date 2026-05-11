declare module 'react-simple-typewriter' {
  import { FC } from 'react';
  export const useTypewriter: (options: { words: string[]; loop: boolean; typeSpeed: number; delaySpeed: number; deleteSpeed: number }) => [string];
  export const Cursor: FC<{ cursorStyle?: string; cursorColor?: string }>;
}