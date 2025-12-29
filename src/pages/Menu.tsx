import { Coffee,CupSoda,Soup,Cake,} from "lucide-react";
export default function Menu() {
  const menuItems = [
    { name: "Kopi Gula Aren", price: "25k", description: "Perpaduan kopi espresso, susu segar creamy, dan gula aren asli yang legit.",icons: <Coffee className="w-8 h-8 font-bold group-hover:text-blue-600 transition-colors duration-300" /> },
    { name: "Blue Citrus",price: "22k",description: "Minuman soda biru segar dengan sentuhan lemon yang bikin harimu lebih cerah.", icons: <CupSoda className="w-8 h-8 font-bold group-hover:text-blue-600 transition-colors duration-300" /> },
    { name: "Rice Bowl Katsu", price: "18k", description: "Nasi pulen hangat disajikan dengan ayam katsu renyah dan saus spesial.",icons: <Soup className="w-8 h-8 font-bold group-hover:text-blue-600 transition-colors duration-300" /> },
    { name: "Pisang Nugget", price: "20k", description: "Pisang goreng kekinian yang crunchy dengan topping coklat dan keju melimpah.",icons: <Cake className="w-8 h-8 font-bold group-hover:text-blue-600 transition-colors duration-300" /> },
  ];

  return (
    <section id="menu" className="py-32 bg-white scroll-mt-15">
      <div className="max-w-6xl mx-auto px-6 ">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-blue-600">Our Menu</h2>
          <p className="text-gray-600 text-lg">Experience the art of coffee brewing in our minimalist sanctuary</p>
        </div>
        <div className="grid md:grid-cols-2 gap-7">
          {menuItems.map((item, index) => (
            <div key={index} className="bg-linear-to-br from-blue-100 to-blue-50 p-8 hover:shadow-xl transition-all duration-300 rounded-2xl group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                {item.icons}
                <h3 className="text-2xl font-bold group-hover:text-blue-600 transition-colors duration-300">{item.name}</h3>
                <span className="text-blue-600 text-2xl font-bold hover:text-blue-700 transition-colors duration-300">{item.price}</span>
              </div>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between items-end w-full mx-auto mt-10">
          <a href="https://drive.google.com/file/d/1JRpqEh-DteT7XTKKoJFzfFszKTzVa9Fl/view?usp=sharing" className="border border-gray-300 px-6 py-6 rounded-full bg-blue-600 text-white hover:bg-blue-200 hover:text-gray-900 transition-colors duration-300" target="_blank">
            See More
          </a>
        </div>
      </div>
    </section>
  );
}
