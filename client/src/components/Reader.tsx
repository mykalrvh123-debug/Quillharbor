import { useState, useEffect } from "react";
import { Story } from "@/lib/mockData";
import { Shield, Lock, Eye, Copy, MessageSquare, Send, ThumbsUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: string;
  timestamp: Date;
  likes: number;
}

interface ReaderProps {
  story: Story;
}

export function Reader({ story }: ReaderProps) {
  const [isSecure, setIsSecure] = useState(true);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      author: "LiteraryCritic99",
      content: "The atmosphere in this piece is absolutely palpable. I can almost smell the ozone.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      likes: 12
    },
    {
      id: "2",
      author: "BookWorm_Jane",
      avatar: "https://github.com/shadcn.png",
      content: "I need to know what happens next! Is the clockmaker alive?",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      likes: 8
    }
  ]);

  const handlePostComment = () => {
    if (!commentText.trim()) return;
    
    const newComment: Comment = {
      id: Date.now().toString(),
      author: "Guest Reader",
      content: commentText,
      timestamp: new Date(),
      likes: 0
    };
    
    setComments([newComment, ...comments]);
    setCommentText("");
    toast({
      title: "Comment Posted",
      description: "Your feedback has been shared with the author.",
    });
  };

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
    <div className="max-w-3xl mx-auto relative pb-24">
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
      <div className="relative bg-white shadow-xl shadow-stone-200/50 rounded-sm p-8 md:p-16 min-h-[60vh] border border-stone-100 mb-16">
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

      {/* Comments Section */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-card border rounded-lg shadow-lg p-6 mb-24"
          >
            <h3 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
              Reader Feedback <span className="text-sm font-mono font-normal text-muted-foreground">({comments.length})</span>
            </h3>
            
            <div className="flex gap-4 mb-8">
              <Avatar className="h-10 w-10">
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
              <div className="flex-1 gap-2 flex flex-col">
                <Textarea 
                  placeholder="Share your thoughts with the author..." 
                  className="min-h-[100px] font-serif resize-none bg-background/50"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <div className="flex justify-end">
                  <Button size="sm" onClick={handlePostComment} disabled={!commentText.trim()}>
                    <Send className="h-4 w-4 mr-2" />
                    Post Comment
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-4">
                  <Avatar className="h-10 w-10">
                    {comment.avatar && <AvatarImage src={comment.avatar} />}
                    <AvatarFallback>{comment.author[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{comment.author}</span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-muted-foreground font-serif leading-relaxed">
                      {comment.content}
                    </p>
                    <div className="flex items-center gap-4 pt-1">
                      <button className="text-xs text-muted-foreground hover:text-accent flex items-center gap-1 transition-colors">
                        <ThumbsUp className="h-3 w-3" />
                        {comment.likes}
                      </button>
                      <button className="text-xs text-muted-foreground hover:text-accent transition-colors">
                        Reply
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interaction Bar */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-foreground/95 backdrop-blur text-background px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 z-50"
      >
        <Button 
          variant="ghost" 
          size="sm" 
          className={`text-background hover:text-white hover:bg-white/10 h-8 ${!showComments ? 'bg-white/10' : ''}`}
          onClick={() => setShowComments(false)}
        >
           <Eye className="h-4 w-4 mr-2" />
           Read
        </Button>
        <div className="h-4 w-px bg-white/20" />
        <Button 
          variant="ghost" 
          size="sm" 
          className={`text-background hover:text-white hover:bg-white/10 h-8 ${showComments ? 'bg-white/10' : ''}`}
          onClick={() => {
            setShowComments(true);
            // Scroll to comments if opening
            if (!showComments) {
              setTimeout(() => {
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
              }, 100);
            }
          }}
        >
           <MessageSquare className="h-4 w-4 mr-2" />
           Discuss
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
