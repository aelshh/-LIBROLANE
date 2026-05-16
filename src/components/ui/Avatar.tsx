import { cn } from "@/lib/cn";

type AvatarProps = {
  src: string;
  alt: string;
  size?: 32 | 40;
  className?: string;
};

const sizeClass: Record<NonNullable<AvatarProps["size"]>, string> = {
  32: "h-8 w-8",
  40: "h-10 w-10",
};

export function Avatar({ src, alt, size = 32, className }: AvatarProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={cn("shrink-0 rounded-full object-cover", sizeClass[size], className)}
    />
  );
}
