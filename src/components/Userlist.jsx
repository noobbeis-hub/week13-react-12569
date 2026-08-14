import { useState } from "react";

function UserList() {
    const [users, setUsers] = useState([]);


        useeffect(() => {
            fetch("https://jsonplaceholder.typicode.com/users")
                .then((response) => response.json())
                .then(setUsers);

        }, []);

        return (
            <dev style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
                <ul style={{maxWidth: "400px", width: "100%", padding: "0", listStyleType: "none"}}>
                    {users.map((user) => (
                        <li key={user.id} style={{padding: "8px", borderBottom: "1px solid #ccc"}}>
                            <strong>{user.name}</strong> - {user.email}
                        </li>
                    ))}
                </ul>
            </dev>
        );
    }
            
            
            
            
