import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full flex min-h-[80vh] max-w-[900px] flex-col items-center justify-center gap-6 px-4 pt-[120px] text-center">
      <p className="m-0 font-display text-[120px] leading-none text-royal md:text-[200px]">404</p>
      <h1 className="m-0 font-display text-[34px] font-normal leading-[1.08] md:text-[52px]">Cette œuvre a quitté les murs</h1>
      <p className="m-0 max-w-[460px] text-muted-2">La page que vous cherchez n&apos;existe pas ou plus. — This page does not exist.</p>
      <Link href="/exposition" className="inline-flex h-14 items-center rounded-full bg-ink px-7 font-semibold text-white transition-colors hover:bg-royal">
        Retour à l&apos;exposition
      </Link>
    </div>
  );
}
