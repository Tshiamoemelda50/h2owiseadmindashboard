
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
    <Card className={cn(className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold text-primary">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {buttons.map((button, index) => (
          <Button
            key={index}
            variant="secondary" 
            className="w-full bg-primary/10 hover:bg-primary/20" 
            onClick={button.onClick}
          >
            {button.label}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
