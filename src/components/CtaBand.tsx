import { Badge, BookButton } from './ui';

export function CtaBand({
  title = 'See the value hiding in your operations.',
  text = 'Book a free 20-minute Operations Leak Check. You get a one-page estimate of the time and revenue your current way of working is leaking.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="card relative overflow-hidden px-6 py-16 text-center sm:px-12">
          <div className="grid-floor opacity-70" aria-hidden="true" />
          <div className="relative">
            <Badge>Free, 20 minutes, no obligation</Badge>
            <h2 className="text-silver mx-auto mt-6 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-neutral-400">{text}</p>
            <div className="mt-9">
              <BookButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
