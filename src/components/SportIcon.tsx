const paths: Record<string, string> = {
  trophy:
    "M7 3h10v7a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 4v4m-5 3 2-3h6l2 3H7Z",
  video:
    "M16 9l5-3v12l-5-3M5 4h8a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm2 5h.01",
  phone:
    "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 1h2m-1 16h.01",
  club: "M12 2c2 2 5 2 8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5c3-1 6-1 8-3Zm4 7a4 4 0 0 0-5 0v5a4 4 0 0 0 5 0M8 14V9h3m-3 2h2",
};

export default function SportIcon({ name }: { name: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
