import axios, { AxiosError } from "axios";
import { BASE_API_URL } from "@/global";

// Inisialisasi axios instance
const axiosInstance = axios.create({
  baseURL: BASE_API_URL,
});

// Fungsi pembuat header
const buildHeaders = (token?: string, contentType?: string) => {
  const headers: Record<string, string> = {};
  if (token && token !== "null") {
    headers["Authorization"] = `Bearer ${token}`;
  }
  if (contentType) headers["Content-Type"] = contentType;
  return headers;
};

// === GET ===
export const get = async (url: string, token?: string) => {
  try {
    const headers = buildHeaders(token);
    const result = await axiosInstance.get(url, { headers });
    return { status: true, data: result.data };
  } catch (error) {
    const err = error as AxiosError<{ message?: string; code?: number }>;
    if (err.response) {
      console.log(err.response.data?.message ?? err.message);
      return {
        status: false,
        message: `${err.response.status}: ${err.response.data?.message ?? "something wrong"}`,
      };
    }
    console.log(err);
    return { status: false, message: `Something went wrong: ${err.message}` };
  }
};

// === POST ===
export const post = async (url: string, data: any, token?: string) => {
  try {
    const contentType =
      data instanceof FormData ? "multipart/form-data" : "application/json";
    const headers = buildHeaders(token, contentType);
    const result = await axiosInstance.post(url, data, { headers });
    return { status: true, data: result.data };
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    if (err.response) {
      console.log(err.response.data?.message);
      return { status: false, message: `${err.response.data?.message ?? "something wrong"}` };
    }
    console.log(err);
    return { status: false, message: `Something went wrong` };
  }
};

// === PUT ===
export const put = async (url: string, data: any, token?: string) => {
  try {
    const contentType =
      data instanceof FormData ? "multipart/form-data" : "application/json";
    const headers = buildHeaders(token, contentType);
    const result = await axiosInstance.put(url, data, { headers });
    return { status: true, data: result.data };
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    if (err.response) {
      console.log(err.response.data?.message);
      return { status: false, message: `${err.response.status}: something wrong` };
    }
    console.log(err);
    return { status: false, message: `Something went wrong` };
  }
};

// === DELETE ===
export const drop = async (url: string, token?: string) => {
  try {
    const headers = buildHeaders(token);
    const result = await axiosInstance.delete(url, { headers });
    return { status: true, data: result.data };
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    if (err.response) {
      console.log(err.response.data?.message);
      return { status: false, message: `${err.response.status}: something wrong` };
    }
    console.log(err);
    return { status: false, message: `Something went wrong` };
  }
};

// === POST FILE ===
export const postFile = async (url: string, data: any, token?: string) => {
  try {
    const headers = buildHeaders(token, "multipart/form-data");
    const result = await axiosInstance.post(url, data, { headers });
    return { status: true, data: result.data };
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    if (err.response) {
      console.log(err.response.data?.message);
      return { status: false, message: `${err.response.status}: something wrong` };
    }
    console.log(err);
    return { status: false, message: `Something went wrong` };
  }
};

// === PUT FILE ===
export const putFile = async (url: string, data: any, token?: string) => {
  try {
    const headers = buildHeaders(token, "multipart/form-data");
    const result = await axiosInstance.put(url, data, { headers });
    return { status: true, data: result.data };
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    if (err.response) {
      console.log(err.response.data?.message);
      return { status: false, message: `${err.response.status}: something wrong` };
    }
    console.log(err);
    return { status: false, message: `Something went wrong` };
  }
};


// import axios, { AxiosError } from "axios";
// import { BASE_API_URL } from "@/global";

// const axiosInstance = axios.create({
//     baseURL: BASE_API_URL
// })

// const buildHeaders = (token?: string, contentType?: string) => {
//     const headers: Record<string, string> = {}
//     if (token && token !== "null") {
//         headers["Authorization"] = `Bearer ${token}`
//     }
//     if (contentType) headers["Content-Type"] = contentType
//     return headers
// }

