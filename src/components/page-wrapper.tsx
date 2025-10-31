export const PageWrapper = ({ title, children }: Readonly<{ title: string, children?: React.ReactNode }>) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black w-full container">
      <main className="flex min-h-screen w-full flex-col items-center  py-8 px-4 bg-white dark:bg-black sm:items-start">
        <h1 className="text-2xl">
          {title}
        </h1>
        {children}
      </main>
    </div>

  )
}
