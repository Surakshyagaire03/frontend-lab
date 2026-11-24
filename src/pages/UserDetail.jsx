import { Link, useParams } from 'react-router-dom';
import { users } from '../data/users.js';

export default function UserDetail() {
  const { id } = useParams(); // always a string, e.g. "2"
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <>
        <h1>User not found</h1>
        <Link to="/users">Back to users</Link>
      </>
    );
  }
  return (
    <>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>City: {user.city}</p>
      <Link to="/users">Back to users</Link>
    </>
  );
}
