import { Link, useLocation } from "wouter";
import { PenTool, BookOpen, Shield } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/">
          <a className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-primary hover:opacity-80 transition-opacity">
            <Shield className="h-6 w-6 text-accent" />
            <span>InkWell</span>
          </a>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/">
            <a className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${isActive("/") ? "text-primary" : "text-muted-foreground"}`}>
              <BookOpen className="h-4 w-4" />
              Read
            </a>
          </Link>
          <Link href="/write">
            <a className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${isActive("/write") ? "text-primary" : "text-muted-foreground"}`}>
              <PenTool className="h-4 w-4" />
              Write
            </a>
          </Link>
          <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l">
             <span className="text-xs text-muted-foreground font-mono">Secure Mode: Active</span>
             <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </div>
        </div>
      </div>
    </nav>
  );
}
