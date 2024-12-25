export const request = async <R>(
  req: () => Promise<Response>
): Promise<R | null> => {
  try {
    const response = await req();

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(error);

    return null;
  }
};
