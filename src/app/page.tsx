"use client"

import { useState, useEffect } from 'react'
import { Container, Grid, Card, Image, Text, Group, Select, Title, Badge } from '@mantine/core'
import Link from 'next/link'
import { getAllProducts } from '@/services/product'
import LoadingData from '@/components/LoadingData'

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [sortOrder, setSortOrder] = useState<string | null>('asc')

  const handlingGetAllProduct = async () => {
    setLoading(true)
    try {
      const response = await getAllProducts()
      if (response) {
        setProducts(response.products)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handlingGetAllProduct()
  }, [])

  const filteredProducts = products.sort((a, b) => sortOrder === 'asc' ? a.price - b.price : b.price - a.price);

  const loadData = (data: Product[]) => {
    return (
      <Grid>
        {data.map(product => (
          <Grid.Col key={product.id} span={{ base: 12, sm: 6, md: 4 }}>
            <Card shadow="sm" padding="lg" radius="md" withBorder component={Link} href={`/product/${product.id}`}>
              <Card.Section>
                <Image src={product.thumbnail} height={160} alt={product.title} />
              </Card.Section>
              <Group justify="space-between" mt="md" mb="xs">
                <Text fw={500}>{product.title}</Text>
                <Badge color="pink" variant="light">${product.price}</Badge>
              </Group>
              <Text size="sm" c="dimmed" lineClamp={2}>{product.description}</Text>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    )
  }

  return (
    <Container size="lg" py="xl">
      <Title order={1} mb="xl">Product Catalog</Title>

      <Group mb="xl">
        <Select
          placeholder="Sort by Price"
          data={[{ value: 'asc', label: 'Low to High' }, { value: 'desc', label: 'High to Low' }]}
          onChange={setSortOrder}
        />
      </Group>

      {loading ? <LoadingData /> : loadData(filteredProducts)}

    </Container>
  );
}
