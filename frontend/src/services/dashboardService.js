import axios from "axios";

const API_URL =
  "http://localhost:5000/api/dashboard";

export const getDashboardStats = () => {
  return axios.get(API_URL);
};

export const getGrafikPanen = () => {
  return axios.get(
    `${API_URL}/grafik-panen`
  );
};

export const getGrafikPenggunaanPupuk = () => {
  return axios.get(
    `${API_URL}/grafik-penggunaan-pupuk`
  );
};