import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Copy, ExternalLink, MessageCircle, Sparkles, X } from 'lucide-react';
import { toast } from 'sonner';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/categories';
import { LotusCrest } from './DecorativeOrnaments';

export default function WhatsAppModal({ isOpen, onClose, initialDesign = null }) {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState(
    initialDesign?.category || 'wedding'
  );
  const [quantity, setQuantity] = useState('200 - 500 cards');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialDesign?.category) {
      setOccasion(initialDesign.category);
    }
  }, [initialDesign]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const categoryName =
    CATEGORIES.find((c) => c.id === occasion)?.name || 'Custom Invitation';

  const composedMessage = [
    `Vanakkam ${BUSINESS_CONFIG.brandName}!`,
    `I would like to enquire about personalised invitation cards:`,
    initialDesign ? `• Selected Design: ${initialDesign.title}` : null,
    `• Category: ${categoryName}`,
    name.trim() ? `• Name: ${name.trim()}` : null,
    `• Estimated Quantity: ${quantity}`,
    eventDate ? `• Event Date: ${eventDate}` : null,
    notes.trim() ? `• Customisation Notes: ${notes.trim()}` : null,
    `• Delivery Region: Tamil Nadu`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      toast.success('Enquiry message copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy automatically. Please select and copy the text.');
    }
  };

  const handleOpenWhatsApp = () => {
    const url = buildWhatsAppUrl(composedMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.success('Opening WhatsApp with your invitation details');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2E0810]/55 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
        >
          <motion.div
            className="relative w-full max-w-lg rounded-2xl bg-[#FFF9F1] border border-[#E5CEB2] shadow-2xl overflow-hidden"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header band */}
            <div className="bg-gradient-to-r from-[#78041B] to-[#8A0823] px-6 py-5 text-[#FFF8EB] flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[#DFC178] text-xs uppercase tracking-[0.2em]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Direct Design Enquiry</span>
                </div>
                <h2
                  id="whatsapp-modal-title"
                  className="font-serif text-xl sm:text-2xl font-semibold mt-1"
                >
                  Customise &amp; Order via WhatsApp
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 text-[#FFF8EB]/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close enquiry modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              {initialDesign && (
                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#FCE8DF]/65 border border-[#E8D5BD]">
                  {initialDesign.image ? (
                    <img
                      src={initialDesign.image}
                      alt={initialDesign.title}
                      className="w-16 h-12 object-cover rounded-lg border border-[#E5CEB2]"
                    />
                  ) : (
                    <div className="w-16 h-12 rounded-lg bg-[#FFF4E8] border border-[#E5CEB2] flex items-center justify-center">
                      <LotusCrest className="w-8 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#89945B] font-medium">
                      Selected Invitation
                    </p>
                    <p className="font-serif text-sm font-semibold text-[#720E20] truncate">
                      {initialDesign.title}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#6E473B] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik &amp; Divya"
                    className="w-full rounded-xl border border-[#E2CCB2] bg-white px-3.5 py-2.5 text-sm text-[#4D2525] placeholder:text-[#9A7A6E] focus:outline-none focus:border-[#800020]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E473B] mb-1">
                    Invitation Category
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full rounded-xl border border-[#E2CCB2] bg-white px-3.5 py-2.5 text-sm text-[#4D2525] focus:outline-none focus:border-[#800020]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#6E473B] mb-1">
                    Estimated Quantity
                  </label>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-xl border border-[#E2CCB2] bg-white px-3.5 py-2.5 text-sm text-[#4D2525] focus:outline-none focus:border-[#800020]"
                  >
                    <option>50 - 100 cards</option>
                    <option>100 - 200 cards</option>
                    <option>200 - 500 cards</option>
                    <option>500 - 1000 cards</option>
                    <option>1000+ cards</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E473B] mb-1">
                    Event Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full rounded-xl border border-[#E2CCB2] bg-white px-3.5 py-2.5 text-sm text-[#4D2525] focus:outline-none focus:border-[#800020]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6E473B] mb-1">
                  Customisation Preferences (Language, Foil, Colours)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Tamil & English wording, gold foil border, ivory paper..."
                  className="w-full rounded-xl border border-[#E2CCB2] bg-white px-3.5 py-2 text-sm text-[#4D2525] placeholder:text-[#9A7A6E] focus:outline-none focus:border-[#800020]"
                />
              </div>

              {/* Message Preview */}
              <div className="rounded-xl bg-[#FDF3E9] border border-[#E8D5BD] p-3.5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#6E473B]">
                    Message Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#800020] hover:text-[#650019]"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy text'}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs text-[#4D2525] leading-relaxed">
                  {composedMessage}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleOpenWhatsApp}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#800020] hover:bg-[#650019] text-[#FFF8EB] px-5 py-3 text-sm font-medium shadow-md transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#800020]/35 text-[#720E20] hover:bg-[#FCE8DF] px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Enquiry</span>
                </button>
              </div>

              {!BUSINESS_CONFIG.whatsappNumber && (
                <p className="text-[11px] text-center text-[#6E473B]">
                  {BUSINESS_CONFIG.shippingRegion}. Bind your official WhatsApp number in{' '}
                  <code className="text-[#800020]">src/data/business.js</code> to pre-select recipient.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
