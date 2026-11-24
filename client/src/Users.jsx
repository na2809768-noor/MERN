
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get("https://mern-fawn-psi.vercel.app/")
            .then(result => {
                setUsers(Array.isArray(result.data) ? result.data : []);
            })
            .catch(err => console.log(err.response?.data || err.message));
    }, []);

    const handleDelete = (id) => {
        axios.delete("https://mern-fawn-psi.vercel.app/deleteUser/" + id)
            .then(() => {
                setUsers(prevUsers => prevUsers.filter(user => user._id !== id));
            })
            .catch(err => console.log(err.response?.data || err.message));
    };

    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
            <div className="w-50 bg-white rounded p-3">
                <Link to="/create" className="btn btn-success">Add +</Link>

                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.age}</td>
                                <td>
                                    <Link to={`/update/${user._id}`} className="btn btn-success">
                                        Update
                                    </Link>

                                    <button
                                        className="btn btn-danger ms-2"
                                        onClick={() => handleDelete(user._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Users;
