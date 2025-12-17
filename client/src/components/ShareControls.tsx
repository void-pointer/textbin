import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, Download, Eye, Code } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ShareControlsProps {
  shareUrl: string;
  content: string;
  createdAt?: string;
}

export default function ShareControls({ shareUrl, content, createdAt }: ShareControlsProps) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"formatted" | "raw">("formatted");
  const { toast } = useToast();

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "The shareable link has been copied to your clipboard.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the link manually.",
        variant: "destructive",
      });
    }
  };

  const downloadContent = () => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shared-text.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: "Download started",
      description: "Your text file is being downloaded.",
    });
  };

  return (
    <div className="space-y-4">
      <Button
        onClick={copyLink}
        className="w-full"
        data-testid="button-copy-link"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            Copy Link
          </>
        )}
      </Button>

      <Button
        variant="outline"
        onClick={downloadContent}
        className="w-full"
        data-testid="button-download"
      >
        <Download className="w-4 h-4" />
        Download
      </Button>

      <div className="flex gap-2">
        <Button
          variant={viewMode === "formatted" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setViewMode("formatted")}
          className="flex-1"
          data-testid="button-view-formatted"
        >
          <Eye className="w-4 h-4" />
          <span className="hidden lg:inline">Formatted</span>
        </Button>
        <Button
          variant={viewMode === "raw" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setViewMode("raw")}
          className="flex-1"
          data-testid="button-view-raw"
        >
          <Code className="w-4 h-4" />
          <span className="hidden lg:inline">Raw</span>
        </Button>
      </div>

      {createdAt && (
        <div className="pt-4 border-t">
          <p className="text-xs text-muted-foreground">
            Created: {new Date(createdAt).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
