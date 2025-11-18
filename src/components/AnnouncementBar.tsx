import { Bell } from "lucide-react";

const AnnouncementBar = () => {
  return (
    <div className="bg-gold text-gold-foreground py-3 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 text-sm md:text-base font-medium">
          <Bell className="h-5 w-5 animate-pulse" />
          <span className="text-center">
            <span className="font-bold">Library Timings:</span> 8:30 AM – 5:00 PM | 
            <span className="ml-2 font-bold">New Arrivals:</span> Semester 3 books uploaded
          </span>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
