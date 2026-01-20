import axios from "axios";

const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const CreateContact = async (data: any) => {
    const response = await axiosInstance.post("/api/v1/contact/create-contact", data);
    return response;
};

export const GetAllContactInfo = async () => {
    const response = await axiosInstance.get("/api/v1/contact-info/get-all-contact-info");
    return response;
};