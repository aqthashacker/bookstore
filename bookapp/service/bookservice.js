import axios from "axios";

// Create an Axios instance
const axiosClient = axios.create({
  baseURL: "http://localhost:8081",
    headers: { "Access-Control-Allow-Origin": "*" }

});

// GET request
export async function getRequest(URL) {
  try {
    const response = await axiosClient.get(URL);
    return response.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}

// POST request
export async function postRequest(URL, payload) {
  try {
    const response = await axiosClient.post(URL, payload);
    return response.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}

// PUT request
export async function putRequest(URL, payload) {
  try {
    const response = await axiosClient.put(URL, payload);
    return response.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}

// DELETE request
export async function deleteRequest(URL) {
  try {
    const response = await axiosClient.delete(URL);
    return response.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}
