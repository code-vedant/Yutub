import axios from "./apiClient";

const API_URL = (import.meta.env.VITE_NODE_ENV !== "development" ? import.meta.env.VITE_API_URL  : "http://localhost:8000/api/v1") + '/videos'


const VideoService = {
  getAllVideos: async (filters) => {
    try {
      const response = await axios.get(`${API_URL}/`,{
        params:filters
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching videos:", error);
      throw error;
    }
  },

  getUserVideos: async (userId) => {
    try {
      const response = await axios.get(`${API_URL}/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching user videos:", error);
      throw error;
    }
  },

  getVideoById: async (videoId) => {
    try {
      const response = await axios.get(`${API_URL}/${videoId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching video with ID ${videoId}:`, error);
      throw error;
    }
  },

  uploadVideo: async ({accessToken}, data) => {
    try {
      const response = await axios.post(`${API_URL}/`, data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error uploading video:", error.response?.data.message);
      throw error;
    }
  },

  updateVideo: async ({accessToken}, videoId, data) => {
    try {
      const response = await axios.patch(`${API_URL}/${videoId}`, data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error updating video with ID ${videoId}:`, error);
      throw error;
    }
  },
  deleteVideo: async ({accessToken}, videoId) => {
    try {
      const response = await axios.delete(`${API_URL}/${videoId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error deleting video with ID ${videoId}:`, error);
      throw error;
    }
  },
  togglePublishStatus: async ({accessToken}, videoId) => {
    try {
      const response = await axios.patch(
        `${API_URL}/toggle/publish/${videoId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error(
        `Error toggling publish status for video with ID ${videoId}:`,
        error.message
      );
      throw error;
    }
  },
  addToWatchHistory: async ({accessToken}, videoId) => {
    try {
      const response = await axios.post(`${API_URL}/watchhistory/${videoId}`, {}, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      return response.data
    } catch (error) {
      console.error(`Error adding video with ID ${videoId} to watch history:`, error);
      throw error;
      
    }
  },
  removeFromWatchHistory: async ({accessToken}, videoId) => {
    try {
      const response = await axios.delete(`${API_URL}/watchhistory/${videoId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return response.data
    } catch (error) {
      console.error(`Error removing video with ID ${videoId} from watch history:`, error);
      throw error;
    }
  }
};

export default VideoService;
