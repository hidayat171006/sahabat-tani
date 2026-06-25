import axios from "axios";

const API_URL =
  "http://localhost:5000/api/penggunaan-pupuk";

export const getAllPenggunaanPupuk = () => {
  return axios.get(API_URL);
};

export const createPenggunaanPupuk = (data) => {
  return axios.post(API_URL, data);
};

export const deletePenggunaanPupuk = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};