import { Coffee, MapPin, Clock } from "lucide-react";

export default function Features() {
  const features = [
    { icon: <Coffee className="w-8 h-8" />, title: "Premium Beans", desc: "Ethically sourced from around the world" },
    { icon: <MapPin className="w-8 h-8" />, title: "Location", desc: "Jl. Perintis KM 13, no.16. Samping MCD Daya" },
    { icon: <Clock className="w-8 h-8" />, title: "Open Daily", desc: "9 AM - 12 AM" },
  ];

  return (
    <section className="py-32 bg-linear-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-lg mb-6 text-blue-600 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
