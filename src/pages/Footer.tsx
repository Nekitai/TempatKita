import {Phone,Instagram } from "lucide-react";
import { FaTiktok } from "react-icons/fa";

export default function Footer() {
    return(
        <footer className="bg-blue-600 py-12 text-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="text-2xl font-bold mb-4 md:mb-0">Tempat Kita</div>
                    <div className="flex space-x-6">
                        <a href="https://www.instagram.com/tempatkitacoffeeandeatery?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank"><Instagram className="w-8 h-8" /></a>
                        <a href="https://www.tiktok.com/@tempat.kita.coffee?is_from_webapp=1&sender_device=pc" target="_blank"><FaTiktok className="w-8 h-8"/></a>
                        <a href="https://wa.me/6285398982533?text=Halo%20Tempat%20Kita" target="_blank"><Phone className="w-8 h-8"/></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}