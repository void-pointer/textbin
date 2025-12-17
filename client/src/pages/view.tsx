import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import ShareControls from "@/components/ShareControls";
import TextDisplay from "@/components/TextDisplay";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle } from "lucide-react";

interface Paste {
  id: string;
  content: string;
  createdAt: string;
}

export default function View() {
  const [, params] = useRoute("/view/:id");
  const pasteId = params?.id;

  const { data: paste, isLoading, error } = useQuery<Paste>({
    queryKey: ["/api/pastes", pasteId],
    enabled: !!pasteId,
  });

  const shareUrl = typeof window !== "undefined" 
    ? `${window.location.origin}/view/${pasteId}` 
    : "";

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header showCreateNew />
        <main className="flex-1 flex flex-col lg:flex-row">
          <aside className="w-full lg:w-64 p-4 lg:p-6 border-b lg:border-b-0 lg:border-r bg-muted/30">
            <Skeleton className="h-10 w-full mb-4" />
            <Skeleton className="h-10 w-full mb-4" />
            <Skeleton className="h-8 w-full" />
          </aside>
          <div className="flex-1 p-4 lg:p-6">
            <Skeleton className="h-full min-h-96" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !paste) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header showCreateNew />
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="text-center space-y-4">
            <AlertCircle className="w-16 h-16 mx-auto text-muted-foreground" />
            <h2 className="text-2xl font-semibold" data-testid="text-error-heading">Paste Not Found</h2>
            <p className="text-muted-foreground" data-testid="text-error-description">
              The text you're looking for doesn't exist or has been removed.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header showCreateNew />
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <aside className="w-full lg:w-64 p-4 lg:p-6 border-b lg:border-b-0 lg:border-r bg-muted/30 shrink-0">
          <ShareControls
            shareUrl={shareUrl}
            content={paste.content}
            createdAt={paste.createdAt}
          />
        </aside>
        <div className="flex-1 p-4 lg:p-6 overflow-hidden">
          <TextDisplay content={paste.content} />
        </div>
      </main>
    </div>
  );
}
