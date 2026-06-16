import { cn } from "@/lib/utils";

interface ProfileImageProps {
  url?: string | null;
  name: string;
  className?: string;
  bgColor?: string | null;
  textClassName?: string;
}

export function ProfileImage({
  url,
  name,
  className,
  bgColor,
  textClassName,
}: ProfileImageProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  if (url) {
    return (
      <img
        src={url}
        alt={name}
        className={cn("rounded-full object-cover", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center font-semibold text-white",
        className
      )}
      style={{ backgroundColor: bgColor || "#3b82f6" }}
    >
      <span className={textClassName}>{initials}</span>
    </div>
  );
}
