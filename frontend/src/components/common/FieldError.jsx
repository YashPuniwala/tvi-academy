export default function FieldError({ children }) {
  return children ? (
    <p className="mt-1 text-xs text-red-400">{children}</p>
  ) : null;
}
