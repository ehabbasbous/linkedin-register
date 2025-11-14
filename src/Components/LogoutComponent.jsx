import { useNavigate } from "react-router-dom";

export default function LogoutComponent() {
  const navigate = useNavigate();

  const HandleClick = () => {
    localStorage.removeItem("Logged");
    navigate("/");
  };

  return (
    <div className="logout-btn">
      <button onClick={HandleClick}>Logout</button>
    </div>
  );
}
