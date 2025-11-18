// src/pages/Dashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Dashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const logout = () => {
        toast.success("Logout Successful!");
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setTimeout(() => {
            navigate("/login");
        }, 1500);
    };

    return (
        <div style={{ padding: 20, maxWidth: 900, margin: "30px auto", backgroundColor: "white" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>Dashboard</h2>
                <div>
                    <span style={{ marginRight: 8 }}>{user?.name || "User"}</span>
                    <button onClick={logout} style={{ backgroundColor: "red", width: "6rem", height: "2rem", color: "white", borderRadius: 5 }}>Logout</button>
                </div>
            </div>

            {/* <p>Protected static table (visible only after login/register)</p> */}

            <table style={{ width: "100%", borderCollapse: "collapse", borderStyle: "1px solid red" }}>
                <thead>
                    <tr>
                        <th style={{ border: "1px solid #ddd", padding: 8 }}>ID</th>
                        <th style={{ border: "1px solid #ddd", padding: 8 }}>Item</th>
                        <th style={{ border: "1px solid #ddd", padding: 8 }}>Description</th>
                        <th style={{ border: "1px solid #ddd", padding: 8 }}>Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>1</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Sample A</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Example item</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>2025-11-18</td>
                    </tr>
                    <tr>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>2</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Sample B</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Example item 2</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>2025-11-18</td>
                    </tr>
                    <tr>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>3</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Sample C</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Example item 3</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>2025-11-18</td>
                    </tr>
                    <tr>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>4</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Sample D</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Example item 4</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>2025-11-18</td>
                    </tr>
                    <tr>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>5</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Sample E</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>Example item 5</td>
                        <td style={{ border: "1px solid #ddd", padding: 8 }}>2025-11-18</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
