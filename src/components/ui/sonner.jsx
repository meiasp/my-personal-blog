import { Toaster as Sonner } from "sonner";
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react";

const Toaster = ({ ...props }) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-5 text-primary-strong" />,
        info: <InfoIcon className="size-5 text-primary-strong" />,
        warning: <TriangleAlertIcon className="size-5 text-destructive" />,
        error: <OctagonXIcon className="size-5 text-destructive" />,
        loading: <Loader2Icon className="size-5 animate-spin text-primary-strong" />,
      }}
      style={{
        "--normal-bg": "var(--color-accent)",
        "--normal-text": "var(--color-foreground)",
        "--normal-border": "var(--color-primary-soft)",
        "--border-radius": "1rem", // ขอบมน
      }}
      toastOptions={{
        classNames: {
          toast: "font-sans gap-3 px-5 py-4 shadow-lg shadow-primary/15",
          title: "text-sm font-semibold",
          description: "text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
