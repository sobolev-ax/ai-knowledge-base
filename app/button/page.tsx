import Link from "next/link";

const designs = [
  {
    name: "01 — Основная",
    description: "Насыщенная заливка для главного действия.",
    className:
      "bg-[#263d32] text-white shadow-[0_8px_20px_rgba(38,61,50,0.18)] hover:-translate-y-0.5 hover:bg-[#385746]",
  },
  {
    name: "02 — Контурная",
    description: "Спокойный вариант для вторичных действий.",
    className:
      "border border-[#c9cec7] bg-white text-[#263d32] hover:border-[#263d32] hover:bg-[#f5f7f4]",
  },
  {
    name: "03 — Мягкая",
    description: "Нежный цветовой акцент без лишнего контраста.",
    className: "bg-[#e7efe7] text-[#263d32] hover:bg-[#d9e7da]",
  },
  {
    name: "04 — Тёмная",
    description: "Компактная графичная кнопка с чётким контрастом.",
    className: "rounded-xl bg-[#20231f] text-white hover:bg-[#3b4039]",
  },
  {
    name: "05 — Текстовая",
    description: "Лёгкое оформление для менее приоритетного действия.",
    className:
      "bg-transparent text-[#263d32] underline decoration-[#9aaa9b] decoration-2 underline-offset-4 hover:bg-[#f1f4ef]",
  },
  {
    name: "06 — Акцентная",
    description: "Тёплый заметный вариант для особого предложения.",
    className:
      "bg-[#e6a75b] text-[#29251f] shadow-[0_6px_16px_rgba(160,105,38,0.16)] hover:bg-[#f0b96f]",
  },
];

export default function ButtonGallery() {
  return (
    <main className="flex-1 bg-[#f7f6f2] px-6 py-12 text-[#20231f] dark:bg-[#151815] dark:text-[#edf0e9] sm:px-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#66695f] transition hover:text-[#20231f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20231f] dark:text-[#b2b9ae] dark:hover:text-[#edf0e9] dark:focus-visible:outline-[#edf0e9]"
        >
          <span aria-hidden="true">←</span> На главную
        </Link>
        <header className="mb-10 mt-10 max-w-2xl sm:mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#777a6e] dark:text-[#a9b2a5]">
            Коллекция компонентов
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Дизайны кнопок
          </h1>
          <p className="mt-4 text-lg leading-8 text-[#66695f] dark:text-[#b2b9ae]">
            Шесть визуальных направлений для одного и того же действия. Наведите
            курсор или перейдите к кнопке с клавиатуры, чтобы увидеть
            интерактивное состояние.
          </p>
        </header>

        <section
          aria-label="Варианты дизайна кнопки"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {designs.map((design) => (
            <article
              key={design.name}
              className="flex min-h-56 flex-col items-start justify-between rounded-2xl border border-[#e7e5dc] bg-white p-6 sm:p-7 dark:border-[#41483f] dark:bg-[#222722]"
            >
              <div>
                <h2 className="font-semibold">{design.name}</h2>
                <p className="mt-2 text-sm leading-6 text-[#777a6e] dark:text-[#a9b2a5]">
                  {design.description}
                </p>
              </div>
              <button
                type="button"
                className={`mt-8 inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#263d32] ${design.className}`}
              >
                Попробовать
              </button>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
