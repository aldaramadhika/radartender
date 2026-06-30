export const metadata = {
  title: 'Radar Tender Indonesia',
  description: 'Aggregator Data Tender Pemerintah, BUMN, dan Swasta',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}