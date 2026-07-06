"use client";

import Image from "next/image";
import { useTheme } from "./ThemeProvider";

interface AppIconProps {
  size: number;
  className?: string;
  alt?: string;
}

/** Ícone do app que troca de arte junto com o tema ativo. */
export function AppIcon({ size, className, alt = "InkShelf" }: AppIconProps) {
  const { accent } = useTheme();
  const code = accent.replace("#", "").toUpperCase();

  return (
    <Image
      src={`/assets/icon-${code}.png`}
      alt={alt}
      width={size}
      height={size}
      className={className}
    />
  );
}
