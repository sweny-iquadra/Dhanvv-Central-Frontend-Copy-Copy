export const API_CONFIG = {
    baseURL: import.meta.env.VITE_API_BASE_URL,
    endpoints: {
        login: "/pharmacy/login",
        getPharmacies: "/pharmacy/pharmacy",
    },
};

export const apiRequest = async (endpoint, options = {}) => {
    const url = `${API_CONFIG.baseURL}${endpoint}`;

    const defaultHeaders = {
        "Content-Type": "application/json",
    };

    const config = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers,
        },
    };

    try {
        const response = await fetch(url, config);

        const contentType = response.headers.get("content-type");
        let data = null;

        if (contentType && contentType.includes("application/json")) {
            const text = await response.text();
            if (text) {
                try {
                    data = JSON.parse(text);
                } catch (parseError) {
                    console.error("JSON Parse Error:", parseError);
                    return { success: false, error: "Invalid JSON response from server" };
                }
            }
        }

        if (!response.ok) {
            const errorMessage = data?.message || `API request failed with status ${response.status}`;
            return { success: false, error: errorMessage };
        }

        return { success: true, data };
    } catch (error) {
        console.error("API Error:", error);
        return { success: false, error: error.message || "Network error occurred" };
    }
};

export const getAuthToken = () => {
    const user = localStorage.getItem("user");
    if (user) {
        try {
            const userData = JSON.parse(user);
            return userData.token;
        } catch (error) {
            console.error("Error parsing user data:", error);
            return null;
        }
    }
    return null;
};

export const apiRequestWithAuth = async (endpoint, options = {}) => {
    const token = getAuthToken();

    if (!token) {
        return { success: false, error: "No authentication token found" };
    }

    return apiRequest(endpoint, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: `Bearer ${token}`,
        },
    });
};
