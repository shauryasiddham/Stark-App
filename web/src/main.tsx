import { createRoot } from 'react-dom/client';
import './styles/app.css';
import './styles/themes.css';
import { App } from './App';
import { StoreProvider } from './lib/store';

createRoot(document.getElementById('root')!).render(<StoreProvider><App /></StoreProvider>);
