import { createStore } from './store.js';
import { createWatchlistService } from './services/watchlist.js';
import { createWatchlistRoutes } from './routes/watchlist.js';

// Each app owns its data, so separate tests do not affect one another.
export function createApp() {
  return createWatchlistRoutes(createWatchlistService(createStore()));
}
