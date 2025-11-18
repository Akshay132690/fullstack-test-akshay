// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import { toast } from "react-toastify";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError("");
        const res = await loginUser(form);
        if (res && res.token) {
            toast.success("Login Successful!");
            localStorage.setItem("token", res.token);
            localStorage.setItem("user", JSON.stringify(res.user));

            setTimeout(() => {
                navigate("/dashboard");
            }, 1500);
        } else {
            setError(res.message || "Login failed");
        }
    };

    return (
        <div style={{ maxWidth: 500, margin: "40px auto", padding: 20, border: "1px solid #ddd", borderRadius: 8 }}>

            <form onSubmit={onSubmit} style={{ padding: "1rem", backgroundColor: "lightblue", margin: "1rem", boxShadow: "2px 4px 8px 0px" }}>
                <h2 style={{ textAlign: "center" }}>Login</h2>

                <div style={{ marginBottom: 10 }}>
                    <label>Username</label><br />
                    <input name="email" type="email" value={form.email} onChange={onChange} required style={{ width: "95%", padding: 8 }} />
                </div>
                <div style={{ marginBottom: 10 }}>
                    <label>Password</label><br />
                    <input name="password" type="password" value={form.password} onChange={onChange} required style={{ width: "95%", padding: 8 }} />
                </div>
                <div style={{ display: "flex" }}>
                    <button type="submit" style={{ padding: "10px 20px", backgroundColor: "limegreen", borderRadius: 5 }}>
                        Login</button><p style={{ marginLeft: "8rem" }}>Not Registered ? <a href="/register">Create Account</a></p>
                </div>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div >
    );
}
