import axios from "./apiClient";

const API_URL = (import.meta.env.VITE_NODE_ENV !== "development" ? import.meta.env.VITE_API_URL  : "http://localhost:8000/api/v1") + '/dashboard';

const DashboardService = {
    getChannelStat: async (accessToken) => {
        try {
            const response = await axios.get(`${API_URL}/stats`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching channel stats:", error);
            throw error;
        }
    },
    getChannelVideo: async (accessToken)=> {
        try {
            const response = await axios.get(`${API_URL}/videos`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching channel videos:", error);
            throw error;
        }
    },
}

export default DashboardService;