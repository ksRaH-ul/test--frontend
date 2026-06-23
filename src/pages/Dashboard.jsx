import { useNavigate } from "react-router-dom";

function Dashboard() {
  const name = localStorage.getItem("name");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("name");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Hello {name}</h1>

        <button onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;