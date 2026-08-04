import { HomePageContent } from '@/components/HomePageContent/HomePageContent'
import { MainLayout } from '@/components/MainLayout/MainLayout'

export default function IndexPage() {
  return (
    <MainLayout activeTab='home'>
      <HomePageContent />
    </MainLayout>
  )
}
