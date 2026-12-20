import clsx from "clsx";

type Variant = "primary" | "secondary" | "onDark";
type Size = "md" | "sm" | "fluid";

/** One source of truth for button looks; works on <button> and <Link>. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return clsx(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium uppercase",
    "transition-[background-color,color,transform] duration-300 ease-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
    size === "md" && "h-12 px-8 text-sm tracking-[0.16em]",
    size === "sm" && "h-10 px-5 text-xs tracking-[0.14em]",
    size === "fluid" &&
      "h-10 px-5 text-xs tracking-[0.14em] md:h-12 md:px-8 md:text-sm md:tracking-[0.16em]",
    variant === "primary" && "bg-violet text-ivoire hover:bg-foret",
    variant === "secondary" &&
      "border border-violet text-violet hover:bg-violet hover:text-ivoire",
    variant === "onDark" && "bg-ivoire text-violet hover:bg-cactus",
    className,
  );
}
