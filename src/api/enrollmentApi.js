import axios from "axios";

const baseUrl = `${import.meta.env.VITE_BASE_URL}/enrollments`;

export const getAllEnrollments = async (status) => {
  try {
    let url = `${baseUrl}`;

    if (status) url = `${baseUrl}?status=${status}`;

    const response = await axios.get(url);
    const data = response.data;

    return data;
  } catch (err) {
    console.log(err);
  }
};

export const getEnrolledStudents = async (courseId) => {
  try {
    const response = await axios.get(`${baseUrl}/course/${courseId}`);
    const data = response.data;

    return data;
  } catch (err) {
    console.log(err);
  }
};
