export const useClipboard = () => {
  const onClipboard = (value: string): Promise<void> => {
    return window.navigator.clipboard.writeText(value);
  };

  return { onClipboard };
};
