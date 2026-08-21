"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
    getUsers,
    User
} from "@/lib/api";


export default function UsersPage() {
    const router = useRouter();

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        loadUsers();
    }, []);


    async function loadUsers() {
        const token = localStorage.getItem("access_token");

        if (!token) {
            router.push("/login");
            return;
        }

        try {
            const usersData = await getUsers(token);

            setUsers(usersData);

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            }

            localStorage.removeItem("access_token");

            router.push("/login");

        } finally {
            setLoading(false);
        }
    }


    if (loading) {
        return (
            <main className="page-container">
                <p>Loading users...</p>
            </main>
        );
    }


    return (
        <main className="users-page">

            <div className="users-container">

                <div className="users-header">
                    <h1>User List</h1>

                    <Link
                        href="/profile"
                        className="button secondary"
                    >
                        My Profile
                    </Link>
                </div>

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                <table className="users-table">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>

                    <tbody>

                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

        </main>
    );
}