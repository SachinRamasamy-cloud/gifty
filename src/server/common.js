import base from "./Api";
import axios from "axios";

// get user 
export const register = (data) => {
    return axios.post(`${base}/user/register`, data)
}
export const login = (data) => {
    return axios.post(`${base}/user/login`, data)
}
export const profile = () => {
    const token = localStorage.getItem("token")
    return axios.get(`${base}/user/profile`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

// get all cards
export const getAllcard=()=>{
    return axios.get(`${base}/cards`)
}
export const getCardById = (id) => {
    return axios.get(`${base}/cards/${id}`);
}
export const buyCardAPI = (id, amount) => {
    return axios.post(`${base}/cards/buy/${id}`, { amount });
}