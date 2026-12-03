export const metadata = {
  title: 'Gift Card Proxy',
  description: 'Proxy purchase flow for Go-To Visa Gift Card',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#000', color: '#fff', fontFamily: 'system-ui,sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
