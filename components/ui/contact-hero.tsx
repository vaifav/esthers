export function ContactHero() {
  return (
    <section className="border-b border-border px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
      <div className="mx-auto max-w-7xl">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
          We&lsquo;re here to help
        </p>

        <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr] md:items-end">
          <div>
            <h1 className="max-w-3xl font-display text-page-title text-ink">
              Let&lsquo;s start a conversation.
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Have a question about an order, need help choosing something, or
              simply want to say hello? Send us a message.
            </p>
          </div>

          <p className="max-w-sm text-sm leading-7 text-muted md:justify-self-end">
            Good communication makes every experience better. Tell us what you
            need, and we&lsquo;ll take it from there.
          </p>
        </div>
      </div>
    </section>
  );
}