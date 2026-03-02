"use client";
import { Carousel } from '@mantine/carousel';
import { Image, Paper } from '@mantine/core';
import '@mantine/carousel/styles.css'; // Pastikan CSS terimpor

interface ProductImagesProps {
  images: string[];
  title: string;
}

export default function ProductImages({ images, title }: ProductImagesProps) {
  return (
    <Paper withBorder radius="md" p="xs">
      <Carousel 
        withIndicators 
        loop 
        classNames={{
          root: 'product-carousel'
        }}
        styles={{
          indicator: { width: 12, transition: 'width 250ms ease' }
        }}
      >
        {images.map((url, index) => (
          <Carousel.Slide key={index}>
            <Image 
              src={url} 
              alt={`${title} - image ${index + 1}`} 
              height={500} 
              fit="contain" 
              fallbackSrc="https://placehold.co"
            />
          </Carousel.Slide>
        ))}
      </Carousel>
    </Paper>
  );
}
