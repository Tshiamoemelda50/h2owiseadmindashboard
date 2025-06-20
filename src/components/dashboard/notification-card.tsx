
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface NotificationCardProps {
  title: string;
  message: string;
  buttonText: string;
  onClick?: () => void;
  className?: string;
}

export function NotificationCard({ title, message, buttonText, onClick, className }: NotificationCardProps) {
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold text-primary">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-center py-4">{message}</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={onClick}>
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
}
