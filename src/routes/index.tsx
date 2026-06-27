import { MainLayout } from '@/layouts/MainLayout'
import { HomePage } from '@/pages/Home'

export function AppRoutes() {
  return (
    <MainLayout>
      <HomePage />
    </MainLayout>
  )
}
