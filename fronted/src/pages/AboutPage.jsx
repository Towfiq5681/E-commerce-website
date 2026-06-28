import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div>
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">About Oricon Handmade Handicrafts</h1>
          <p className="text-xl text-blue-100">Preserving Traditional Indian Artistry Since Decades</p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Story</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Oricon Handmade Handicrafts is a celebration of India's rich cultural heritage and traditional craftsmanship. 
              We work directly with skilled artisans across India to bring you authentic, handcrafted products that tell a story.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Each piece in our collection is meticulously handcrafted using time-honored techniques passed down through generations. 
              From vibrant textiles to intricate jewelry and beautiful pottery, every item reflects the passion and dedication of our artisans.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We believe in sustainable practices, fair trade, and empowering local communities. When you purchase from Oricon, 
              you're not just buying a product – you're supporting traditional craftsmanship and helping preserve cultural heritage.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/Images/bag1.jpg.jpg" alt="Handmade Jute Bag" className="w-full h-48 object-cover rounded-lg shadow-md" />
            <img src="/Images/bag2.jpg.jpg" alt="Ethnic Bohemian Bag" className="w-full h-48 object-cover rounded-lg shadow-md" />
            <img src="/Images/cloth1.jpg" alt="Handmade Cardigan" className="w-full h-48 object-cover rounded-lg shadow-md" />
            <img src="/Images/bag3.jpg.jpg" alt="Banjara Handmade Bag" className="w-full h-48 object-cover rounded-lg shadow-md" />
          </div>
        </div>
      </section>

      {/* Our Products Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">Our Product Range</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <img src="/Images/bag1.jpg.jpg" alt="Handmade Bags" className="w-full h-48 object-cover rounded-lg" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Handcrafted Bags</h3>
              <p className="text-gray-600">
                Beautifully designed jute bags, ethnic Bohemian bags, and traditional Banjara bags. 
                Each piece is handwoven with care and features unique traditional patterns.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <img src="/Images/cloth1.jpg" alt="Handmade Textiles" className="w-full h-48 object-cover rounded-lg" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Traditional Textiles</h3>
              <p className="text-gray-600">
                Fancy handmade cardigans, traditional wear, and ethnic clothing crafted using 
                authentic Indian weaving techniques and natural fabrics.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <img src="/Images/images1.jpg" alt="Jewelry & More" className="w-full h-48 object-cover rounded-lg" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Jewelry & Pottery</h3>
              <p className="text-gray-600">
                Exquisite handcrafted jewelry, decorative pottery, and home décor items that 
                bring traditional Indian artistry into your modern lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            To preserve and promote traditional Indian handicrafts while empowering artisan communities 
            through fair trade practices and sustainable business models.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Authentic Craftsmanship</h3>
            <p className="text-gray-600">
              Every product is 100% handmade by skilled artisans using traditional techniques
            </p>
          </div>
          
          <div className="text-center">
            <div className="text-5xl mb-4">🌱</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Sustainable Practices</h3>
            <p className="text-gray-600">
              We use eco-friendly materials and promote sustainable production methods
            </p>
          </div>
          
          <div className="text-center">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Fair Trade</h3>
            <p className="text-gray-600">
              We ensure fair wages and good working conditions for all our artisan partners
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">Our Handcrafted Collection</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="/Images/bag1.jpg.jpg" alt="Jute Bag" className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform" />
            <img src="/Images/bag2.jpg.jpg" alt="Bohemian Bag" className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform" />
            <img src="/Images/bag3.jpg.jpg" alt="Banjara Bag" className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform" />
            <img src="/Images/cloth1.jpg" alt="Handmade Cardigan" className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform" />
            <img src="/Images/images1.jpg" alt="Handicraft 1" className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform" />
            <img src="/Images/images2.jpg" alt="Handicraft 2" className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform" />
            <img src="/Images/images3.jpg" alt="Handicraft 3" className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform" />
            <img src="/Images/images4.jpg" alt="Handicraft 4" className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform" />
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 px-6 bg-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Experience Authentic Indian Handicrafts</h2>
          <p className="text-xl mb-8 text-blue-100">
            Discover our unique collection of handcrafted products and support traditional artisans
          </p>
          <a href="/shop" className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg shadow-lg hover:bg-blue-50 transition-colors">
            Shop Now
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
