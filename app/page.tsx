import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#f7f6f2] px-6 py-20 text-[#20231f]">
      <section className="w-full max-w-3xl rounded-[2rem] border border-[#e7e5dc] bg-white p-8 shadow-sm sm:p-14">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#777a6e]">
          Библиотека интерфейсов
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Подберите стиль кнопки для своего проекта.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-[#66695f]">
          На отдельной странице собраны варианты кнопки — от лаконичной
          обводки до выразительного акцентного стиля.
        </p>
        <Link
          href="/button"
          className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full bg-[#263d32] px-6 py-3 font-medium text-white transition hover:bg-[#385746] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#263d32]"
        >
          Посмотреть все дизайны
          <span aria-hidden="true" className="ml-3">↗</span>
        </Link>
      </section>
    </main>
  );
}
