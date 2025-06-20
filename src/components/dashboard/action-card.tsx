import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ActionButton {
  label: string;
  onClick?: () => void;
}

interface ActionCardProps {
  title: string;
  buttons: ActionButton[];
  className?: string;
}

export function ActionCard({ title, buttons, className }: ActionCardProps) {
  return (
    <Card className={cn("glass-card p-4", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-[#0077B6] dark:text-[#CAF0F8]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {buttons.map((button, index) => (
          <Button
            key={index}
            className="w-full py-2 px-4 rounded-lg font-semibold bg-[#00B4D8]/80 text-[#212529] dark:text-[#F8F9FA] hover:bg-[#0077B6] hover:text-white dark:hover:bg-[#00B4D8] transition-colors duration-200 shadow-md"
            onClick={button.onClick}
          >
            {button.label}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
