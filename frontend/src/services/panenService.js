import axios from "axios";

const API_URL = "http://localhost:5000/api/panen";

export const getAllPanen = () => {
  return axios.get(API_URL);
};

export const createPanen = (data) => {
  return axios.post(API_URL, data);
};

export const updatePanen = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

export const deletePanen = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};