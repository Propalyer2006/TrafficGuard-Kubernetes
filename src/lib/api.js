const API_BASE_URL = "http://backened-service:5000/api";

export const api = {
    // Auth
    login: async (email, password) => {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const contentType = response.headers.get("content-type");
            if (contentType && contentType.indexOf("application/json") !== -1) {
                const data = await response.json();
                if (!response.ok) throw new Error(data.error || "Login failed");
                return data;
            } else {
                const text = await response.text();
                console.error("Non-JSON API response:", text);
                throw new Error("Server error: Received non-JSON response. Please check server logs.");
            }
        } catch (error) {
            console.error("Login API Error:", error);
            throw error;
        }
    },

    signup: async (email, password, fullName, phone) => {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, fullName, phone }),
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Signup failed");
        }
        return response.json();
    },

    contactUs: async (data) => {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Failed to send message");
        }
        return response.json();
    },

    // Violations
    reportViolation: async (formData) => {
        const response = await fetch(`${API_BASE_URL}/violations`, {
            method: "POST",
            body: formData, // passing raw FormData
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Failed to report violation");
        }
        return response.json();
    },

    getMyViolations: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/violations/my?userId=${userId}`);
        if (!response.ok) {
            throw new Error("Failed to fetch violations");
        }
        return response.json();
    },

    searchViolations: async (query) => {
        const response = await fetch(`${API_BASE_URL}/violations?search=${encodeURIComponent(query)}`);
        if (!response.ok) {
            throw new Error("Failed to search violations");
        }
        return response.json();
    },

    // Payments
    createPayment: async (paymentData) => {
        const response = await fetch(`${API_BASE_URL}/payments`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(paymentData),
        });
        if (!response.ok) throw new Error("Failed to process payment");
        return response.json();
    },

    getPayments: async () => {
        const response = await fetch(`${API_BASE_URL}/payments`);
        if (!response.ok) throw new Error("Failed to fetch payments");
        return response.json();
    },

    // Admin
    getAllViolations: async () => {
        const response = await fetch(`${API_BASE_URL}/violations`);
        if (!response.ok) throw new Error("Failed to fetch violations");
        return response.json();
    },

    updateViolationStatus: async (id, status) => {
        const response = await fetch(`${API_BASE_URL}/violations/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status })
        });
        if (!response.ok) throw new Error("Failed to update status");
        return response.json();
    },

    deleteViolation: async (id) => {
        const response = await fetch(`${API_BASE_URL}/violations/${id}`, {
            method: "DELETE"
        });
        if (!response.ok) throw new Error("Failed to delete violation");
        return response.json();
    },

    getStats: async () => {
        const response = await fetch(`${API_BASE_URL}/admin/stats`);
        if (!response.ok) throw new Error("Failed to fetch stats");
        return response.json();
    },

    getUsers: async () => {
        const response = await fetch(`${API_BASE_URL}/users`);
        if (!response.ok) throw new Error("Failed to fetch users");
        return response.json();
    },

    updateUser: async (id, data) => {
        const response = await fetch(`${API_BASE_URL}/users/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Failed to update user");
        return response.json();
    }
};
