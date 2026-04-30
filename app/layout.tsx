import './globals.css';

export const metadata = {
  title: 'PrepAI - AI Mock Interview Coach',
  description: 'Your AI-powered interview coach with voice simulation, real-time feedback, and performance analytics.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <canvas id="bg"></canvas>
        <div className="o1 orb"></div>
        <div className="o2 orb"></div>
        <div className="loader-wall hidden" id="loader">
          <div className="spinner"></div>
          <div className="load-txt" id="loaderTxt">Loading...</div>
          <div className="load-bar-wrap"><div className="load-bar"></div></div>
        </div>
        <div className="toast" id="toast"></div>
        {children}
      </body>
    </html>
  );
}
