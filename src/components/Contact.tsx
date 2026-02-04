import { Phone, MessageCircle } from 'lucide-react';

export default function Contact() {
  const phoneNumber = '9600661796';
  const displayPhone = '96006 61796';

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get in touch for safe and memorable South India trips
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image Section */}
          <div className="grid grid-cols-2 gap-4">
            
            <img
              src="https://images.pexels.com/photos/5205097/pexels-photo-5205097.jpeg"
              alt="Munnar tea gardens"
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />

            <img
              src="https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg"
              alt="Kerala backwaters"
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />

            <img
              src="https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg"
              alt="Ooty hills"
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />

            <img
              src="https://images.pexels.com/photos/3581364/pexels-photo-3581364.jpeg"
              alt="South India beach"
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />

          </div>

          {/* Contact Section */}
          <div className="space-y-6">

            <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-4 rounded-full">
                  <Phone className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <a
                    href={`tel:+91${phoneNumber}`}
                    className="text-blue-600 text-lg"
                  >
                    +91 {displayPhone}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 p-4 rounded-full">
                  <MessageCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold">WhatsApp</h3>
                  <a
                    href={`https://wa.me/91${phoneNumber}`}
                    target="_blank"
                    className="text-green-600 text-lg"
                  >
                    +91 {displayPhone}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-blue-600 text-white p-8 rounded-xl text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Travel?</h3>
              <p className="mb-6">Book your South India trip today!</p>

              <div className="flex gap-4 justify-center">
                <a
                  href={`tel:+91${phoneNumber}`}
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold"
                >
                  Call Now
                </a>

                <a
                  href={`https://wa.me/91${phoneNumber}`}
                  className="bg-green-500 px-6 py-3 rounded-lg font-semibold"
                >
                  WhatsApp
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
