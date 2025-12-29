import { Coffee} from 'lucide-react';


export default function About() {
    return (
        <section id="about" className="py-32 bg-white scroll-mt-15">
            <div className='max-w-6xl mx-auto px-6'>
                <div className='grid md:grid-cols-2 gap-12 items-center'>
                    <div>
                        <h2 className='text-3xl font-bold mb-6 text-blue-600'>
                            About us 
                        </h2>
                        <p className='text-gray-600 text-lg leading-relaxed mb-8'>
                            Di Tempat Kita, kami percaya pada kesederhanaan dan kualitas. Setiap cangkir disiapkan dengan teliti oleh barista ahli kami menggunakan biji kopi premium.
                        </p>
                        <p className='text-gray-600 text-lg leading-relaxed mb-6'>
                            Pendekatan minimalis kami tidak hanya terbatas pada desain—ini adalah filosofi yang berfokus pada hal-hal yang benar-benar penting: kopi yang luar biasa dan hubungan yang bermakna.
                        </p>
                    </div>
                    <div className='relative'>
                        <div className='w-full h-96 bg-linear-to-r from-blue-100 to-blue-50 rounded-3xl'></div>
                        <div className='absolute inset-0 flex items-center justify-center'>
                            <Coffee className='w-32 h-32 text-blue-600 opacity-20' />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}