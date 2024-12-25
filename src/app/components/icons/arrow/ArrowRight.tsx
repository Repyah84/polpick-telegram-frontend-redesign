export const ArrowRight = ({ size = 6 }: { size?: number }) => {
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
        viewBox="0 0 5 8"
        style={{ width: "100%" }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          opacity="0.5"
          d="M4.85365 4.35355C5.04892 4.15829 5.04892 3.84171 4.85365 3.64645L1.67167 0.464466C1.47641 0.269204 1.15983 0.269204 0.964566 0.464466C0.769304 0.659728 0.769304 0.976311 0.964566 1.17157L3.79299 4L0.964566 6.82843C0.769304 7.02369 0.769304 7.34027 0.964566 7.53553C1.15983 7.7308 1.47641 7.7308 1.67167 7.53553L4.85365 4.35355ZM4.5 4.5H4.5001V3.5H4.5V4.5Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
};
