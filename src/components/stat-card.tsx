import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  className?: string;
  iconClassName?: string;
  note?: string;
  link?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  className,
  iconClassName,
  note,
  link,
}: StatCardProps) {
  const content = (
    <div className={cn("flex-1 min-w-[200px] rounded-xl p-4", className)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="text-2xl font-bold mt-1">{value ?? 0}</h2>
          {note && <p className="text-xs text-gray-400 mt-1">{note}</p>}
        </div>
        <div className={cn("p-3 rounded-full", iconClassName)}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );

  if (link) {
    return <Link href={link}>{content}</Link>;
  }

  return content;
}
