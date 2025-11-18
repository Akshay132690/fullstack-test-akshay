// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";
import { toast } from "react-toastify";

export default function Register() {
    const [form, setForm] = useState({ name: "", dob: "", email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError("");
        const res = await registerUser(form);
        if (res && res.token) {
            // Save all user information coming from node.js apis to localStorage 
            toast.success("Registration Successful!");
            localStorage.setItem("token", res.token);
            localStorage.setItem("user", JSON.stringify(res.user));
            // Redirect to login
            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } else {
            setError(res.message || "Registration failed");
        }
    };

    return (
        <div style={{ maxWidth: 500, margin: "40px auto", padding: 20, border: "1px solid #ddd", borderRadius: 8 }}>

            <form onSubmit={onSubmit} style={{ padding: "1rem", backgroundColor: "lightblue", margin: "1rem", boxShadow: "2px 4px 8px 0px" }}>
                <h2 style={{ textAlign: "center" }}>Register</h2>
                <div style={{ marginBottom: 10 }}>
                    <label>Name</label><br />
                    <input name="name" value={form.name} onChange={onChange} required style={{ width: "95%", padding: 8 }} />
                </div>
                <div style={{ marginBottom: 10 }}>
                    <label>Date of birth</label><br />
                    <input name="dob" value={form.dob} onChange={onChange} placeholder="DD-MM-YYYY" required style={{ width: "95%", padding: 8 }} />
                </div>
                <div style={{ marginBottom: 10 }}>
                    <label>Email</label><br />
                    <input name="email" type="email" value={form.email} onChange={onChange} required style={{ width: "95%", padding: 8 }} />
                </div>
                <div style={{ marginBottom: 10 }}>
                    <label>Password</label><br />
                    <input name="password" type="password" value={form.password} onChange={onChange} required style={{ width: "95%", padding: 8 }} />
                </div>
                <div style={{ display: "flex" }}>
                    <button type="submit" style={{ padding: "10px 20px", backgroundColor: "mediumpurple", borderRadius: 5 }}>Register</button>
                    <p style={{ marginLeft: "8rem" }}>Already Registered ? <a href="/login"  > Login</a></p>
                </div>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}
