import { useEffect, useState } from "react";

export function useTypewriter(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const delay = deleting ? 45 : 160;

    const timer = window.setTimeout(() => {
      if (!deleting) {
        const nextText = currentWord.slice(0, text.length + 1);
        setText(nextText);

        if (nextText === currentWord) {
          setDeleting(true);
        }
      } else {
        const nextText = currentWord.slice(0, text.length - 1);
        setText(nextText);

        if (nextText === "") {
          setDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
        }
      }
    }, !deleting && text === currentWord ? 1100 : delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex, words]);

  return text;
}