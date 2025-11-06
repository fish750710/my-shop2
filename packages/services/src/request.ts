import axios, { AxiosError, AxiosResponse } from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || ''

const service = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
})

service.interceptors.request.use(
  (config) => {
    return config
  },
  (error: AxiosError) => {
    Promise.reject(error)
  }
)

service.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log(response, 'response')
    // if (response.status !== 200) {
    //   return Promise.reject(new Error(response.data.msg || 'Error'))
    // }
    return response.data
  },
  (error: AxiosError) => {
    const { response } = error
    return Promise.reject(new Error(JSON.stringify(response?.data)))
  }
)

export default service
