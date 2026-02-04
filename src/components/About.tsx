import { Shield, Clock, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Us</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image Section */}
          <div className="grid grid-cols-2 gap-4">
            
            <img
              src="https://images.pexels.com/photos/1586298/pexels-photo-1586298.jpeg"
              alt="Munnar tea plantations"
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />

            <img
              src="https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg"
              alt="Kerala backwaters boat"
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />

            <img
              src="https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg"
              alt="Ooty mountains"
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />

            <img
              src="https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg"
              alt="South India beach sunset"
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />

          </div>

          {/* Text Section */}
          <div>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Rajeswari Travels & Call Driver Services is your trusted partner for professional
              driving and travel solutions. We provide experienced and verified drivers for
              safe and comfortable journeys across South India.
            </p>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              From scenic hill stations to peaceful backwaters and vibrant beaches,
              we help you explore the beauty of South India with reliable service,
              punctual drivers, and customer-first care.
            </p>

            <div className="space-y-4">

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Safety First</h3>
                  <p className="text-gray-600">
                    All our drivers are verified and highly experienced
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Punctual Service</h3>
                  <p className="text-gray-600">
                    On-time pickups and reliable schedules
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Customer-Friendly</h3>
                  <p className="text-gray-600">
                    Polite and professional driver service
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
