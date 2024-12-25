import { useEffect, useState } from "react";

export const useInteractionObserver = (
  ref: React.MutableRefObject<unknown>
) => {
  const [entry, setEntry] = useState(false);

  const handleIntersect: IntersectionObserverCallback = (entries) => {
    entries.forEach((entry) => {
      setEntry(entry.isIntersecting);
    });
  };

  useEffect(() => {
    if (ref === null) {
      return;
    }

    const observer = new IntersectionObserver(handleIntersect);

    observer.observe(ref.current as Element);

    return () => {
      if (!observer) {
        return;
      }

      observer.disconnect();
    };
  }, [ref]);

  return entry;
};
