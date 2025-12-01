import { MOCK_STORIES } from "@/lib/mockData";
import { StoryCard } from "@/components/StoryCard";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-6">
              Where Stories are <span className="text-accent">Safe</span>.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-serif max-w-2xl mx-auto leading-relaxed">
              A sanctuary for your words. Share your stories with the world, protected by our advanced anti-theft reader technology.
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.3, duration: 0.5 }}
             className="mt-8 max-w-md mx-auto relative"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Find a story, author, or genre..." 
              className="pl-10 h-12 bg-white/50 backdrop-blur border-stone-200 focus:border-accent font-serif"
            />
          </motion.div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif font-bold text-primary">Featured Works</h2>
          <Button variant="link" className="text-accent font-mono text-xs uppercase tracking-widest">View All</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_STORIES.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 + 0.5 }}
            >
              <StoryCard story={story} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
