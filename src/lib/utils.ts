import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Join class names conditionally, then resolve Tailwind conflicts so the last
 * one wins: cn("p-2", "p-4") -> "p-4", not "p-2 p-4".
 *
 * That matters whenever a component takes a `className` prop meant to override
 * its own base styles, which plain string concatenation cannot do.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
