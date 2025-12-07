import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditUser() {
const { id } = useParams();
const navigate = useNavigate();

const [user, setUser] = useState({
firstName: "",
lastName: "",
email: ""
});

useEffect(() => {
loadUser();
}, []);

const loadUser = async () => {
const result = await axios.get(`http://localhost:8080/user/${id}`);
setUser(result.data);
};

const handleChange = (e) => {
setUser({ ...user, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
e.preventDefault();
await axios.put(`http://localhost:8080/user/${id}`, user);
navigate("/");
};

return ( <div className="container mt-5"> <h3>Edit User</h3> <form onSubmit={handleSubmit}> <input type="text" name="firstName" value={user.firstName} className="form-control mb-3" onChange={handleChange}/> <input type="text" name="lastName" value={user.lastName} className="form-control mb-3" onChange={handleChange}/> <input type="email" name="email" value={user.email} className="form-control mb-3" onChange={handleChange}/> <button className="btn btn-success me-2">Update</button>
<button type="button" className="btn btn-danger" onClick={() => navigate("/")}>Cancel</button> </form> </div>
);
}
