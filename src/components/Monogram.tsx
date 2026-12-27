export function Monogram(props: { className?: string }) {
  return (
    <span
      className={`font-black tracking-tight text-heading ${props.className ?? ""}`}
    >
      SM<span className="text-primary">.</span>
    </span>
  );
}
