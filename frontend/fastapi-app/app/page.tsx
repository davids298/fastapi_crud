import Link from "next/link";

export default function Home() {
    return (
        <main className="page-container">
            <div className="card">
                <h1>User Management</h1>

                <p>
                    Register a new account or log in to manage your profile.
                </p>

                <div className="button-group">
                    <Link href="/login" className="button">
                        Login
                    </Link>

                    <Link href="/register" className="button secondary">
                        Register
                    </Link>
                </div>
            </div>
        </main>
    );
}