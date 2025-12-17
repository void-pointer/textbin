import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import TextInputForm from "@/components/TextInputForm";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Home() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const createPaste = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest("POST", "/api/pastes", { content });
      return response.json();
    },
    onSuccess: (data) => {
      setLocation(`/view/${data.id}`);
      toast({
        title: "Link created!",
        description: "Your text is now ready to share.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create shareable link. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (text: string) => {
    createPaste.mutate(text);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-12">
        <div className="w-full max-w-4xl space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl md:text-4xl font-semibold" data-testid="text-main-heading">
              Share Text Instantly
            </h1>
            <p className="text-muted-foreground text-lg" data-testid="text-main-description">
              Paste your text below and get a shareable link in seconds.
            </p>
          </div>
          <TextInputForm 
            onSubmit={handleSubmit} 
            isLoading={createPaste.isPending} 
          />
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        <p data-testid="text-footer">TextShare - Simple text sharing</p>
      </footer>
    </div>
  );
}
