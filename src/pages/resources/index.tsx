import { MainLayout } from '@/components/MainLayout/MainLayout'
import { OrderPageContent } from '@/components/OrderPageContent/OrderPageContent'

export default function ResourcesPage() {
  return (
    <MainLayout activeTab='order'>
      <OrderPageContent />
    </MainLayout>
  )
}
