import { Clock, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-linear-to-b from-white to-blue-600 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-8">Visit Us Today</h2>
        <p className="text-xl text-gray-600 mb-12">Experience the perfect blend of ambiance and flavor</p>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-4" />
            <p className="font-medium">123 Coffee Street</p>
            <p className="text-gray-600 text-sm">Downtown Area</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <Clock className="w-8 h-8 text-blue-600 mx-auto mb-4" />
            <p className="font-medium">7 AM - 10 PM</p>
            <p className="text-gray-600 text-sm">Every Day</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <Phone className="w-8 h-8 text-blue-600 mx-auto mb-4" />
            <p className="font-medium">+62 812 3456 7890</p>
            <p className="text-gray-600 text-sm">Call for reservations</p>
          </div>
        </div>
      </div>
    </section>
  );
}
