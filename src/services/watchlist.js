export function createWatchlistService(store) {
  return {
    list() {
      return store.items.map(item => ({ ...item }));
    },
    add(symbol) {
      const item = { id: String(store.nextId++), symbol, status: 'watching' };
      store.items.push(item);
      return { kind: 'created', item: { ...item } };
    },
    remove(id) {
      const index = store.items.findIndex(item => item.id === id);
      if (index >= 0) store.items.splice(index, 1);
      return { kind: 'deleted' };
    },
  };
}
