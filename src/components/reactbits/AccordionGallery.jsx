import { useState } from 'react';

export function AccordionGallery({ items, onSelect }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  return (
    <div className="flex h-44 w-full gap-1.5 overflow-hidden rounded-xl">
      {items.map((item, idx) => {
        const isOpen = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onMouseEnter={() => setActiveId(item.id)}
            onClick={() => onSelect?.(idx)}
            className={`relative h-full overflow-hidden rounded-xl transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-amber-400 ${
              isOpen ? 'flex-[4]' : 'flex-1 opacity-70 hover:opacity-100'
            }`}
          >
            <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <span className="absolute bottom-2 left-2 right-2 truncate text-left text-xs font-semibold text-zinc-100">
              {isOpen ? item.title : `U${item.id}`}
            </span>
          </button>
        );
      })}
    </div>
  );
}
