import { Center, Loader } from '@mantine/core'
import { useViewportSize } from '@mantine/hooks'

export default function LoadingData() {
  const { width, height } = useViewportSize()
  return (
    <Center h={height / 1.2}>
      <Loader size={width > 768 ? 'lg' : 'sm'} type='dots' />
    </Center>
  )
}