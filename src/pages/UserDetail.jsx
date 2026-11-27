import { Link, useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card.jsx';
import { users } from '../data/users.js';

export default function UserDetail() {
  const { id } = useParams();
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <Card className="space-y-2">
        <h1 className="text-2xl font-bold">User not found</h1>
        <Link to="/users" className="text-primary hover:underline">Back to users</Link>
      </Card>
    );
  }
  return (
    <Card className="max-w-md space-y-2">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <p className="text-muted">Email: {user.email}</p>
      <p className="text-muted">City: {user.city}</p>
      <Link to="/users" className="text-primary hover:underline">Back to users</Link>
    </Card>
  );
}
