import UsersSkeleton from '../components/UsersSkeleton.jsx';
import UserCard from '../components/UserCard.jsx';
import AddUserForm from '../components/AddUserForm.jsx';
import { Button } from '../components/ui/Button.jsx';
import { useUsers } from '../hooks/useUsers.js';
import { useUiStore } from '../store/ui.js';

export default function Users() {
  const { data: users, isPending, isError, error, refetch, isFetching } = useUsers();

  // Selectors: this component only re-renders when these specific values change.
  const view = useUiStore((s) => s.view);
  const setView = useUiStore((s) => s.setView);
  const search = useUiStore((s) => s.search);
  const setSearch = useUiStore((s) => s.setSearch);

  if (isPending) return <UsersSkeleton />;
  if (isError) {
    return (
      <div role="alert" className="space-y-2">
        <p>Failed: {error.message}</p>
        <Button onClick={() => refetch()}>Retry</Button>
      </div>
    );
  }

  const needle = search.trim().toLowerCase();
  const visible = users.filter((u) =>
    `${u.name} ${u.email}`.toLowerCase().includes(needle),
  );

  const listClass =
    view === 'grid'
      ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
      : 'flex flex-col gap-2';

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Users</h1>
      <AddUserForm />

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-0 flex-1 rounded-card border border-line bg-surface px-3 py-2 focus-visible:outline-2 focus-visible:outline-primary"
        />
        <Button variant={view === 'grid' ? 'primary' : 'ghost'} onClick={() => setView('grid')}>Grid</Button>
        <Button variant={view === 'list' ? 'primary' : 'ghost'} onClick={() => setView('list')}>List</Button>
      </div>

      {isFetching && <small className="text-muted">Refreshing…</small>}
      {visible.length === 0 && <p className="text-muted">No users match "{search}".</p>}
      <ul className={listClass}>
        {visible.map((u) => (
          <li key={u.id}><UserCard user={u} /></li>
        ))}
      </ul>
    </div>
  );
}
