import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={cn(
        "flex items-center gap-2.5 font-display text-lg font-semibold",
        light ? "text-white" : "text-ink",
      )}
      aria-label={`${site.name} home`}
    >
      <img src="/favicon.svg" alt="" width={28} height={28} />
      {site.name}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const link = ({ isActive }: { isActive: boolean }) =>
    cn(
      "rounded-control px-3 py-2 text-sm font-medium transition-colors hover:text-ink",
      isActive ? "text-ink" : "text-body",
    );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} className={link}>
              {n.label}
            </NavLink>
          ))}
          <Button asChild className="ml-3 h-10">
            <Link to="/contact">Talk to us</Link>
          </Button>
        </nav>
        <button
          type="button"
          className="rounded-control p-2 text-ink hover:bg-surface md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-white md:hidden"
        >
          <div className="container-page flex flex-col py-3">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={(s) => cn(link(s), "py-3 text-base")}
              >
                {n.label}
              </NavLink>
            ))}
            <Button asChild className="mt-3">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
