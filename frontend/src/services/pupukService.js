import axios from "axios";

const API_URL = "http://localhost:5000/api/pupuk";

export const getAllPupuk = () => {
  return axios.get(API_URL);
};

export const createPupuk = (data) => {
  return axios.post(API_URL, data);
};

export const updatePupuk = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

export const deletePupuk = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};