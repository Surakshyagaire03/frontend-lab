import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';

const features = [
  { title: 'Routing', text: 'Client-side pages with React Router, params and a 404.' },
  { title: 'Context', text: 'Theme and auth shared without prop drilling.' },
  { title: 'Tokens', text: 'One set of CSS variables drives light and dark mode.' },
];

const HERO = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085';
const heroUrl = (w) => `${HERO}?auto=format&fit=crop&w=${w}&q=75&fm=webp`;

export default function Home() {
  const [About, setAbout] = useState(null);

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

      {/* Hero (above the fold): right size, WebP, explicit dimensions, high priority */}
      <img
        src={heroUrl(800)}
        srcSet={`${heroUrl(480)} 480w, ${heroUrl(800)} 800w, ${heroUrl(1200)} 1200w`}
        sizes="(min-width: 64rem) 1024px, 100vw"
        width="1200"
        height="800"
        fetchPriority="high"
        alt="Developer workspace with laptop"
        className="h-auto w-full rounded-card"
      />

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
