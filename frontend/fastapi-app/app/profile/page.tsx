"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { deleteProfile, getProfile, updateProfile, User } from "@/lib/api";


export default function ProfilePage() {
    const router = useRouter();

    const [user, setUser] = useState<User | null>(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        loadProfile();
    }, []);


    async function loadProfile() {
        const token = localStorage.getItem("access_token");

        if (!token) {
            router.push("/login");
            return;
        }

        try {
            const profile = await getProfile(token);

            setUser(profile);
            setName(profile.name);
            setEmail(profile.email);

        } catch {
            localStorage.removeItem("access_token");
            router.push("/login");

        } finally {
            setLoading(false);
        }
    }


    async function handleUpdate() {
        const token = localStorage.getItem("access_token");

        if (!token) {
            router.push("/login");
            return;
        }

        setError("");

        try {
            const updatedUser = await updateProfile(
                token,
                name,
                email
            );

            setUser(updatedUser);
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            }
        }
    }


    async function handleDelete() {
        const token = localStorage.getItem("access_token");

        if (!token) {
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to delete your account?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteProfile(token);

            localStorage.removeItem("access_token");

            router.push("/");

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            }
        }
    }


    function handleLogout() {
        localStorage.removeItem("access_token");

        router.push("/login");
    }


    if (loading) {
        return (
            <main className="page-container">
                <p>Loading...</p>
            </main>
        );
    }


    return (
        <main className="page-container">

            <div className="card">

                <h1>User Profile</h1>

                {user && (
                    <p>
                        User ID: {user.id}
                    </p>
                )}

                <form
                    onSubmit={(event) => {
                        event.preventDefault();
                        handleUpdate();
                    }}
                >

                    <label>
                        Name
                        <input
                            type="text"
                            value={name}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                            required
                        />
                    </label>

                    <label>
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                            required
                        />
                    </label>

                    {error && (
                        <p className="error">
                            {error}
                        </p>
                    )}

                    <button type="submit">
                        Update Profile
                    </button>

                </form>

                <div className="button-group">
                    <Link
                        href="/users"
                        className="button"
                    >
                        View User List
                    </Link>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="secondary"
                    >
                        Logout
                    </button>

                    <button
                        type="button"
                        onClick={handleDelete}
                        className="danger"
                    >
                        Delete Account
                    </button>

                </div>

            </div>

        </main>
    );
}