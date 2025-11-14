import { useLocation, Link, Navigate } from "react-router-dom";
import LogoutComponent from "../Components/LogoutComponent";

export default function ProfilePage() {
  const user = useLocation().state;

  if (!localStorage.getItem("Logged")) return <Navigate to="/" />;

  return (
    <div className="profile-container">
      <div className="top-links">
        <Link to="/members">⬅ Back to Members</Link>
      </div>

      <h2>User Profile</h2>

      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Job:</strong> {user.job}
      </p>

      <div className="logout-btn">
        <LogoutComponent />
      </div>
    </div>
  );
}
