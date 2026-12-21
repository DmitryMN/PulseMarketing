import Link from "next/link";

import { LemonSlice } from "@/components/shared/LemonSlice";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-24"
    >
      <div className="citrus-dots pointer-events-none absolute inset-0 opacity-40" />
      <LemonSlice className="pointer-events-none absolute right-[8%] top-16 hidden h-32 w-32 animate-float opacity-80 md:block" />
      <LemonSlice
        variant="half"
        className="pointer-events-none absolute bottom-16 left-[8%] hidden h-24 w-24 animate-float-slow opacity-70 md:block"
      />
      <div className="relative text-center">
        <p className="font-display text-7xl font-bold text-leaf-600 md:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
          Страница не найдена
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Кажется, эту страницу уже кто-то съел. Вернитесь на главную — там
          свежие лимоны и полезный маркетинг.
        </p>
        <Link
          href="/"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-8 h-12 rounded-full bg-lemon-400 px-8 text-base font-semibold text-primary-foreground shadow-lemon hover:bg-lemon-300"
          )}
        >
          На главную
        </Link>
      </div>
    </main>
  );
}
