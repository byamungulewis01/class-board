import "./globals.css";

export const metadata = { title: "Class Board", description: "DevOps class demo app" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
