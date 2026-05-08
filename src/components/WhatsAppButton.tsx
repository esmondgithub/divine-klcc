import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/60139699853?text=Hi%2C%20I%27m%20interested%20to%20know%20more%20about%20Divine%20KLCC.%20Can%20you%20share%20me%20the%20brochure%20and%20price%20list%3F"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-gold-gradient p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 text-background" />
    </a>
  );
};

export default WhatsAppButton;
