import React, { useEffect, useState } from "react";
import axios from "axios";

function Fetch() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((response) => setUsers(response.data))
            .catch((error) => console.log(error));
    }, []);

    return (
        <div className="container mt-4">
            <h2 style={{color:'red'}} className="mb-3">Users List</h2>
            <table className="table table-bordered table-striped">
                <thead style={{backgroundColor:'green'}} >
                    <tr style={{backgroundColor:'green'}} >
                        <th style={{backgroundColor:'green'}}>Sno</th>
                        <th style={{backgroundColor:'red'}}>Name</th>
                        <th style={{backgroundColor:'orange'}}>Username</th>
                        <th style={{backgroundColor:'#000',color:'white'}}>Email</th>
                        <th style={{backgroundColor:'#b91515'}}>City</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td style={{backgroundColor:'blue'}}>{user.id}</td>
                            <td style={{backgroundColor:'white'}}>{user.name}</td>
                            <td style={{backgroundColor:'orange'}}>{user.username}</td>
                            <td style={{backgroundColor:'pink'}}>{user.email}</td>
                            <td style={{backgroundColor:'blue'}}>{user.address.city}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Fetch;
