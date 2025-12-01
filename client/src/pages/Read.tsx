import { useRoute } from "wouter";
import { MOCK_STORIES } from "@/lib/mockData";
import { Reader } from "@/components/Reader";
import NotFound from "@/pages/not-found";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Read() {
  const [match, params] = useRoute("/read/:id");

  if (!match) return <NotFound />;

  const story = MOCK_STORIES.find(s => s.id === params.id);

  if (!story) return <NotFound />;

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto mb-8">
        <Link href="/">
          <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-accent transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Library
          </Button>
        </Link>
      </div>
      <Reader story={story} />
    </div>
  );
}
