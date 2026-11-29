import { useState } from 'react';
import { Button } from './ui/Button.jsx';
import { Card } from './ui/Card.jsx';
import { useCreateUser } from '../hooks/useUsers.js';

const inputClass =
  'min-w-0 flex-1 rounded-card border border-line bg-bg px-3 py-2 focus-visible:outline-2 focus-visible:outline-primary';

export default function AddUserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { mutate, isPending, isError, error } = useCreateUser();

  function handleSubmit(e) {
    e.preventDefault();
    mutate(
      { name, email },
      { onSuccess: () => { setName(''); setEmail(''); } },
    );
  }

  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-semibold">Add user</h2>
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
        <input className={inputClass} placeholder="Name" value={name}
          onChange={(e) => setName(e.target.value)} required />
        <input className={inputClass} type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Adding…' : 'Add user'}
        </Button>
      </form>
      {isError && <p role="alert" className="text-red-500">Could not add user: {error.message}</p>}
    </Card>
  );
}
