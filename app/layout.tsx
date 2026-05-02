import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Freelancer Payment Tracker — Track Client Payment Patterns & Red Flags',
  description: 'Analyze client payment history, predict late payments, and identify clients with poor payment patterns. Risk scoring and predictive analytics for freelancers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="63f2c4f1-09d1-4d02-adc6-8821ce845e0e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
