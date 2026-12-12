import React, { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, CheckCircle2, MessageSquare } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function ReserveDatesSection() {
  const [formData, setFormData] = useState({
    names: '',
    phone: '',
    eventDate: '',
    venue: '',
    service: 'Wedding Photography & Cinema Film',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello ${STUDIO_INFO.name}! I am inquiring about availability for ${
      formData.names || 'our wedding'
    } on ${formData.eventDate || 'upcoming dates'} (${formData.service}).`
  );

  return (
    <section className="py-14 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="w-full mx-auto bg-white border border-[#E7DDD3] rounded-none overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left Dark Espresso Studio Panel */}
        <div className="lg:col-span-5 p-6 sm:p-12 bg-[#3D342E] text-white flex flex-col justify-between space-y-6 sm:space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="w-10 sm:w-12 h-[1px] bg-[#E5C789]/60" />
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#E5C789] font-semibold">
                Reserve Your Dates
              </p>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-light leading-tight">
              Let&apos;s Capture Your{' '}
              <span className="italic text-[#E5C789] font-normal">Forever Story</span>
            </h2>

            <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-white/75 font-light leading-relaxed">
              We take on a curated number of weddings each season to deliver bespoke fine-art
              craftsmanship. Reach out directly to check date availability and customized
              coverage.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#E5C789] mt-1 shrink-0" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E5C789]">
                  Studio Address
                </p>
                <p className="text-white/85 font-light mt-0.5 text-xs sm:text-sm">
                  {STUDIO_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#E5C789] mt-1 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E5C789]">
                  Email Studio
                </p>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="text-white/85 hover:text-[#E5C789] font-light mt-0.5 block text-xs sm:text-sm break-all"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#E5C789] mt-1 shrink-0" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E5C789]">
                  Direct Line
                </p>
                <div className="mt-0.5 flex flex-col gap-1">
                  {STUDIO_INFO.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="text-white/85 hover:text-[#E5C789] font-light block text-xs sm:text-sm"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Direct Instagram DM / Follow Links */}
          <div className="pt-5 sm:pt-6 border-t border-white/15 space-y-2.5 sm:space-y-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5C789]">
              DM Us on Instagram
            </p>
            <div className="flex flex-col gap-2">
              {STUDIO_INFO.instagramAccounts.map((acc) => (
                <a
                  key={acc.id}
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-3.5 sm:px-4 py-3 bg-black/25 border border-white/15 hover:border-[#E5C789] text-xs text-white/90 hover:text-[#F3D393] transition-colors gap-2"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Instagram className="w-3.5 h-3.5 text-[#E5C789] shrink-0" />
                    <span className="truncate">{acc.handle}</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#E5C789] shrink-0">
                    {acc.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Booking Consultation Form */}
        <div className="lg:col-span-7 p-6 sm:p-12 bg-white">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#C9A46A] font-semibold">
            Bespoke Booking &amp; Consultation
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#2C2420] mt-1">
            Ready to Create Something Extraordinary?
          </h3>

          {submitted ? (
            <div className="mt-6 sm:mt-8 p-6 sm:p-8 bg-[#FAF7F2] border border-[#C9A46A]/50 space-y-4">
              <div className="flex items-center gap-3 text-[#2C2420]">
                <CheckCircle2 className="w-6 h-6 text-[#C9A46A] shrink-0" />
                <h4 className="font-serif text-2xl font-light">
                  Thank You, {formData.names || 'Lovely Couple'}!
                </h4>
              </div>
              <p className="text-sm text-[#7A6F68] font-light leading-relaxed">
                Your wedding inquiry for{' '}
                <strong className="text-[#3D342E]">
                  {formData.eventDate || 'your upcoming dates'}
                </strong>{' '}
                has been recorded. You can also connect immediately with Saurabh Kashyap on
                Instagram or WhatsApp below.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3.5 bg-[#3D342E] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#C9A46A] hover:text-[#161311] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="w-full sm:w-auto px-5 py-3.5 border border-[#E7DDD3] text-xs uppercase tracking-[0.16em] text-[#3D342E] hover:border-[#C9A46A] cursor-pointer"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#7A6F68] mb-1.5">
                    Couple / Your Names *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.names}
                    onChange={(e) => setFormData({ ...formData, names: e.target.value })}
                    placeholder="e.g., Aarav & Ananya"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E7DDD3] text-base sm:text-sm text-[#2C2420] focus:outline-none focus:border-[#C9A46A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#7A6F68] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E7DDD3] text-base sm:text-sm text-[#2C2420] focus:outline-none focus:border-[#C9A46A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#7A6F68] mb-1.5">
                    Event Date(s)
                  </label>
                  <input
                    type="text"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    placeholder="e.g., Nov 24–26, 2027"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E7DDD3] text-base sm:text-sm text-[#2C2420] focus:outline-none focus:border-[#C9A46A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#7A6F68] mb-1.5">
                    City / Venue
                  </label>
                  <input
                    type="text"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    placeholder="Muzaffarpur, Patna, Jaipur..."
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E7DDD3] text-base sm:text-sm text-[#2C2420] focus:outline-none focus:border-[#C9A46A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#7A6F68] mb-1.5">
                  Coverage Interest
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E7DDD3] text-base sm:text-sm text-[#2C2420] focus:outline-none focus:border-[#C9A46A]"
                >
                  <option>Wedding Photography &amp; Cinema Film</option>
                  <option>Fine-Art Candid &amp; Traditional Wedding</option>
                  <option>Pre-Wedding &amp; Engagement Session</option>
                  <option>Haldi, Mehndi &amp; Sangeet Coverage</option>
                  <option>Destination Wedding Complete Package</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#7A6F68] mb-1.5">
                  Tell Us About Your Celebration
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Share your rituals, vision, or questions..."
                  className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E7DDD3] text-base sm:text-sm text-[#2C2420] focus:outline-none focus:border-[#C9A46A]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 bg-[#3D342E] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C9A46A] hover:text-[#161311] transition-colors cursor-pointer"
                >
                  Check Date Availability
                </button>
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] justify-center inline-flex items-center gap-2 px-6 py-3.5 border border-[#C9A46A]/60 text-[#3D342E] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#FAF7F2] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Direct WhatsApp Consultation</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
