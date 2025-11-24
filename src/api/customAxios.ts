import axios from 'axios'

const axiosClient = axios.create({
  // timeout: 10 * 1000,
  timeout: 500 * 1000,
  withCredentials: true,
})

axiosClient.interceptors.request.use((config) => {
  config.headers["Accept"] = "application/json"
  return config
})

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error)
  }
)

export default axiosClient
