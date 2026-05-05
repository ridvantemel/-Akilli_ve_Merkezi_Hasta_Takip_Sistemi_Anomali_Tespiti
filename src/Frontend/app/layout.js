import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        {/* children burada (auth) veya (dashboard) layout'larını temsil eder */}
        {children}
      </body>
    </html>
  );
}