import type { ReactNode } from "react";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export function Accordion({
  items,
  group,
}: {
  items: AccordionItem[];
  group: string;
}) {
  return (
    <div className="border-t border-violet/20">
      {items.map((item, i) => (
        <details
          key={item.id}
          name={group}
          open={i === 0}
          className="group border-b border-violet/20"
        >
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-sm uppercase tracking-[0.16em]">
            {item.title}
            <span aria-hidden className="relative h-3 w-3 shrink-0">
              <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
              <span className="absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-300 group-open:rotate-90" />
            </span>
          </summary>
          <div className="accordion-body pb-6">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
