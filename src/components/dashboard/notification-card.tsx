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
    <Card className={cn("glass-card flex flex-col p-4", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-[#0077B6] dark:text-[#CAF0F8]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-center py-4 text-[#212529] dark:text-[#F8F9FA]">{message}</p>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full py-2 px-4 rounded-lg font-semibold bg-[#00B4D8]/80 text-[#212529] dark:text-[#F8F9FA] hover:bg-[#0077B6] hover:text-white dark:hover:bg-[#00B4D8] transition-colors duration-200 shadow-md"
          onClick={onClick}
        >
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
}
