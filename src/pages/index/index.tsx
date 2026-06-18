import { HomeHeroSection } from '@/components/HomeHeroSection/HomeHeroSection'
import { MainLayout } from '@/components/MainLayout/MainLayout'

export default function IndexPage() {
  return (
    <MainLayout activeTab='home'>
      <HomeHeroSection />
    </MainLayout>
  )
}
