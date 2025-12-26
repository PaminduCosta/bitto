'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Users, TrendingUp, Award, Heart } from 'lucide-react'

export default function AboutUs() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      }
    }
  }

  const features = [
    {
      icon: <Users className='w-12 h-12' />,
      title: 'Community Driven',
      description: 'We believe in building a community of satisfied customers who trust our brand.'
    },
    {
      icon: <TrendingUp className='w-12 h-12' />,
      title: 'Constantly Growing',
      description: 'Our product range expands daily to meet the diverse needs of our customers.'
    },
    {
      icon: <Award className='w-12 h-12' />,
      title: 'Quality Assured',
      description: 'Every product is carefully curated to ensure the highest quality standards.'
    },
    {
      icon: <Heart className='w-12 h-12' />,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We go above and beyond for you.'
    }
  ]

  return (
    <div className='min-h-screen bg-white'>
      {/* Hero Section */}
      <section className='relative w-full py-20 bg-gradient-to-r from-cyan-50 to-blue-50 overflow-hidden'>
        <div className='max-w-7xl mx-auto px-6 lg:px-8'>
          <motion.div
            initial='hidden'
            animate='visible'
            variants={fadeInUp}
            className='text-center max-w-3xl mx-auto'
          >
            <h1 className='text-5xl lg:text-6xl font-bold mb-6 text-gray-900'>
              About <em className='text-5xl lg:text-6xl font-bold not-italic text-[#0FFCBE]'>Our Story</em>
            </h1>
            <p className='text-xl text-gray-700 leading-relaxed'>
              We're more than just an e-commerce platform. We're a passion-driven team committed to bringing quality products and exceptional service to customers worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className='py-20 px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
            <motion.div
              initial='hidden'
              whileInView='visible'
              variants={fadeInUp}
              viewport={{ once: true }}
            >
              <h2 className='text-4xl font-bold mb-6 text-gray-900'>
                Our <em className='text-4xl font-bold not-italic text-[#106EBE]'>Mission</em>
              </h2>
              <p className='text-lg text-gray-700 mb-4 leading-relaxed'>
                Our mission is to revolutionize online shopping by offering an unparalleled variety of high-quality products at competitive prices. We believe everyone deserves access to the best products without compromising on quality or breaking the bank.
              </p>
              <p className='text-lg text-gray-700 leading-relaxed'>
                From the moment you land on our site to the moment your package arrives at your door, we're dedicated to making every step of your shopping journey seamless and enjoyable.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className='bg-gradient-to-br from-cyan-400 to-blue-400 rounded-2xl p-8 h-80 flex items-center justify-center'
            >
              <div className='text-center text-white'>
                <p className='text-6xl font-bold mb-2'>10K+</p>
                <p className='text-xl'>Happy Customers Worldwide</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className='py-20 px-6 lg:px-8 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className='bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl p-8 h-80 flex items-center justify-center order-2 lg:order-1'
            >
              <div className='text-center text-white'>
                <p className='text-6xl font-bold mb-2'>500+</p>
                <p className='text-xl'>Product Categories</p>
              </div>
            </motion.div>
            <motion.div
              initial='hidden'
              whileInView='visible'
              variants={fadeInUp}
              viewport={{ once: true }}
              className='order-1 lg:order-2'
            >
              <h2 className='text-4xl font-bold mb-6 text-gray-900'>
                Our <em className='text-4xl font-bold not-italic text-[#0FFCBE]'>Vision</em>
              </h2>
              <p className='text-lg text-gray-700 mb-4 leading-relaxed'>
                We envision a world where shopping online is not just convenient but also a source of joy and discovery. Our vision is to become the go-to destination for customers seeking variety, quality, and affordability all in one place.
              </p>
              <p className='text-lg text-gray-700 leading-relaxed'>
                By leveraging technology and customer insights, we're constantly innovating to provide an experience that exceeds expectations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='py-20 px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <motion.div
            initial='hidden'
            whileInView='visible'
            variants={staggerContainer}
            viewport={{ once: true }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl font-bold mb-4 text-gray-900'>
              Why <em className='text-4xl font-bold not-italic text-[#106EBE]'>Choose Us</em>
            </h2>
            <p className='text-xl text-gray-700 max-w-2xl mx-auto'>
              We're committed to excellence in every aspect of our business
            </p>
          </motion.div>

          <motion.div
            initial='hidden'
            whileInView='visible'
            variants={staggerContainer}
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className='bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 border-t-4 border-cyan-400'
              >
                <div className='text-cyan-400 mb-4'>{feature.icon}</div>
                <h3 className='text-xl font-bold text-gray-900 mb-3'>{feature.title}</h3>
                <p className='text-gray-700'>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className='py-20 px-6 lg:px-8 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          <motion.div
            initial='hidden'
            whileInView='visible'
            variants={fadeInUp}
            viewport={{ once: true }}
            className='text-center mb-16'
          >
            <h2 className='text-4xl font-bold mb-4 text-gray-900'>
              Meet Our <em className='text-4xl font-bold not-italic text-[#0FFCBE]'>Team</em>
            </h2>
            <p className='text-xl text-gray-700 max-w-2xl mx-auto'>
              Passionate individuals dedicated to delivering excellence every single day
            </p>
          </motion.div>

          <motion.div
            initial='hidden'
            whileInView='visible'
            variants={staggerContainer}
            viewport={{ once: true }}
            className='grid grid-cols-1 md:grid-cols-3 gap-8'
          >
            {[1, 2, 3].map((member) => (
              <motion.div
                key={member}
                variants={fadeInUp}
                className='bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300'
              >
                <div className='bg-gradient-to-r from-cyan-400 to-blue-400 h-48 flex items-center justify-center'>
                  <Users className='w-24 h-24 text-white opacity-50' />
                </div>
                <div className='p-6'>
                  <h3 className='text-xl font-bold text-gray-900 mb-2'>Team Member {member}</h3>
                  <p className='text-[#106EBE] font-semibold mb-3'>Key Role</p>
                  <p className='text-gray-700 text-sm'>
                    Bringing expertise and passion to everything we do for our customers.
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 px-6 lg:px-8 bg-gradient-to-r from-cyan-400 to-blue-400'>
        <div className='max-w-4xl mx-auto text-center'>
          <motion.div
            initial='hidden'
            whileInView='visible'
            variants={fadeInUp}
            viewport={{ once: true }}
          >
            <h2 className='text-4xl font-bold text-white mb-6'>
              Ready to Join Our Community?
            </h2>
            <p className='text-xl text-white/90 mb-8'>
              Explore our vast collection and discover why thousands of customers trust us for their shopping needs.
            </p>
            <button className='bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300'>
              Start Shopping
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}