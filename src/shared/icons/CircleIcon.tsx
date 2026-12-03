export function CircleIcon({
  size = 22,
  border = 2,
  color = "var(--color-portal)",
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
    >
      <path d="M0 0h24v24H0z" fill="none" />
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke={color}
        stroke-width={border}
      />
    </svg>
  );
}
