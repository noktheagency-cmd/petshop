import "./globals.css";
import { APP_DESCRIPTION, APP_NAME, APP_VERSION } from "../lib/app-meta";

export const metadata = {
  title: `${APP_NAME} v${APP_VERSION}`,
  description: APP_DESCRIPTION
};

export default function RootLayout({ children }) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  );
}
