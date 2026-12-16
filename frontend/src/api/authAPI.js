import API from "./axios";

export const registerUser = async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
};


//login
export const loginUser = async (userData) => {
    const response = await API.post("/auth/login", userData);
    return response.data;
}
return response.data;


// get logged in user

export const getCurrentUser = async () => {
    const response = await API.get("/auth/me");
    return response.data;
}
