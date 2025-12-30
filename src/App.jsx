
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h1 style={{
        color:'lime',
      }}>Users</h1>

      {users.map(user => (
        <div key={user.id}>
          <h4 style={{
            color:'blue',
          }}>{user.title}</h4>
          <h4 style={{
            color:'blue',
          }}>{user.body}</h4>
        </div>
      ))}
    </div>
  );
}

export default Users;