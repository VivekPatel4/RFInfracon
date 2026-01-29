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

export const GetSeoByPage = async (page: string) => {
    try {
        const response = await axiosInstance.get(`/api/v1/seo/${page}`);
        return response.data;
    } catch (error) {
        return null;
    }
};

export const getAllBanners = async () => {
    const response = await axiosInstance.get("/api/v1/banner/get-all-banners?isActive=true");
    return response;
};

export const getAllBlogs = async () => {
    const response = await axiosInstance.get("/api/v1/blog/get-all-blogs?isActive=true");
    return response;
};

export const getBlogById = async (id: string) => {
    const response = await axiosInstance.get(`/api/v1/blog/get-blog/${id}`);
    return response;
};

export const getAllProjects = async () => {
    const response = await axiosInstance.get("/api/v1/project/get-all-projects?isActive=true");
    return response;
};

export const getHomeData = async () => {
    const response = await axiosInstance.get("/api/v1/project/get-home-data");
    return response;
};

export const requestQuote = async (data: any) => {
    const response = await axiosInstance.post("/api/v1/contact/request-quote", data);
    return response;
};
