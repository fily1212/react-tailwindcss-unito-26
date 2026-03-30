import ItemCard from "./ItemCard";
import type { Item } from "../types/Item";

type ItemListProps = {
  items: Item[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
};

export default function ItemList({
  items,
  onIncrease,
  onDecrease,
}: ItemListProps) {
  if (items.length === 0) {
    return <p className="text-gray-500">Nessun elemento inserito.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
        />
      ))}
    </div>
  );
}
