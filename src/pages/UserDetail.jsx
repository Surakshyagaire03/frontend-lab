import { Link, useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { useUser } from '../hooks/useUsers.js';

export default function UserDetail() {
  const { id } = useParams();
  const { data: user, isPending, isError, error, refetch } = useUser(id);

  if (isPending) return <p role="status" className="text-muted">Loading user…</p>;
  if (isError) {
    return (
      <Card className="max-w-md space-y-2">
        <p role="alert">Failed: {error.message}</p>
        <Button onClick={() => refetch()}>Retry</Button>
        <Link to="/users" className="block text-primary hover:underline">Back to users</Link>
      </Card>
    );
  }

  return (
    <Card className="max-w-md space-y-2">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <p className="text-muted">Email: {user.email}</p>
      <p className="text-muted">City: {user.address?.city}</p>
      <p className="text-muted">Company: {user.company?.name}</p>
      <Link to="/users" className="text-primary hover:underline">Back to users</Link>
    </Card>
  );
}
