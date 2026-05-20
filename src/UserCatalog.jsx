
import "./index.css";
import { useEffect, useState } from "react";

export default function UserCatalog() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(false);

      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) throw new Error();

      const data = await res.json();

      const sorted = data.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      setUsers(sorted);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, []);

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h2>👥 Foydalanuvchilar ({users.length})</h2>
        <button className="button" onClick={fetchUsers}>
          🔄 Yangilash
        </button>
      </div>

      {loading && (
        <p className="loading">⏳ Foydalanuvchilar yuklanmoqda...</p>
      )}

      {error && (
        <p className="error">
          ❌ Ma'lumot yuklab bo'lmadi. Qayta urinib ko'ring.
        </p>
      )}

      {/* Cards */}
      <div className="grid">
        {users.map((user) => {
          const initials = user.name
            .split(" ")
            .map((n) => n[0])
            .join("");

          return (
            <div key={user.id} className="card">
              <div className="avatar">{initials}</div>

              <h3>{user.name}</h3>

              <div className="info">📧 {user.email}</div>
              <div className="info">📞 {user.phone}</div>
              <div className="info">📍 {user.address.city}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

