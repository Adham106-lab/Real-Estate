import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { brand, ui } from '../../data/content';

export default function WhatsAppButton({ message }: { message?: string }) {
  const { t } = useLanguage();
  const href = `https://wa.me/${brand.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={t(ui.whatsapp)}
      className="fixed bottom-5 end-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105">
      <MessageCircle size={26} />
    </a>
  );
}
