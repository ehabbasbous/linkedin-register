import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import LogoutComponent from "../Components/LogoutComponent";

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setMembers(JSON.parse(localStorage.getItem("Users")) || []);
    setUser(JSON.parse(localStorage.getItem("Logged")));
  }, []);

  if (!localStorage.getItem("Logged")) return <Navigate to="/" />;

  return (
    <div className="members-container">
      <h1>Hello, {user?.name}</h1>

      {members.map((item, index) => (
        <div className="member-card" key={index}>
          <div>
            <h3>{item.name}</h3>
            <p>{item.job}</p>
          </div>

          <Link to="/profile" state={item}>
            View Profile
          </Link>
        </div>
      ))}

      <div className="logout-btn">
        <LogoutComponent />
      </div>
    </div>
  );
}
