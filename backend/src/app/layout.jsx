export const metadata = {
  title: 'HackPro API Server',
  description: 'HackPro Production Platform Backend API',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif', background: '#0a0a0f', color: '#fff' }}>
        {children}
      </body>
    </html>
  );
}
