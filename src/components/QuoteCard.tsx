import { QUOTE } from "../data";
import Reveal from "./Reveal";

export default function QuoteCard() {
  return (
    <Reveal className="mx-auto mt-16 mb-16 max-w-[736px]">
      <figure className="relative flex items-start gap-4 rounded-2xl border border-line px-6 py-8 md:px-10">
        <span
          className="-mt-4 -mb-28 -ml-2 font-[Georgia,serif] text-[150px] font-bold leading-[0.8] text-quote-mark select-none md:text-[210px]"
          aria-hidden="true"
        >
          &ldquo;
        </span>
        <div className="flex-1 pt-2">
          <blockquote className="font-serif text-xl italic leading-snug text-fg">&ldquo;{QUOTE.text}&rdquo;</blockquote>
          <figcaption className="mt-2 text-right font-hand text-lg text-subtle">- {QUOTE.author}</figcaption>
        </div>
      </figure>
    </Reveal>
  );
}
