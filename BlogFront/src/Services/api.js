import axios from "axios";

const API = "http://localhost:8080/api/posts";

export const getPosts = () => axios.get(API);
export const getPost = (id) => axios.get(`${API}/${id}`);
export const createPosts = (data) => axios.post(API, data);
export const updatePosts = (id, data) => axios.put(`${API}/${id}`, data);
export const deletePosts = (id) => axios.delete(`${API}/${id}`);