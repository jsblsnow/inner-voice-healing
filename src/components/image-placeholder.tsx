import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  aspect?: "video" | "square" | "portrait";
}

export function ImagePlaceholder({
  label = "圖片待補",
  className = "",
  aspect = "video",
}: ImagePlaceholderProps) {
  const aspectClass =
    aspect === "square"
      ? "aspect-square"
      : aspect === "portrait"
        ? "aspect-[3/4]"
        : "aspect-video";

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-accent)]/30 bg-[var(--color-accent-soft)] ${aspectClass} ${className}`}
    >
      <ImageIcon size={28} className="text-[var(--color-accent)] opacity-40" />
      <p className="mt-2 text-xs text-[var(--color-fg-muted)] opacity-50">
        {label}
      </p>
    </div>
  );
}
