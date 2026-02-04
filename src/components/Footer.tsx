import { Car } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <div className="flex items-center space-x-2 mb-4">
            <Car className="h-6 w-6 text-blue-400" />
            <span className="text-lg font-semibold">Rajeswari Travels</span>
          </div>
          <p className="text-gray-400 text-center mb-2">
            Safe, Reliable and Affordable Travel & Driver Services
          </p>
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Rajeswari Travels & Call Driver Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
