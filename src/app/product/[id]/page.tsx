'use client'

import { useState, useEffect } from 'react'
import { Container, Grid, Stack, Title, Text, Badge, Group, Divider, Button, Box } from '@mantine/core'
import { IconChevronLeft } from '@tabler/icons-react'
import Link from 'next/link'
import ProductImages from '@/components/ProductImages'
import LoadingData from '@/components/LoadingData'
import { detailProduct } from '@/services/product'
import { useParams } from 'next/navigation'

export interface Review {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export interface Dimensions {
  width: number
  height: number
  depth: number
}

export interface Meta {
  createdAt: string
  updatedAt: string
  barcode: string
  qrCode: string
}

export interface ProductDetail {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand?: string
  sku: string
  weight: number
  dimensions: Dimensions
  warrantyInformation: string
  shippingInformation: string
  availabilityStatus: string
  reviews: Review[]
  returnPolicy: string
  minimumOrderQuantity: number
  meta: Meta
  images: string[]
  thumbnail: string
}

export default function DetailProductPage() {
  const param = useParams()
  const productId = `${param.id}`
  const [loadingDetail, setLoadingDetail] = useState<boolean>(true)
  const [product, setProduct] = useState<ProductDetail | null>(null)

  const handleGetDetailProduct = async(id: string) => {
    setLoadingDetail(true)
    try {
      const response = await detailProduct(id)
      if (response) {
        console.log(response)
        setProduct(response)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoadingDetail(false)
    }
  }

  useEffect(() => {
    handleGetDetailProduct(productId)
  }, [productId])

  const loadData = () => {
    if (product !== null) {
      return (
        <Container size="lg" py="xl">
          <Button 
            component={Link} 
            href="/"
            variant="subtle"
            leftSection={<IconChevronLeft size={16} />}
            mb="xl"
          >
            Back to List
          </Button>

          <Grid gutter="xl">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <ProductImages images={product.images} title={product.title} />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 5 }}>
              <Stack gap="md">
                <Group justify="space-between" align="flex-start">
                  <div>
                    <Text c="dimmed" size="xs" tt="uppercase" fw={700}>
                      {product.category}
                    </Text>
                    <Title order={1}>{product.title}</Title>
                  </div>
                  <Badge size="lg" color={product.stock > 0 ? "green" : "red"} variant="light">
                    {product.stock > 0 ? 'Available' : 'Out Of Stock'}
                  </Badge>
                </Group>

                <Group gap="xs">
                  <Text size="xl" fw={700} c="blue">
                    ${product.price}
                  </Text>
                  {product.discountPercentage && (
                    <Badge color="red" variant="filled">
                      -{product.discountPercentage}%
                    </Badge>
                  )}
                </Group>

                <Divider />

                <Text size="sm" c="dimmed" lh={1.6}>
                  {product.description}
                </Text>
                <Text size="xs" c="dimmed">
                  Brand: {product.brand} | Rating: ⭐ {product.rating}
                </Text>
              </Stack>
            </Grid.Col>
          </Grid>
        </Container>
      )
    }
  }

  return (
    <Box>
      {loadingDetail ? <LoadingData/> : loadData()}
    </Box>
  )
}
