import GreatestBrands from './components/GreatestBrands'
import NavbarClient from './components/NavbarClient'
import HeroClient from './components/HeroClient'
import FooterClient from './components/FooterClient'
import NewsLetterClient from './components/NewsLetterClient'
import MobileFooter from './components/MobileFooter'
import MobileNewsletterClient from './components/MobileNewsletterClient'

export default function Home() {
  return (
    <>
      <section id='navBar'>
        <NavbarClient />
      </section>
      <section id='hero'>
        <HeroClient />
      </section>
      <section id='greatest-brands'>
        <GreatestBrands />
      </section>
      <section id='newsLetter' className='pb-10'>
        <div className="block sm:hidden"><MobileNewsletterClient /></div>
        <div className="hidden sm:block"> <NewsLetterClient /></div>

      </section>
      <section id='footer'>
        <div className="hidden sm:block"> <FooterClient /></div>
        <div className="block sm:hidden"><MobileFooter /></div>
      </section>
    </>
  )
}
