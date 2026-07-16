import { BackgroundRemover } from "@/components/background-remover/BackgroundRemover";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-5 py-8 sm:px-8 lg:py-12">
      <header className="mb-8 max-w-2xl sm:mb-10">
        <p className="mb-3 text-sm text-muted">Free. Unlimited. No login.</p>
        <h1 className="text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">
          bg-gone
        </h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-muted">
          Remove an image background in your browser. No upload leaves your
          device.
        </p>
      </header>

      <BackgroundRemover />
    </main>
  );
}