// export const get = async (url: string, token?: string) => {
//     try {
//         const headers = buildHeaders(token)
//         const result = await axiosInstance.get(url, { headers })

//         return {
//             status: true,
//             data: result.data
//         }
//     } catch (error) {
//         const err = error as AxiosError<{ message?: string, code?: number }>
//         if (err.response) {
//             console.log(err.response.data?.message ?? err.message);
//             return {
//                 status: false,
//                 message: `${err.response.status}: ${err.response.data?.message ?? 'something wrong'}`
//             }
//         }
//         console.log(err);
//         return {
//             status: false,
//             message: `Something went wrong: ${err.message}`
//         }
//     }
// }

// export const post = async (url: string, data: string | FormData, token?: string) => {
//     try {
//         const contentType = (typeof data === 'string') ? "application/json" : "multipart/form-data"
//         const headers = buildHeaders(token, contentType)
//         const result = await axiosInstance.post(url, data, { headers })

//         return {
//             status: true,
//             data: result.data
//         }
//     } catch (error) {
//         const err = error as AxiosError<{ message?: string }>
//         if (err.response) {
//             console.log(err.response.data?.message);
//             return { status: false, message: `${err.response.data?.message ?? 'something wrong'}` }
//         }
//         console.log(err);
//         return { status: false, message: `Something went wrong` }
//     }
// }

// export const put = async (url: string, data: string | FormData, token?: string) => {
//     try {
//         const contentType = (typeof data === 'string') ? "application/json" : "multipart/form-data"
//         const headers = buildHeaders(token, contentType)
//         const result = await axiosInstance.put(url, data, { headers })
//         return { status: true, data: result.data }
//     } catch (error) {
//         const err = error as AxiosError<{ message?: string }>
//         if (err.response) {
//             console.log(err.response.data?.message);
//             return { status: false, message: `${err.response.status}: something wrong` }
//         }
//         console.log(err);
//         return { status: false, message: `Something went wrong` }
//     }
// }

// export const drop = async (url: string, token?: string) => {
//     try {
//         const headers = buildHeaders(token)
//         const result = await axiosInstance.delete(url, { headers })
//         return { status: true, data: result.data }
//     } catch (error) {
//         const err = error as AxiosError<{ message?: string }>
//         if (err.response) {
//             console.log(err.response.data?.message);
//             return { status: false, message: `${err.response.status}: something wrong` }
//         }
//         console.log(err);
//         return { status: false, message: `Something went wrong` }
//     }
// }

// export const postFile = async (url: string, data: string | FormData, token?: string) => {
//     try {
//         const contentType = (typeof data === 'string') ? "application/json" : "multipart/form-data"
//         const headers = buildHeaders(token, contentType)
//         const result = await axiosInstance.post(url, data, { headers })
//         return { status: true, data: result.data }
//     } catch (error) {
//         const err = error as AxiosError<{ message?: string }>
//         if (err.response) {
//             console.log(err.response.data?.message);
//             return { status: false, message: `${err.response.status}: something wrong` }
//         }
//         console.log(err);
//         return { status: false, message: `Something went wrong` }
//     }
// }

// export const putFile = async (url: string, data: string | FormData, token?: string) => {
//     try {
//         const contentType = (typeof data === 'string') ? "application/json" : "multipart/form-data"
//         const headers = buildHeaders(token, contentType)
//         const result = await axiosInstance.put(url, data, { headers })
//         return { status: true, data: result.data }
//     } catch (error) {
//         const err = error as AxiosError<{ message?: string }>
//         if (err.response) {
//             console.log(err.response.data?.message);
//             return { status: false, message: `${err.response.status}: something wrong` }
//         }
//         console.log(err);
//         return { status: false, message: `Something went wrong` }
//     }
// }