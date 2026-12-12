import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
export const SPRING_EASE = [0.34, 1.56, 0.64, 1] as const;
