import { UserCheck, MapPin, Map, Plane } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: UserCheck,
      title: 'Call Driver Services',
      description: 'Professional drivers available on call for your vehicle. Drive safely while we take care of the driving.',
    },
    {
      icon: MapPin,
      title: 'Local Trips',
      description: 'Convenient and reliable driver services for all your local transportation needs within the city.',
    },
    {
      icon: Map,
      title: 'Outstation Trips',
      description: 'Comfortable long-distance travel with experienced drivers for your outstation journeys.',
    },
    {
      icon: Plane,
      title: 'Airport Pickup & Drop',
      description: 'Hassle-free airport transfers with timely pickup and drop services, available 24/7.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of driver and travel services tailored to meet your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <service.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
