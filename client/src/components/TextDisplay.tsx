import { ScrollArea } from "@/components/ui/scroll-area";

interface TextDisplayProps {
  content: string;
  showLineNumbers?: boolean;
}

export default function TextDisplay({ content, showLineNumbers = true }: TextDisplayProps) {
  const lines = content.split("\n");

  return (
    <ScrollArea className="h-full rounded-md border bg-card">
      <div className="p-4">
        <pre className="font-mono text-sm leading-relaxed whitespace-pre-wrap" data-testid="text-content-display">
          {showLineNumbers ? (
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, index) => (
                  <tr key={index} className="hover-elevate">
                    <td className="select-none text-right pr-4 text-muted-foreground w-12 align-top" data-testid={`line-number-${index + 1}`}>
                      {index + 1}
                    </td>
                    <td className="break-all">{line || " "}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            content
          )}
        </pre>
      </div>
    </ScrollArea>
  );
}
