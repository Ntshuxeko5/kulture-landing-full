"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  const items = [["Events", "/events"], ["Shop", "/shop"], ["Journal", "/journal"], ["About", "/about"], ["Contact", "/contact"], ["Account", "/account"]];
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/" aria-label="Kultur home">kultur<i>.</i></Link>
    <nav className={`header-nav ${open ? "open" : ""}`} aria-label="Main navigation">{items.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={pathname === href ? "active" : ""}>{label}</Link>)}<Link href="/shop" className="header-shop" onClick={() => setOpen(false)}>Shop the drop ↗</Link></nav>
    <button className="header-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button>
  </div></header>;
}
