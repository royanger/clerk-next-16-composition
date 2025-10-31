import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black w-full container">
      <main className="flex min-h-screen w-full flex-col items-center  py-8 px-4 bg-white dark:bg-black sm:items-start">
        <h1 className="text-2xl">
          Home Page
        </h1>
        <ul className="flex flex-col gap-4 mt-16">
          <li><Link href="/suspensed-layout">Supsened Layout</Link></li>
        </ul>
      </main>
    </div>
  );
}
