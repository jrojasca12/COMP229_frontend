import { getToken, clearJWT } from "../components/auth/auth-helper";

const apiURL = (import.meta.env.VITE_APP_APIURL || '').replace(/\/+$/, '');

const request = async (method, path, body) => {
    try {
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };

        const token = getToken();
        if (token) {
            headers['Authorization'] = 'Bearer ' + token;
        }

        const url = apiURL + path;
        const options = { method, headers };
        if (body !== undefined) {
            options.body = JSON.stringify(body);
        }
        const response = await fetch(url, options);

        const text = await response.text();
        let data;
        try {
            data = JSON.parse(text);
        } catch {
            return {
                success: false,
                message: `Unexpected response from the server (HTTP ${response.status}) for ${method} ${url}. ` +
                    `Check that the backend is running and VITE_APP_APIURL is correct.`
            };
        }

        if (response.status === 401 && token) {
            clearJWT();
            return { success: false, message: "Your session has expired. Please sign in again." };
        }

        return data;

    } catch (error) {
        console.log(error);
        return { success: false, message: error.message };
    }
};

const createApi = (resource) => {
    const base = "/api/" + resource;

    return {
        list: () => request("GET", base),
        getone: (id) => request("GET", base + "/" + id),
        create: (item) => request("POST", base, item), 
        update: (id, item) => request("PUT", base + "/" + id, item),
        remove: (id) => request("DELETE", base + "/" + id)
    };
};

export { request, createApi };
