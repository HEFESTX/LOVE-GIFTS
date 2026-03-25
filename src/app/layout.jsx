import "./globals.css";

export const metadata = {
  title: "Love gifts",
  description: "Tienda de regalos",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
    >
      <body>{children}</body>
    </html>
  );
}
