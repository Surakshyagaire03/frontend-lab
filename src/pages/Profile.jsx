import { useAuth } from '../context/AuthContext.jsx';
import { Card } from '../components/ui/Card.jsx';

export default function Profile() {
  const { user } = useAuth();
  return (
    <Card className="max-w-md space-y-2">
      <h1 className="text-2xl font-bold">Profile</h1>
      <p className="text-muted">Logged in as {user.name} ({user.email})</p>
    </Card>
  );
}
