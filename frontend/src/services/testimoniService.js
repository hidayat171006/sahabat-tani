import axios from "axios";


const API =
"http://localhost:5000/api/testimoni";


export const getTestimoni=()=>{

return axios.get(API);

};



export const tambahTestimoni=(data)=>{

return axios.post(API,data);

};