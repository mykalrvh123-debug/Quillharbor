import { Story } from "@/lib/mockData";
import { Clock, Heart } from "lucide-react";
import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StoryCardProps {
  story: Story;
}

export function StoryCard({ story }: StoryCardProps) {
  return (
    <Link href={`/read/${story.id}`}>
      <a className="block group h-full">
        <Card className="h-full border-none shadow-sm bg-card hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-pointer group-hover:ring-1 group-hover:ring-accent/50">
          <CardHeader className="space-y-3 pb-3">
            <div className="flex justify-between items-start">
              <Badge variant="outline" className="font-mono text-xs text-muted-foreground border-muted-foreground/30">
                {story.genre}
              </Badge>
              <span className="text-xs text-muted-foreground font-mono">{story.date}</span>
            </div>
            <CardTitle className="font-serif text-2xl leading-tight group-hover:text-accent transition-colors">
              {story.title}
            </CardTitle>
            <div className="text-sm font-medium text-muted-foreground">
              by <span className="text-foreground font-serif italic">{story.author}</span>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground line-clamp-3 font-serif leading-relaxed">
              {story.excerpt}
            </p>
          </CardContent>
          <CardFooter className="flex justify-between items-center text-xs text-muted-foreground font-mono border-t pt-4 mt-auto">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {story.readTime}
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-3 w-3" />
              {story.likes}
            </div>
          </CardFooter>
        </Card>
      </a>
    </Link>
  );
}
