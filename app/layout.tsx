import "./globals.css";

export default function RootLayout({
  children,
  auth,
}: {
  children: React.ReactNode;
  auth: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className=" flex min-h-full flex-col">
        {children}
        {auth}
      </body>
    </html>
  );
}
