import { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function DecryptedText({ text, className = '' }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let frame = 0;
    const maxFrames = 14;
    const id = setInterval(() => {
      frame += 1;
      const ratio = frame / maxFrames;
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx / text.length <= ratio) return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      if (frame >= maxFrames) {
        setDisplay(text);
        clearInterval(id);
      }
    }, 24);
    return () => clearInterval(id);
  }, [text]);

  return <span className={className}>{display}</span>;
}
