import { useState } from "react";
import type { Item } from "../types/Item";

export function useVotingItems() {
  const [items, setItems] = useState<Item[]>([]);

  function addItem(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;

    const newItem: Item = {
      id: crypto.randomUUID(),
      name: trimmed,
      votes: 0,
    };

    setItems((prev) => [...prev, newItem]);
  }

  function increaseVote(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, votes: item.votes + 1 } : item
      )
    );
  }

  function decreaseVote(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, votes: item.votes - 1 } : item
      )
    );
  }

  return {
    items,
    addItem,
    increaseVote,
    decreaseVote,
  };
}
