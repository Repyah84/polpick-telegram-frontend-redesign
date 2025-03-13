export const loader = (
  value: string,
  fn: (response: Response) => Promise<string>,
  signal: AbortSignal
) => fetch(value, { signal }).then((response) => fn(response));
