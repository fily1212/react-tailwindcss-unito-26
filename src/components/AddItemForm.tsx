import { useState } from "react";

type AddItemFormProps = {
  onAddItem: (name: string) => void;
};

export default function AddItemForm({ onAddItem }: AddItemFormProps) {
  const [text, setText] = useState<string>("");

  function handleSubmit() {
    const trimmed = text.trim();
    if (!trimmed) return;

    onAddItem(trimmed);
    setText("");
  }

  return (
    <div className="mb-8 flex gap-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Inserisci elemento"
        className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:ring-2"
      />

      <button
        onClick={handleSubmit}
        className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Aggiungi
      </button>
    </div>
  );
}
