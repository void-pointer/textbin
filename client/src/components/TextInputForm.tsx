import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Link2, Loader2 } from "lucide-react";

interface TextInputFormProps {
  onSubmit: (text: string) => void;
  isLoading?: boolean;
}

export default function TextInputForm({ onSubmit, isLoading = false }: TextInputFormProps) {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSubmit(text);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (text.trim()) {
        onSubmit(text);
      }
    }
  };

  const lineCount = text.split("\n").length;
  const charCount = text.length;

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto space-y-4">
      <div className="relative">
        <Textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste or type your text here..."
          className="min-h-96 font-mono text-sm leading-relaxed resize-y"
          data-testid="input-text-content"
        />
      </div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-sm text-muted-foreground" data-testid="text-stats">
          {charCount.toLocaleString()} characters | {lineCount} {lineCount === 1 ? "line" : "lines"}
        </div>
        <Button
          type="submit"
          disabled={!text.trim() || isLoading}
          className="w-full sm:w-auto"
          data-testid="button-create-link"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Creating...
            </>
          ) : (
            <>
              <Link2 className="w-4 h-4" />
              Create Shareable Link
            </>
          )}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground text-center">
        Press <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs">Enter</kbd> to submit
      </p>
    </form>
  );
}
