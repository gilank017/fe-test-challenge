import api from '../plugins/axios'

export const getAllProducts = async (params) => {
  try {
    const response = await api.get(`/products`, { params })
    return response.data
  } catch(error) {
    throw error
  }
}

export const detailProduct = async(productId) => {
  try {
    const response = await api.get(`products/${productId}`)
    return response.data
  } catch (error) {
    throw error
  }
}