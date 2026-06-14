import "./globals.css";

export const metadata = {
  title: {
    default: "All in One Electronic Store",
    template: "%s | All in One Electronic Store",
  },
  description: "Mobile accessories, smart electronics, audio gear and charging essentials.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
