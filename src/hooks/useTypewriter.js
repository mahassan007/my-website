/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from 'react';

export function useTypewriter(text, speed = 14) {
  const [output, setOutput] = useState('');

  useEffect(() => {
    setOutput('');
    if (!text) return undefined;
    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setOutput(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return output;
}
