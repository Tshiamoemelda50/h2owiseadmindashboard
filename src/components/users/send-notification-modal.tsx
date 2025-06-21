import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SendNotificationModalProps {
  open: boolean;
  onClose: () => void;
  user?: { id: number; name: string; email: string };
  onSend: (title: string, body: string) => void;
}

export function SendNotificationModal({ open, onClose, user, onSend }: SendNotificationModalProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    setSending(true);
    await onSend(title, body);
    setSending(false);
    setTitle("");
    setBody("");
    onClose();
  };

  React.useEffect(() => {
    if (!open) {
      setTitle("");
      setBody("");
      setSending(false);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Send Notification</DialogTitle>
          <DialogDescription>
            Send a notification to <span className="font-semibold">{user?.name}</span>
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-2">
          <input
            className="border rounded px-3 py-2 text-sm bg-background"
            placeholder="Notification Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            maxLength={60}
            disabled={sending}
          />
          <textarea
            className="border rounded px-3 py-2 text-sm bg-background min-h-[80px]"
            placeholder="Notification Body"
            value={body}
            onChange={e => setBody(e.target.value)}
            maxLength={500}
            disabled={sending}
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary" type="button" disabled={sending}>
              Cancel
            </Button>
          </DialogClose>
          <Button
            onClick={handleSend}
            disabled={sending || !title.trim() || !body.trim()}
          >
            {sending ? "Sending..." : "Send Notification"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
