import api from '../plugins/axios'

export const getAllProducts = async () => {
  try {
    const response = await api.get(`/products`)
    return response.data
  } catch(error) {
    throw error
  }
}

export const detailProduct = async(productId: string) => {
  try {
    const response = await api.get(`products/${productId}`)
    return response.data
  } catch (error) {
    throw error
  }
}