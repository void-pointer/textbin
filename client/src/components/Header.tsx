import { Link } from "wouter";
import { FileText, Plus, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

interface HeaderProps {
  showCreateNew?: boolean;
}

export default function Header({ showCreateNew = false }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const newValue = !isDark;
    setIsDark(newValue);
    document.documentElement.classList.toggle("dark", newValue);
    localStorage.setItem("theme", newValue ? "dark" : "light");
  };

  return (
    <header className="h-[60px] border-b flex items-center justify-between px-4 md:px-8 bg-background sticky top-0 z-50">
      <Link href="/" data-testid="link-home">
        <div className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1">
          <FileText className="w-5 h-5 text-muted-foreground" />
          <span className="text-xl font-semibold">TextShare</span>
        </div>
      </Link>
      <div className="flex items-center gap-2">
        {showCreateNew && (
          <Link href="/">
            <Button data-testid="button-create-new">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Paste</span>
            </Button>
          </Link>
        )}
        <Button
          size="icon"
          variant="ghost"
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
      </div>
    </header>
  );
}
