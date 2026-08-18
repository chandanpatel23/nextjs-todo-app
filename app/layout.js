import './globals.css'

export const metadata = { title: 'Todo — Focus on what matters', description: 'A simple, fast todo app.' }

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
