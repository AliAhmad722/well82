import "./globals.css";

export const metadata = {
  title: "Ali Ahmad — Dollar Rates",
  description: "Simple Dollar/Finance Info Page",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
