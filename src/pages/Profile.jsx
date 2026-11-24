import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { user } = useAuth();
  return (
    <>
      <h1>Profile</h1>
      <p>Logged in as {user.name} ({user.email})</p>
    </>
  );
}
