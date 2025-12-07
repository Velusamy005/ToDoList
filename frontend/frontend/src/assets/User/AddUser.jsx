import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
const navigate = useNavigate();

const [user, setUser] = useState({
firstName: "",
lastName: "",
email: ""
});

const handleChange = (e) => {
setUser({ ...user, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
e.preventDefault();
await axios.post("http://localhost:8080/user", user);
navigate("/");
};

return ( <div className="container mt-5"> <h3>Register Form</h3> <form onSubmit={handleSubmit}> <div className="mb-3"> <label>First Name</label> <input type="text" name="firstName" className="form-control" onChange={handleChange}/> </div>

```
    <div className="mb-3">
      <label>Last Name</label>
      <input type="text" name="lastName" className="form-control" onChange={handleChange}/>
    </div>

    <div className="mb-3">
      <label>Email</label>
      <input type="email" name="email" className="form-control" onChange={handleChange}/>
    </div>

    <button className="btn btn-primary me-2" onChange={handleSubmit}>Submit</button>
    <button type="button" className="btn btn-danger" onClick={() => navigate("/")}>Cancel</button>
  </form>
</div>

);
}
