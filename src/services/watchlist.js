export function createWatchlistService(store) {
  return {
    list() {
      return store.items.map(item => ({ ...item }));
    },
    add(symbol) {
      // 发现相同返回exists
      if (store.items.some(item => item.symbol === symbol)) {   
        return { kind: 'exists' };                               
      }
      const item = { id: String(store.nextId++), symbol, status: 'watching' };
      store.items.push(item);
      return { kind: 'created', item: { ...item } };
    },
    remove(id) {
      const index = store.items.findIndex(item => item.id === id);
      // 存在就删除
      if (index >= 0){
        store.items.splice(index, 1);
        return { kind: 'deleted' };
      } 
      // 不存在返回找不到
      return { kind: 'not_found' };
    },
  };
}
