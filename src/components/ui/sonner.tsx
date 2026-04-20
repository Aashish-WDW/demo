"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      position="bottom-right"
      mobileOffset={{ bottom: "16px", left: "12px", right: "12px" }}
      offset={{ bottom: "20px", right: "20px" }}
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-card group-[.toaster]:text-foreground group-[.toaster]:border group-[.toaster]:border-border group-[.toaster]:shadow-elevated group-[.toaster]:rounded-xl group-[.toaster]:p-3.5 group-[.toaster]:gap-3 group-[.toaster]:max-w-[calc(100vw-24px)] sm:group-[.toaster]:max-w-[380px] group-[.toaster]:w-full",
          title: "group-[.toast]:font-semibold group-[.toast]:text-[13.5px] group-[.toast]:leading-snug group-[.toast]:text-foreground",
          description: "group-[.toast]:text-muted-foreground group-[.toast]:text-[12.5px] group-[.toast]:leading-relaxed group-[.toast]:mt-0.5",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:rounded-md group-[.toast]:text-[12px] group-[.toast]:font-semibold",
          cancelButton: "group-[.toast]:bg-secondary group-[.toast]:text-muted-foreground group-[.toast]:rounded-md",
          closeButton: "group-[.toast]:bg-card group-[.toast]:border group-[.toast]:border-border group-[.toast]:text-muted-foreground hover:group-[.toast]:text-foreground",
          icon: "group-[.toast]:shrink-0",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
