export default function Placeholder({ label, className="" }: {label:string; className?:string}) {
  return <div className={`photo-placeholder ${className}`} role="img" aria-label={label}><span>＋<br/><strong>{label}</strong><br/>Podmień plik w public/images</span></div>;
}
