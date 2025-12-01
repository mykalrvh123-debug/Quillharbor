import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Shield, Lock } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters."),
  content: z.string().min(50, "Story content must be at least 50 characters."),
  genre: z.string().min(2, "Genre is required"),
});

export default function Write() {
  const [, setLocation] = useLocation();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      excerpt: "",
      content: "",
      genre: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Story Submitted",
      description: "Your story has been uploaded and secured.",
    });
    // In a real app, we'd save this. For mockup, just go home.
    setTimeout(() => setLocation("/"), 1500);
  }

  return (
    <div className="min-h-screen py-12 px-4 max-w-2xl mx-auto">
      <div className="mb-8 text-center space-y-2">
        <h1 className="font-serif text-4xl font-bold">Upload Your Story</h1>
        <p className="text-muted-foreground font-serif italic">
          Share your work. We'll handle the protection.
        </p>
      </div>

      <div className="bg-card border shadow-sm rounded-lg p-6 md:p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs uppercase tracking-wide">Title</FormLabel>
                  <FormControl>
                    <Input placeholder="The Clockmaker's Daughter" {...field} className="font-serif text-lg" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="genre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-xs uppercase tracking-wide">Genre</FormLabel>
                    <FormControl>
                      <Input placeholder="Fantasy" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="excerpt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs uppercase tracking-wide">Short Excerpt</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="A teaser for your readers..." 
                      className="h-24 font-serif resize-none" 
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>This will be shown on the card in the feed.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-mono text-xs uppercase tracking-wide">Full Story Content</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Once upon a time..." 
                      className="h-64 font-serif" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="bg-secondary/50 p-4 rounded flex items-start gap-3 border border-secondary">
              <Shield className="h-5 w-5 text-green-600 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold flex items-center gap-2">InkWell Protection Active <Lock className="h-3 w-3" /></h4>
                <p className="text-xs text-muted-foreground">
                  Your content will be automatically watermarked and copy-protected upon upload.
                </p>
              </div>
            </div>

            <Button type="submit" className="w-full h-12 text-lg font-serif bg-primary text-primary-foreground hover:bg-primary/90">
              Publish Securely
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
