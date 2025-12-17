import ShareControls from "../ShareControls";
import { Toaster } from "@/components/ui/toaster";

export default function ShareControlsExample() {
  return (
    <div className="w-64">
      <ShareControls
        shareUrl="https://textshare.app/abc123"
        content="Example content for download"
        createdAt={new Date().toISOString()}
      />
      <Toaster />
    </div>
  );
}
