import axios from "axios";


const API_URL="http://localhost:5000/api/laporan";


export const getLaporan = ()=>{

return axios.get(API_URL);

};