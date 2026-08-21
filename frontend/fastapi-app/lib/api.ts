const API_URL = "http://localhost:8000";

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface LoginResponse {
    access_token: string;
    token_type: string;
}


export async function registerUser(
    name: string,
    email: string,
    password: string
): Promise<User> {
    const response = await fetch(`${API_URL}/users/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name,
            email,
            password,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail ?? "Registration failed");
    }

    return data;
}


export async function loginUser(
    email: string,
    password: string
): Promise<LoginResponse> {
    const body = new URLSearchParams();

    body.append("username", email);
    body.append("password", password);

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail ?? "Login failed");
    }

    return data;
}

export async function getUsers(token: string): Promise<User[]> {
    const response = await fetch(`${API_URL}/users/`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail ?? "Could not get users");
    }

    return data;
}

export async function getProfile(token: string): Promise<User> {
    const response = await fetch(`${API_URL}/users/profile`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail ?? "Could not get profile");
    }

    return data;
}


export async function updateProfile(
    token: string,
    name: string,
    email: string
): Promise<User> {
    const response = await fetch(`${API_URL}/users/profile`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            name,
            email,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail ?? "Could not update profile");
    }

    return data;
}


export async function deleteProfile(token: string): Promise<void> {
    const response = await fetch(`${API_URL}/users/profile`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail ?? "Could not delete profile");
    }
}