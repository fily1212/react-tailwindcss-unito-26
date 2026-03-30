import type { Item } from "../types/Item";

type ItemCardProps = {
  item: Item;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
};

export default function ItemCard({
  item,
  onIncrease,
  onDecrease,
}: ItemCardProps) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow">
      <h2 className="mb-3 text-xl font-semibold">{item.name}</h2>

      <p className="mb-4 text-lg">
        Voti: <span className="font-bold">{item.votes}</span>
      </p>

      <div className="flex gap-3">
        <button
          onClick={() => onIncrease(item.id)}
          className="rounded-lg bg-green-600 px-4 py-2 font-bold text-white hover:bg-green-700"
        >
          +
        </button>

        <button
          onClick={() => onDecrease(item.id)}
          className="rounded-lg bg-red-600 px-4 py-2 font-bold text-white hover:bg-red-700"
        >
          -
        </button>
      </div>
    </div>
  );
}
