import Link from 'next/link'
import IntegrationAnimation from './IntegrationAnimation'

const Integration = () => {
  return (
    <section className="bg-white pb-150  dark:bg-dark-300 max-md:pb-20 pt-20">
      <div className="container relative z-10">
        <div className="mx-auto max-w-[720px] text-center ">
          <h2 className="mb-8 text-dark md:text-5xl text-2xl">
            Make productivity easier with 50+ Integrations
          </h2>
          <p className="mb-10 text-dark text-sm md:text-2xl">
            Until recently, the prevailing view assumed lorem ipsum was born as
            a nonsense text. It&rsquo;s not Latin though it looks like nothing.
          </p>

          <Link href="/contact" className="btn-outline !text-sm">
            Start Your Journey
          </Link>
        </div>
        <IntegrationAnimation />
      </div>
    </section>
  )
}

export default Integration
