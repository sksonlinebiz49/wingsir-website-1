import type {Metadata} from 'next';
import {Montserrat, Playfair_Display} from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'WINGSIR-ABROAD LLP | Overseas Education & Visa Support',
  description: 'WINGSIR-ABROAD LLP is a Delhi-headquartered overseas education and visa support firm helping students study in the USA, Canada, UK, Australia, and Europe.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (typeof window !== 'undefined') {
                  var _fetch = window.fetch;
                  Object.defineProperty(window, 'fetch', {
                    configurable: true,
                    enumerable: true,
                    get: function() { return _fetch; },
                    set: function(v) { _fetch = v; }
                  });
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#020817] text-slate-50" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
