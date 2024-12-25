export const CrownIconComponent = ({ size = 16 }: { size?: number }) => {
  return (
    <div
      style={{
        display: "inline-flex",
        maxWidth: `${size}px`,
        minWidth: `${size}px`,
        color: "currentColor",
      }}
    >
      <svg
        viewBox="0 0 16 14"
        style={{ width: "100%" }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1.28613 13H15.0004M1.28613 1V10.4286H15.0004V1L11.5718 4.42857L8.14328 1L4.7147 4.42857L1.28613 1Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
