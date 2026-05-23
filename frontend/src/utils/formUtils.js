export function textInput(error) {
  return `w-full rounded-xl border ${error ? "border-red-500" : "border-zinc-700"} bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-300`;
}
