import AboutDetails from '@/components/about/AboutDetails'
import ImagesContainer from '@/components/about/ImagesContainer'
import OurFinancial from '@/components/about/OurFinancial'
import OurValues from '@/components/about/OurValues'
import Testimonials from '@/components/home-1/Testimonials'

export const metadata = {
  title: 'About',
}
const About = () => {
  return (
    <main className="bg-gradient-to-b from-gray/20 to-white dark:from-dark/40 dark:to-black">
      {/* <PageHero title="A Title Maybe ?" /> */}
      <AboutDetails />
      <ImagesContainer />
      <OurValues />
      <OurFinancial />
      <Testimonials />
    </main>
  )
}

export default About
