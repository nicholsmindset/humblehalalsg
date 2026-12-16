export function Motif({ group }: { group: number }) {
  const marks = [
    "M34 40h60l-7 71H41z M30 34h68v6H30z M64 33l8-20 18-3 M38 66q12-7 26 0t26 0 M49 90h1m12 10h1m12-15h1m2 17h1m-22-24h1",
    "M18 66Q9 45 38 40Q51 19 70 36Q101 26 104 53Q124 66 99 83Q60 103 23 83Q16 78 18 66Z M38 40q14 1 17 19 M70 36q13 4 12 21 M18 66q38 22 87-9 M26 91q37 21 78-2",
    "M13 60h103q-8 37-50 40Q24 100 13 60z M44 97v8h40v-8 M20 73h88 M36 50q-7-12 1-19t1-17 M54 50q-7-8 1-16t1-16 M69 55l43-42 M80 55l38-32",
    "M19 49h74v16q0 29-37 29T19 65z M94 54q26-1 16 15q-6 8-18 8 M13 98q44 16 92 0 M36 35q-9-8 2-17 M56 36q-7-8 3-19 M75 35q-9-8 2-17",
  ];
  return (
    <svg
      aria-hidden="true"
      width="108"
      height="108"
      viewBox="0 0 128 128"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={
          group === 4
            ? "M14 89h100 M22 80a42 42 0 0 1 84 0Z M64 38V26 M56 25h16 M24 100h80"
            : group === 5
              ? "M30 16h68v96H30z M30 32h68 M30 96h68 M48 64l16-16 16 16-16 16z"
              : marks[group]
        }
      />
    </svg>
  );
}
