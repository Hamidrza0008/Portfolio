import React, { useEffect, useState } from "react";

export default function TypeWriter({ text, speed = 90 }) {
  const [charCount, setCharCount] = useState(text.length);

  useEffect(() => {
    let current = 0;
    let timer = null;

    // Schedule reset asynchronously so React doesn't trigger a cascading render warning
    timer = setTimeout(() => {
      setCharCount(0);

      const typeNext = () => {
        current += 1;
        setCharCount(current);
        if (current < text.length) {
          timer = setTimeout(typeNext, speed);
        }
      };

      timer = setTimeout(typeNext, speed);
    }, 0);

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [text, speed]);

  return (
    <span
      className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent font-bold"
      aria-label={text}
    >
      <span aria-hidden="true">{text.slice(0, charCount)}</span>
      <span className="cursor text-white" aria-hidden="true">|</span>
    </span>
  );
}
