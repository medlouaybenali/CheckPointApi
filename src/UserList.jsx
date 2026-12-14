import { useState, useEffect } from "react";
import axios from "axios";

function UserList() {
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );
        setListOfUsers(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filtered = listOfUsers.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return <p>Loading ...</p>;
  }
  if (error) {
    return <p>Some Error Occure try again later! : {error}</p>;
  }
  return (
    <div className="container-fluid main-container">
      <div className="dashboard-header">
        <h1>User Directory</h1>
        <p>Discover and manage your users</p>
      </div>
      <input
        className="search-input"
        placeholder="Search By Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="user-grid">
        {filtered.map((user) => (
          <div className="" key={user.id}>
            <div
              className={`user-card ${selectedUser === user.id ? "Selected" : ""}`}
              onClick={() =>
                setSelectedUser(selectedUser === user.id ? null : user.id)
              }
            >
              <div className="user-header">
                <div className="user-avatar">
                  {user.name
                    .split(" ")
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </div>
              </div>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
              <p>{user.company.name}</p>
              {selectedUser === user.id && (
                <div className="user-details">
                  <p>
                    <strong>Street:</strong> {user.address.street}
                  </p>
                  <p>
                    <strong>City:</strong> {user.address.city}
                  </p>
                  <p>
                    <strong>Phone:</strong> {user.phone}
                  </p>
                  <p>
                    <strong>Website:</strong> {user.website}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
