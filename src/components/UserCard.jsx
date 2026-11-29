import { Link } from 'react-router-dom';
import { Card } from './ui/Card.jsx';

export default function UserCard({ user }) {
  const city = user.address?.city ?? user.city;
  return (
    <Card>
      <h3 className="text-lg font-semibold">
        <Link to={`/users/${user.id}`} className="text-primary hover:underline">{user.name}</Link>
      </h3>
      <p className="text-muted">{user.email}{city ? ` · ${city}` : ''}</p>
    </Card>
  );
}
