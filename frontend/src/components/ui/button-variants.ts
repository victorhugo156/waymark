import { cva } from "class-variance-authority"

export const buttonVariants = cva(
    "group/button inline-flex max-w-full items-center justify-center rounded-md border-2 border-transparent bg-clip-padding text-center text-base font-bold transition-all outline-none select-none focus-visible:shadow-[0_0_0_3px_#ffffff,0_0_0_6px_#121212] active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          outline:
            "border-foreground bg-transparent text-foreground hover:bg-muted",
          "outline-primary":
            "border-primary bg-transparent text-primary hover:bg-muted",
          ink: "bg-foreground text-primary hover:bg-foreground/90",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
          ghost:
            "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
          destructive:
            "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-auto min-h-12 flex-wrap gap-1.5 whitespace-normal wrap-anywhere px-[min(1.5rem,24px)] py-2",
          xs: "h-auto min-h-6 gap-1 whitespace-normal rounded-[min(var(--radius-md),10px)] px-2 py-0.5 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
          sm: "h-auto min-h-7 gap-1 whitespace-normal rounded-[min(var(--radius-md),12px)] px-2.5 py-0.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
          lg: "h-auto min-h-9 gap-1.5 whitespace-normal px-2.5 py-1 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
          icon: "size-8 shrink-0 whitespace-nowrap",
          "icon-xs":
            "size-6 shrink-0 whitespace-nowrap rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
          "icon-sm":
            "size-7 shrink-0 whitespace-nowrap rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
          "icon-lg": "size-9 shrink-0 whitespace-nowrap",
        },
      },
      defaultVariants: {
        variant: "default",
        size: "default",
      },
    }
  )