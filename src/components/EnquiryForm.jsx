import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { CATEGORIES } from '../data/categories';
import { INVITATIONS } from '../data/invitations';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../data/business';

export default function EnquiryForm() {
  const [lastSubmittedMessage, setLastSubmittedMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      phone: '',
      city: '',
      category: 'wedding',
      designRef: '',
      quantity: '200 - 500 cards',
      eventDate: '',
      language: 'Tamil & English',
      message: '',
    },
  });

  const onSubmit = (data) => {
    const catLabel =
      CATEGORIES.find((c) => c.id === data.category)?.name || data.category;

    const formatted = [
      `Vanakkam ${BUSINESS_CONFIG.brandName}!`,
      `Custom Invitation Enquiry:`,
      `• Name: ${data.fullName}`,
      `• Contact Number: ${data.phone}`,
      data.city ? `• Delivery City (Tamil Nadu): ${data.city}` : null,
      `• Category: ${catLabel}`,
      data.designRef ? `• Design Preference: ${data.designRef}` : null,
      `• Quantity: ${data.quantity}`,
      `• Printing Language: ${data.language}`,
      data.eventDate ? `• Event Date: ${data.eventDate}` : null,
      data.message ? `• Details: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setLastSubmittedMessage(formatted);
    toast.success('Enquiry prepared! You can send it directly via WhatsApp.', {
      description: 'Your custom invitation details have been validated and formatted.',
    });
    reset({
      fullName: '',
      phone: '',
      city: '',
      category: data.category,
      designRef: '',
      quantity: '200 - 500 cards',
      eventDate: '',
      language: 'Tamil & English',
      message: '',
    });
  };

  const onError = () => {
    toast.error('Please fill in the required fields highlighted in burgundy.');
  };

  return (
    <div className="rounded-2xl bg-[#FFFBF4] border border-[#E5CEB2] p-6 sm:p-8 shadow-[0_14px_38px_-16px_rgba(128,0,32,0.12)]">
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#89945B]">
          Personalised Stationery
        </p>
        <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#720E20]">
          Request a Custom Invitation Design
        </h2>
        <p className="mt-1.5 text-sm text-[#5E372D]">
          Share your celebration details and preferred card aesthetic. We craft bespoke proofs in Tamil and English.
        </p>
      </div>

      {lastSubmittedMessage && (
        <div className="mb-6 rounded-xl bg-[#FCE8DF]/75 border border-[#DFB9A6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#800020] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#720E20]">
                Enquiry Details Ready to Send
              </p>
              <p className="text-xs text-[#5E372D] mt-0.5">
                Launch WhatsApp with your formatted enquiry or copy it right away.
              </p>
            </div>
          </div>
          <a
            href={buildWhatsAppUrl(lastSubmittedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#800020] hover:bg-[#650019] text-[#FFF8EB] px-4 py-2 text-xs font-medium shrink-0 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Open in WhatsApp</span>
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit, onError)} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fullName" className="block text-xs font-medium text-[#5E372D] mb-1.5">
              Your Full Name <span className="text-[#800020]">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="e.g. Meenakshi &amp; Arun"
              {...register('fullName', {
                required: 'Please enter your name',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
              })}
              className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#4D2525] placeholder:text-[#9A7A6E] focus:outline-none ${
                errors.fullName
                  ? 'border-[#800020] ring-1 ring-[#800020]/30'
                  : 'border-[#E2CCB2] focus:border-[#800020]'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-[#800020]">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-medium text-[#5E372D] mb-1.5">
              WhatsApp / Mobile Number <span className="text-[#800020]">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="10-digit mobile number"
              {...register('phone', {
                required: 'Please provide a contact number',
                pattern: {
                  value: /^[0-9+\-\s()]{8,16}$/,
                  message: 'Enter a valid phone number',
                },
              })}
              className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#4D2525] placeholder:text-[#9A7A6E] focus:outline-none ${
                errors.phone
                  ? 'border-[#800020] ring-1 ring-[#800020]/30'
                  : 'border-[#E2CCB2] focus:border-[#800020]'
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-[#800020]">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="city" className="block text-xs font-medium text-[#5E372D] mb-1.5">
              City / District (Tamil Nadu) <span className="text-[#800020]">*</span>
            </label>
            <input
              id="city"
              type="text"
              placeholder="e.g. Madurai, Chennai, Coimbatore, Trichy"
              {...register('city', {
                required: 'Please enter your delivery city',
              })}
              className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#4D2525] placeholder:text-[#9A7A6E] focus:outline-none ${
                errors.city
                  ? 'border-[#800020] ring-1 ring-[#800020]/30'
                  : 'border-[#E2CCB2] focus:border-[#800020]'
              }`}
            />
            {errors.city && (
              <p className="mt-1 text-xs text-[#800020]">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="category" className="block text-xs font-medium text-[#5E372D] mb-1.5">
              Invitation Category
            </label>
            <select
              id="category"
              {...register('category')}
              className="w-full rounded-xl border border-[#E2CCB2] bg-white px-4 py-2.5 text-sm text-[#4D2525] focus:outline-none focus:border-[#800020]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="quantity" className="block text-xs font-medium text-[#5E372D] mb-1.5">
              Card Quantity
            </label>
            <select
              id="quantity"
              {...register('quantity')}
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
            <label htmlFor="language" className="block text-xs font-medium text-[#5E372D] mb-1.5">
              Card Language
            </label>
            <select
              id="language"
              {...register('language')}
              className="w-full rounded-xl border border-[#E2CCB2] bg-white px-3.5 py-2.5 text-sm text-[#4D2525] focus:outline-none focus:border-[#800020]"
            >
              <option>Tamil &amp; English</option>
              <option>Tamil Only</option>
              <option>English Only</option>
              <option>Custom Bilingual</option>
            </select>
          </div>

          <div>
            <label htmlFor="eventDate" className="block text-xs font-medium text-[#5E372D] mb-1.5">
              Event Date
            </label>
            <input
              id="eventDate"
              type="date"
              {...register('eventDate')}
              className="w-full rounded-xl border border-[#E2CCB2] bg-white px-3.5 py-2.5 text-sm text-[#4D2525] focus:outline-none focus:border-[#800020]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="designRef" className="block text-xs font-medium text-[#5E372D] mb-1.5">
            Preferred Style from Collection (Optional)
          </label>
          <select
            id="designRef"
            {...register('designRef')}
            className="w-full rounded-xl border border-[#E2CCB2] bg-white px-4 py-2.5 text-sm text-[#4D2525] focus:outline-none focus:border-[#800020]"
          >
            <option value="">Any / Let&apos;s discuss a custom design</option>
            {INVITATIONS.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title} ({item.subtitle})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-medium text-[#5E372D] mb-1.5">
            Customisation Notes <span className="text-[#800020]">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Share your colour theme, temple motif preference, gold foil accents, or insert card count..."
            {...register('message', {
              required: 'Please share a few details about the design you are looking for',
              minLength: {
                value: 10,
                message: 'Please provide at least a short sentence (10+ characters)',
              },
            })}
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#4D2525] placeholder:text-[#9A7A6E] focus:outline-none ${
              errors.message
                ? 'border-[#800020] ring-1 ring-[#800020]/30'
                : 'border-[#E2CCB2] focus:border-[#800020]'
            }`}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-[#800020]">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#800020] hover:bg-[#650019] disabled:opacity-60 text-[#FFF8EB] px-8 py-3.5 text-sm font-medium shadow-[0_10px_24px_-10px_rgba(128,0,32,0.55)] transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>Prepare Custom Enquiry</span>
        </button>
      </form>
    </div>
  );
}
