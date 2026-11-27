import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card.jsx';

export default function NotFound() {
  return (
    <Card className="max-w-md space-y-2">
      <h1 className="text-2xl font-bold">404: Page not found</h1>
      <Link to="/" className="text-primary hover:underline">Go home</Link>
    </Card>
  );
}
