import api from "./axios";

export const sendContactMessage = async (formData) => {
  try {
    const response = await api.post(
      "/contact",
      formData
    );

    return response.data;
  } catch (error) {
    console.log(
      error.response?.data || error.message
    );

    throw error;
  }
};