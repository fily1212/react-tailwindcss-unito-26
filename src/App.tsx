import PageLayout from "./components/PageLayout";
import AddItemForm from "./components/AddItemForm";
import ItemList from "./components/ItemList";
import { useVotingItems } from "./hooks/useVotingItems";

export default function App() {
  const { items, addItem, increaseVote, decreaseVote } = useVotingItems();

  return (
    <PageLayout title="App votazione">
      <AddItemForm onAddItem={addItem} />

      <ItemList
        items={items}
        onIncrease={increaseVote}
        onDecrease={decreaseVote}
      />
    </PageLayout>
  );
}
