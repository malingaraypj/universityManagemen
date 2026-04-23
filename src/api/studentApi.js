import axios from "axios";

const baseUrl = `${import.meta.env.VITE_BASE_URL}/students`;

export const createStudent = async (student) => {
  try {
    const response = await axios.post(`${baseUrl}`, student);
    const data = response.data;

    return data;
  } catch (err) {
    console.log(err);
  }
};

export const updateStudent = async (student, studentId) => {
  try {
    const response = await axios.put(`${baseUrl}/${studentId}`, student);
    const data = response.data;

    return data;
  } catch (err) {
    console.log(err);
  }
};

export const getAllStudents = async () => {
  try {
    const response = await axios.get(`${baseUrl}`);
    const data = response.data;

    return data;
  } catch (err) {
    console.log(err);
  }
};

export const searchStudentsByEmailAndName = async (val) => {
  try {
    const response = await axios.get(`${baseUrl}/search?search=${val}`);
    const data = response.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};

export const getStudentTranscript = async (studentId) => {
  try {
    const response = await axios.get(`${baseUrl}/${studentId}/transcript`);
    const data = response.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
