import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, User } from "lucide-react";

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  category: string;
  department?: string;
  coverImage?: string;
  available: boolean;
}

const BookCard = ({
  id,
  title,
  author,
  category,
  department,
  coverImage = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400",
  available,
}: BookCardProps) => {
  return (
    <Card className="card-hover overflow-hidden group">
      <div className="relative h-56 overflow-hidden bg-muted">
        <img
          src={coverImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2">
          <Badge variant={available ? "default" : "destructive"} className="shadow-md">
            {available ? "Available" : "Borrowed"}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4 space-y-2">
        <div className="space-y-1">
          <h3 className="font-semibold text-lg line-clamp-2 text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <User className="h-3 w-3" />
            <span className="line-clamp-1">{author}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">
            {category}
          </Badge>
          {department && (
            <Badge variant="secondary" className="text-xs">
              {department}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Link to={`/book/${id}`} className="w-full">
          <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all">
            <BookOpen className="h-4 w-4 mr-2" />
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default BookCard;
