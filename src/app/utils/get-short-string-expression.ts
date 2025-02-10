export const getShortExpression = (value: string, offset: number): string => {
  const st = value.split("");

  const stLength = st.length;

  if (stLength > offset) {
    st.splice(6, stLength - (offset - 1), "...");
  }

  return st.join("");
};
