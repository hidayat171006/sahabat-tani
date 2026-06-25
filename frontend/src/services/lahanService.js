import axios from "axios";

const API_URL = "http://localhost:5000/api/lahan";

export const getAllLahan = () => {
  return axios.get(API_URL);
};

export const createLahan = (data) => {
  return axios.post(API_URL, data);
};

export const updateLahan = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

export const deleteLahan = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};