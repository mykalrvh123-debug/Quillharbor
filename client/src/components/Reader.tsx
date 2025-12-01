import { useState, useEffect } from "react";
import { Story } from "@/lib/mockData";
import { Shield, Lock, Eye, Copy } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

interface ReaderProps {
  story: Story;
}

export function Reader({ story }: ReaderProps) {
  const [isSecure, setIsSecure] = useState(true);

  // Prevent right click
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      toast({
        title: "Content Protected",
        description: "Right-click is disabled to protect the author's work.",
        variant: "destructive",
      });
    };

    document.addEventListener("contextmenu", handleContextMenu);
    return () => document.removeEventListener("contextmenu", handleContextMenu);
  }, []);

  // Prevent copy shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        e.preventDefault();
        toast({
          title: "Copying Disabled",
          description: "This story is protected by InkWell SafeRead™ technology.",
          variant: "destructive",
        });
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="max-w-3xl mx-auto relative">
      {/* Security Badge */}
      <div className="mb-8 flex items-center justify-center gap-2 text-xs font-mono text-green-600 bg-green-50 p-2 rounded-full w-fit mx-auto border border-green-100">
        <Shield className="h-3 w-3" />
        <span>InkWell Secure Reader Active</span>
      </div>

      <header className="text-center mb-12 space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">{story.title}</h1>
        <div className="text-lg text-muted-foreground font-serif italic">
          by {story.author}
        </div>
        <div className="flex justify-center gap-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">
          <span>{story.genre}</span>
          <span>•</span>
          <span>{story.readTime}</span>
        </div>
      </header>

      {/* The Story Content */}
      <div className="relative bg-white shadow-xl shadow-stone-200/50 rounded-sm p-8 md:p-16 min-h-[60vh] border border-stone-100">
        {/* Watermark Overlay */}
        <div className="watermark-overlay opacity-50 pointer-events-none absolute inset-0 z-10" />
        
        {/* Invisible overlay to block direct selection drags */}
        <div className="absolute inset-0 z-20 bg-transparent" onContextMenu={(e) => e.preventDefault()} />

        <article className="prose prose-stone prose-lg max-w-none font-serif leading-loose text-justify-pretty no-select relative z-0">
          {story.content.split('\n\n').map((para, i) => (
            <p key={i} className="mb-6 first-letter:text-5xl first-letter:font-display first-letter:mr-2 first-letter:float-left first-letter:text-accent">
              {para}
            </p>
          ))}
        </article>

        <div className="mt-12 pt-8 border-t flex justify-center">
          <div className="text-center space-y-2">
             <Lock className="h-6 w-6 mx-auto text-muted-foreground/50" />
             <p className="text-xs text-muted-foreground font-mono">End of preview</p>
          </div>
        </div>
      </div>

      {/* Interaction Bar */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-foreground/95 backdrop-blur text-background px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 z-50"
      >
        <Button variant="ghost" size="sm" className="text-background hover:text-white hover:bg-white/10 h-8">
           <Eye className="h-4 w-4 mr-2" />
           Read Mode
        </Button>
        <div className="h-4 w-px bg-white/20" />
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-background hover:text-red-200 hover:bg-red-500/20 h-8"
          onClick={() => toast({ title: "Action Blocked", description: "You cannot copy text from this story.", variant: "destructive" })}
        >
           <Copy className="h-4 w-4 mr-2" />
           Copy
        </Button>
      </motion.div>
    </div>
  );
}
