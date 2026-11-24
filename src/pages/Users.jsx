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
    // Cleanup: runs when the component unmounts (and before the effect re-runs).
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
    <>
      <h1>Users</h1>
      <p>Viewport width: {width}px</p>
      <input
        type="search"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {visible.length === 0 && <p>No users match "{search}".</p>}
      {visible.map((u) => <UserCard key={u.id} user={u} />)}
    </>
  );
}
