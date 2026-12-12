import * as React from "react";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-control border border-line bg-white px-3.5 text-ink placeholder:text-muted/80 transition-colors focus-visible:border-signal aria-[invalid=true]:border-red-600";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} className={cn(field, "h-11", className)} {...props} />,
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => <textarea ref={ref} className={cn(field, "min-h-36 py-3", className)} {...props} />,
);
Textarea.displayName = "Textarea";
