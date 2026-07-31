import * as React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function render(url: string) {
  return renderToString(
    <React.StrictMode>
      <App initialUrl={url} />
    </React.StrictMode>
  );
}
