import { useEffect, useState } from 'react';
import UserCard from '../components/UserCard.jsx';
import { users } from '../data/users.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export default function Users() {
  const [search, setSearch] = useLocalStorage('users-search', '');
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    console.log('effect: add resize listener');
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => {
      console.log('cleanup: remove resize listener');
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const needle = search.trim().toLowerCase();
  const visible = users.filter((u) =>
    `${u.name} ${u.email} ${u.city}`.toLowerCase().includes(needle),
  );

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Users</h1>
      <p className="text-muted">Viewport width: {width}px</p>
      <input
        type="search"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-sm rounded-card border border-line bg-surface px-3 py-2 focus-visible:outline-2 focus-visible:outline-primary"
      />
      {visible.length === 0 && <p className="text-muted">No users match "{search}".</p>}
      {/* Grid: 1 column on mobile, 2 from sm:, 3 from lg: */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((u) => (
          <li key={u.id}><UserCard user={u} /></li>
        ))}
      </ul>
    </div>
  );
}
