import axios from "axios";

const axiosPublic = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

// Without a backend URL, fail API calls immediately instead of letting them hit
// the site itself (which would return the HTML page and break components).
axiosPublic.interceptors.request.use(config => {
    if (!import.meta.env.VITE_API_URL) {
        return Promise.reject(new Error('API is not configured'));
    }
    return config;
});

const useAxiosPublic = () => {
    return axiosPublic;
};

export default useAxiosPublic;