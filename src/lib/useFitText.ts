import { useLayoutEffect, useRef } from "react";

// Shrinks an element's font size until it fits inside its parent box.
export default function useFitText<T extends HTMLElement>(text: string, max: number, min: number) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    let size = max;
    el.style.fontSize = `${size}px`;
    while (size > min && (el.offsetWidth > box.clientWidth || el.offsetHeight > box.clientHeight)) {
      size -= 1;
      el.style.fontSize = `${size}px`;
    }
  }, [text, max, min]);
  return ref;
}
