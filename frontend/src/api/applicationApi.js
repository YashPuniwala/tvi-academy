import api from "./axios";

export const submitApplication =
  async (formData) => {
    try {
      const response = await api.post(
        "/application",
        formData
      );

      return response.data;
    } catch (error) {
      console.log(error);

      throw error;
    }
  };