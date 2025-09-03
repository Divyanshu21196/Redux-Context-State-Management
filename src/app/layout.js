import './globals.css';
import { ReduxProvider } from './providers/ReduxProvider';
import { ContextProvider } from './providers/ContexProvider';

export const metadata = {
  title: 'TODO App',
  description: 'Next.js TODO app with state management',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <ContextProvider>
            {children}
          </ContextProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
