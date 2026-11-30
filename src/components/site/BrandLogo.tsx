import { Link } from "@tanstack/react-router";
import logo from "@/assets/solumed-logo.png.asset.json";

/** Official Solumed logo; on dark backgrounds it sits on a white disc to stay legible. */
export function BrandLogo({ light = false, link = true }: { light?: boolean; link?: boolean }) {
  const img = <img src={logo.url} alt="Polyclinique La Solumed" width={1082} height={1006} className="h-14 w-auto" />;
  const body = light ? <span className="inline-flex rounded-2xl bg-background p-1.5">{img}</span> : img;
  return link ? <Link to="/" className="inline-flex shrink-0 items-center">{body}</Link> : <span className="inline-flex shrink-0">{body}</span>;
}
