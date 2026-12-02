import { createApp } from './app.js';
createApp().listen(Number(process.env.PORT ?? 3001), '127.0.0.1', () => console.log('Notes API ready'));
