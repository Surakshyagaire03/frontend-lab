import { Link } from 'react-router-dom';

export default function UserCard({ user }) {
  return (
    <div className="card">
      <h3><Link to={`/users/${user.id}`}>{user.name}</Link></h3>
      <p>{user.email} · {user.city}</p>
    </div>
  );
}
