import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';

const features = [
  { title: 'Routing', text: 'Client-side pages with React Router, params and a 404.' },
  { title: 'Context', text: 'Theme and auth shared without prop drilling.' },
  { title: 'Tokens', text: 'One set of CSS variables drives light and dark mode.' },
];

export default function Home() {
  const [About, setAbout] = useState(null);

  // Dynamic import(): the bundler turns this into its own chunk, fetched on click.
  async function showAbout() {
    const mod = await import('../components/AboutPanel.jsx');
    setAbout(() => mod.default);
  }

  return (
    <div className="space-y-12">
      <section className="flex flex-col items-center gap-8 md:flex-row">
        <div className="flex-1 space-y-4">
          <h1 className="text-4xl font-bold">Frontend Lab</h1>
          <p className="text-muted">
            A Vite + React 19 app styled with Tailwind v4 and design tokens.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link to="/users"><Button>Browse users</Button></Link>
            <Button variant="ghost" onClick={showAbout}>About this app</Button>
          </div>
        </div>
        <div className="flex h-40 w-full flex-1 items-center justify-center rounded-card bg-primary text-2xl font-semibold text-primary-contrast">
          React + Tailwind
        </div>
      </section>

      {About && <About />}

      <section className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4">
        {features.map((f) => (
          <Card key={f.title}>
            <h2 className="mb-2 text-lg font-semibold">{f.title}</h2>
            <p className="text-muted">{f.text}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}
