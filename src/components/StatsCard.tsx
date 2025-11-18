import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  gradient?: boolean;
}

const StatsCard = ({ title, value, icon: Icon, description, gradient }: StatsCardProps) => {
  return (
    <Card className={`overflow-hidden ${gradient ? 'gradient-primary text-primary-foreground' : ''}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className={`text-sm font-medium ${gradient ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
              {title}
            </p>
            <p className="text-3xl font-bold">{value}</p>
            {description && (
              <p className={`text-xs ${gradient ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                {description}
              </p>
            )}
          </div>
          <div className={`p-4 rounded-full ${gradient ? 'bg-primary-foreground/20' : 'bg-primary/10'}`}>
            <Icon className={`h-8 w-8 ${gradient ? 'text-primary-foreground' : 'text-primary'}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
