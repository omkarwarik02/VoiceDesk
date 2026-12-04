import { TriangleAlert } from "lucide-react";

export default function ServiceBanner() {
  const message = import.meta.env.VITE_BANNER_MESSAGE?.trim();

  if (!message) return null;

  return (
    <div
      role="status"
      className="w-full border-b border-amber-500/30 bg-amber-500/15 px-4 py-2 text-center text-sm text-amber-200"
    >
      <p className="flex items-center justify-center gap-2">
        <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </p>
    </div>
  );
}
