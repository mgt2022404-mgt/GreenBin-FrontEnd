import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/garbage-requests';

export const getAllRequests = () => axios.get(API_BASE_URL);

export const updateRequestStatus = (id, status) =>
  axios.put(`${API_BASE_URL}/${id}`, { status });
