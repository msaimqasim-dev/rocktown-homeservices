import React, { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ImagePlus,
  Mail,
  MapPin,
  Phone,
  Trash2,
  X,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICE_CATEGORIES } from '../data/services';
import { usePreview } from './PreviewContext';

interface UploadedPreview {
  id: string;
  name: string;
  sizeKb: number;
  url: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  zip: string;
  services: string[];
  description: string;
  preferredDate: string;
  preferredTime: string;
  referralSource: string;
  smsConsent: boolean;
}

const INITIAL_STATE: BookingFormState = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  zip: '',
  services: [],
  description: '',
  preferredDate: '',
  preferredTime: '',
  referralSource: '',
  smsConsent: false,
};

const TIME_OPTIONS = [
  'Morning (8:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Anytime / Flexible',
  'Urgent — Please call as soon as possible',
];

const REFERRAL_OPTIONS = [
  'Google Search',
  'Friend or Neighbor',
  'Nextdoor',
  'Facebook',
  'Instagram',
  'Service Vehicle or Yard Sign',
  'Returning Customer',
  'Other',
];

const MAX_PHOTOS = 5;

export function BookingSection() {
  const { handlePreparedLink, selectedServicesForBooking, clearPreselectedTrigger } =
    usePreview();
  const [form, setForm] = useState<BookingFormState>(INITIAL_STATE);
  const [photos, setPhotos] = useState<UploadedPreview[]>([]);
  const [photoError, setPhotoError] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [servicePickerOpen, setServicePickerOpen] = useState(false);

  const pickerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pickerId = useId();

  useEffect(() => {
    if (selectedServicesForBooking.length > 0) {
      setForm((prev) => ({
        ...prev,
        services: Array.from(new Set([...prev.services, ...selectedServicesForBooking])),
      }));
      clearPreselectedTrigger();
    }
  }, [selectedServicesForBooking, clearPreselectedTrigger]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setServicePickerOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicePickerOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleService = (serviceName: string) => {
    setForm((prev) => {
      const exists = prev.services.includes(serviceName);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== serviceName)
          : [...prev.services, serviceName],
      };
    });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) {
      setPhotoError('You can attach up to 5 photos.');
      e.target.value = '';
      return;
    }

    const accepted = files.slice(0, remaining);
    if (files.length > remaining) {
      setPhotoError(`Only ${MAX_PHOTOS} photos can be selected. Extra files were skipped.`);
    } else {
      setPhotoError('');
    }

    const nextPreviews: UploadedPreview[] = accepted.map((file, idx) => ({
      id: `${file.name}-${Date.now()}-${idx}`,
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      url: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...prev, ...nextPreviews]);
    e.target.value = '';
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((p) => p.id !== id);
    });
    setPhotoError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim()) {
      setFormError('Please enter your full name, phone number, and email address.');
      return;
    }
    if (form.services.length === 0) {
      setFormError('Please select at least one service so we know how to help.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setPhotoError('');
    setFormError('');
    setForm(INITIAL_STATE);
    setSubmitted(false);
  };

  return (
    <section
      id="book"
      aria-labelledby="booking-title"
      className="rt-quote-band rt-on-dark"
    >
      <div aria-hidden="true" className="rt-radial-wash" />
      <div aria-hidden="true" className="rt-stripes" />

      <div className="rt-container relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.16fr)] gap-12 lg:gap-14 xl:gap-20 items-start">
          {/* Left Column: Heading, Description & Contact Info Rows (Fronda exact) */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-[7rem]">
            <div>
              <span className="rt-eyebrow rt-eyebrow--dark mb-3.5">Let&apos;s Get It Fixed</span>
              <h2
                id="booking-title"
                className="rt-h2 text-[var(--color-light)] max-w-[12ch]"
              >
                Tell Us What Needs Fixing.
              </h2>
              <p className="mt-5 text-[var(--color-muted-on-dark)] text-[1.06rem] leading-[1.6] max-w-[40ch]">
                Whether it&apos;s an urgent repair, a home improvement project or a list of things
                you&apos;ve been meaning to fix, we&apos;re here to help. Tell us what your home
                needs, and we&apos;ll help you take the next step.
              </p>
            </div>

            <div className="mt-2 border-t border-[var(--color-line-on-dark)]">
              <a
                href={BUSINESS.phoneHref}
                className="group py-4 border-b border-[var(--color-line-on-dark)] grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-4 no-underline text-[var(--color-light)]"
              >
                <span className="w-12 h-12 rounded-full bg-[var(--color-pine-soft)] text-[var(--color-accent-on-dark)] grid place-items-center row-span-2 transition-colors duration-200 group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-accent-ink)]">
                  <Phone className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <span className="text-xs font-medium text-[var(--color-muted-on-dark)]">
                  Call Us
                </span>
                <span
                  className="text-lg tracking-[-0.02em] group-hover:text-[var(--color-accent-on-dark)] transition-colors"
                  style={{ fontWeight: 660 }}
                >
                  {BUSINESS.phone}
                </span>
              </a>

              <a
                href={BUSINESS.emailHref}
                className="group py-4 border-b border-[var(--color-line-on-dark)] grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-4 no-underline text-[var(--color-light)]"
              >
                <span className="w-12 h-12 rounded-full bg-[var(--color-pine-soft)] text-[var(--color-accent-on-dark)] grid place-items-center row-span-2 transition-colors duration-200 group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-accent-ink)]">
                  <Mail className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <span className="text-xs font-medium text-[var(--color-muted-on-dark)]">
                  Email Us
                </span>
                <span
                  className="text-[1rem] sm:text-[1.06rem] tracking-[-0.015em] break-all group-hover:text-[var(--color-accent-on-dark)] transition-colors"
                  style={{ fontWeight: 640 }}
                >
                  {BUSINESS.email}
                </span>
              </a>

              <div className="py-4 border-b border-[var(--color-line-on-dark)] grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-4 text-[var(--color-light)]">
                <span className="w-12 h-12 rounded-full bg-[var(--color-pine-soft)] text-[var(--color-accent-on-dark)] grid place-items-center row-span-2">
                  <Clock className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <span className="text-xs font-medium text-[var(--color-muted-on-dark)]">
                  Our Availability
                </span>
                <span className="text-[1.05rem] tracking-[-0.015em]" style={{ fontWeight: 640 }}>
                  {BUSINESS.hoursCompact}
                </span>
              </div>

              <div className="py-4 border-b border-[var(--color-line-on-dark)] grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-4 text-[var(--color-light)]">
                <span className="w-12 h-12 rounded-full bg-[var(--color-pine-soft)] text-[var(--color-accent-on-dark)] grid place-items-center row-span-2">
                  <MapPin className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <span className="text-xs font-medium text-[var(--color-muted-on-dark)]">
                  Our Service Area
                </span>
                <span className="text-[1.05rem] tracking-[-0.015em]" style={{ fontWeight: 640 }}>
                  {BUSINESS.serviceAreaShort}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Fronda Elevated Pure White Booking Form Card */}
          <div className="min-w-0 rounded-[var(--radius-lg)] bg-[var(--color-white)] text-[var(--color-dark)] shadow-[var(--shadow-lg)] p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div role="status" aria-live="polite" className="py-6 sm:py-10 flex flex-col items-start gap-4">
                <span className="w-14 h-14 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-text)] grid place-items-center">
                  <CheckCircle2 className="w-7 h-7" strokeWidth={2.2} />
                </span>
                <h3
                  className="text-2xl sm:text-3xl tracking-[-0.035em] leading-tight text-[var(--color-dark)]"
                  style={{ fontWeight: 690 }}
                >
                  Your Visit Request Is In
                </h3>
                <p className="text-[var(--color-muted)] leading-relaxed max-w-[44ch]">
                  Thank you, <strong className="text-[var(--color-dark)]">{form.fullName}</strong>.
                  We&apos;ve received your request for{' '}
                  <strong className="text-[var(--color-dark)]">
                    {form.services.join(', ')}
                  </strong>
                  {photos.length > 0
                    ? ` along with ${photos.length} attached photo${photos.length === 1 ? '' : 's'}`
                    : ''}
                  . A member of our team will reach out shortly to confirm your appointment.
                </p>
                <div className="w-full rounded-2xl bg-[var(--color-light)] border border-[var(--color-line-strong)] p-4 text-sm text-[var(--color-muted)]">
                  <strong className="text-[var(--color-dark)] block mb-1">
                    Need Urgent Assistance?
                  </strong>
                  We&apos;re open 24/7/365 across Central Arkansas. Call us directly at{' '}
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-[var(--color-dark)] underline underline-offset-2"
                  >
                    {BUSINESS.phone}
                  </a>
                  .
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rt-btn rt-btn--dark mt-2"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-labelledby="booking-form-heading">
                <div className="mb-6">
                  <h3
                    id="booking-form-heading"
                    className="text-[1.5rem] sm:text-[1.8rem] leading-[1.1] tracking-[-0.035em] text-[var(--color-dark)]"
                    style={{ fontWeight: 690 }}
                  >
                    Book a Service Visit
                  </h3>
                  <p className="text-sm sm:text-[0.96rem] text-[var(--color-muted)] mt-1.5">
                    Tell us a little about your home and the service you need.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="bk-name" className="rt-label">
                      Full Name <span className="text-[var(--color-accent-text)]">*</span>
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="rt-input"
                      aria-required="true"
                      required
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="bk-phone" className="rt-label">
                      Phone Number <span className="text-[var(--color-accent-text)]">*</span>
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="501-555-0199"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="rt-input"
                      required
                    />
                  </div>

                  {/* Email Address */}
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-email" className="rt-label">
                      Email Address <span className="text-[var(--color-accent-text)]">*</span>
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="rt-input"
                      required
                    />
                  </div>

                  {/* Service Address */}
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-address" className="rt-label">
                      Service Address
                    </label>
                    <input
                      id="bk-address"
                      type="text"
                      autoComplete="street-address"
                      placeholder="Street address where work is needed"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="rt-input"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label htmlFor="bk-city" className="rt-label">
                      City
                    </label>
                    <input
                      id="bk-city"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="Little Rock"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="rt-input"
                    />
                  </div>

                  {/* ZIP Code */}
                  <div>
                    <label htmlFor="bk-zip" className="rt-label">
                      ZIP Code
                    </label>
                    <input
                      id="bk-zip"
                      type="text"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      placeholder="72201"
                      maxLength={10}
                      value={form.zip}
                      onChange={(e) => setForm({ ...form, zip: e.target.value })}
                      className="rt-input"
                    />
                  </div>

                  {/* Select Services (Multi-select across all 8 categories / 38 services) */}
                  <div ref={pickerRef} className="sm:col-span-2 relative">
                    <label htmlFor="bk-services-btn" className="rt-label">
                      Select Services <span className="text-[var(--color-accent-text)]">*</span>
                    </label>
                    <button
                      id="bk-services-btn"
                      type="button"
                      aria-expanded={servicePickerOpen}
                      aria-controls={pickerId}
                      onClick={() => setServicePickerOpen((prev) => !prev)}
                      className="rt-input flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <span
                        className={
                          form.services.length > 0
                            ? 'text-[var(--color-dark)] font-medium truncate'
                            : 'text-[var(--color-placeholder)] opacity-85 truncate'
                        }
                      >
                        {form.services.length === 0
                          ? 'Choose one or more of our 38 services...'
                          : `${form.services.length} service${
                              form.services.length === 1 ? '' : 's'
                            } selected`}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--color-dark)] shrink-0 transition-transform duration-200 ${
                          servicePickerOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2.2}
                      />
                    </button>

                    {servicePickerOpen && (
                      <div
                        id={pickerId}
                        role="group"
                        aria-label="Choose home services"
                        className="absolute z-30 left-0 right-0 mt-1.5 rounded-2xl bg-[var(--color-white)] border border-[var(--color-line-strong)] shadow-[var(--shadow-lg)] max-h-72 overflow-y-auto p-3 space-y-3"
                      >
                        {SERVICE_CATEGORIES.map((category) => (
                          <div key={category.id}>
                            <p className="px-2 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.04em] text-[var(--color-accent-text)]">
                              {category.code} · {category.name}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-1">
                              {category.services.map((service) => {
                                const checked = form.services.includes(service.name);
                                return (
                                  <label
                                    key={service.slug}
                                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-sm cursor-pointer transition-colors ${
                                      checked
                                        ? 'bg-[var(--color-accent-soft)] text-[var(--color-dark)] font-semibold'
                                        : 'hover:bg-[var(--color-light)] text-[var(--color-dark)]'
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleService(service.name)}
                                      className="sr-only"
                                    />
                                    <span
                                      aria-hidden="true"
                                      className={`w-4 h-4 rounded border grid place-items-center shrink-0 ${
                                        checked
                                          ? 'bg-[var(--color-dark)] border-[var(--color-dark)] text-white'
                                          : 'border-[var(--color-line-strong)] bg-white'
                                      }`}
                                    >
                                      {checked && <Check className="w-3 h-3" strokeWidth={2.6} />}
                                    </span>
                                    <span className="leading-snug">{service.name}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {form.services.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {form.services.map((name) => (
                          <span
                            key={name}
                            className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-[var(--color-tint)] text-[var(--color-dark)] text-xs font-semibold"
                          >
                            <span>{name}</span>
                            <button
                              type="button"
                              onClick={() => toggleService(name)}
                              aria-label={`Remove ${name}`}
                              className="w-4 h-4 rounded-full hover:bg-[rgba(18,65,21,0.14)] grid place-items-center border-0 bg-transparent cursor-pointer text-[var(--color-dark)]"
                            >
                              <X className="w-3 h-3" strokeWidth={2.3} />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Describe What Needs Fixing */}
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-desc" className="rt-label">
                      Describe What Needs Fixing
                    </label>
                    <textarea
                      id="bk-desc"
                      placeholder="Share a quick description of the repair or project, including any details that will help our technician prepare."
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="rt-textarea"
                    />
                  </div>

                  {/* Upload Photos — up to 5 */}
                  <div className="sm:col-span-2">
                    <span className="rt-label">Upload Photos (up to 5)</span>
                    <div className="rounded-[var(--radius-sm)] border border-dashed border-[var(--color-quote-line-strong)] bg-[var(--color-light)] p-4">
                      <input
                        ref={fileInputRef}
                        id="bk-photos"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoChange}
                        className="sr-only"
                        disabled={photos.length >= MAX_PHOTOS}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className="w-10 h-10 rounded-full bg-[var(--color-white)] border border-[var(--color-line)] text-[var(--color-dark)] grid place-items-center shrink-0"
                          >
                            <ImagePlus className="w-5 h-5" strokeWidth={1.8} />
                          </span>
                          <div className="text-xs sm:text-sm leading-snug">
                            <p className="font-semibold text-[var(--color-dark)]">
                              Attach photos of the area ({photos.length}/{MAX_PHOTOS})
                            </p>
                            <p className="text-xs text-[var(--color-muted)]">
                              Optional — JPG, PNG, or HEIC images help our technician prepare.
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={photos.length >= MAX_PHOTOS}
                          className="rt-btn rt-btn--sm rt-btn--outline disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Choose Photos
                        </button>
                      </div>

                      {photoError && (
                        <p className="text-xs font-medium text-[#8b261d] mt-2">{photoError}</p>
                      )}

                      {photos.length > 0 && (
                        <ul
                          role="list"
                          className="m-0 mt-3 pt-3 border-t border-[var(--color-line)] p-0 list-none grid grid-cols-1 sm:grid-cols-2 gap-2"
                        >
                          {photos.map((photo) => (
                            <li
                              key={photo.id}
                              className="flex items-center gap-2.5 p-2 rounded-xl bg-[var(--color-white)] border border-[var(--color-line)]"
                            >
                              <img
                                src={photo.url}
                                alt=""
                                className="w-10 h-10 rounded-lg object-cover shrink-0 bg-[var(--color-tint)]"
                              />
                              <div className="min-w-0 flex-1 text-xs">
                                <p className="font-medium text-[var(--color-dark)] truncate">
                                  {photo.name}
                                </p>
                                <p className="text-[var(--color-muted)]">{photo.sizeKb} KB</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removePhoto(photo.id)}
                                aria-label={`Remove ${photo.name}`}
                                className="w-7 h-7 rounded-full hover:bg-[var(--color-light)] text-[var(--color-muted)] hover:text-[var(--color-dark)] grid place-items-center border-0 bg-transparent cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label htmlFor="bk-date" className="rt-label">
                      Preferred Date
                    </label>
                    <input
                      id="bk-date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="rt-input"
                    />
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label htmlFor="bk-time" className="rt-label">
                      Preferred Time
                    </label>
                    <select
                      id="bk-time"
                      value={form.preferredTime}
                      onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                      className="rt-select"
                    >
                      <option value="">Select a time window...</option>
                      {TIME_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* How Did You Hear About Us? */}
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-referral" className="rt-label">
                      How Did You Hear About Us?
                    </label>
                    <select
                      id="bk-referral"
                      value={form.referralSource}
                      onChange={(e) => setForm({ ...form, referralSource: e.target.value })}
                      className="rt-select"
                    >
                      <option value="">Select an option (optional)...</option>
                      {REFERRAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Optional SMS Consent */}
                  <div className="sm:col-span-2 pt-1">
                    <label className="flex items-start gap-3 cursor-pointer text-sm leading-snug text-[var(--color-muted)]">
                      <input
                        type="checkbox"
                        checked={form.smsConsent}
                        onChange={(e) => setForm({ ...form, smsConsent: e.target.checked })}
                        className="mt-1 w-4 h-4 rounded accent-[#124115] shrink-0 cursor-pointer"
                      />
                      <span>
                        <strong className="text-[var(--color-dark)] font-semibold">
                          SMS Consent (optional):
                        </strong>{' '}
                        Yes, I&apos;d like to receive text message updates from Rock Town Home
                        Services about my service request. Message and data rates may apply. Reply
                        STOP at any time to opt out.
                      </span>
                    </label>
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-[#8b261d] mt-4">
                    {formError}
                  </p>
                )}

                <div className="mt-6 pt-5 border-t border-[var(--color-line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button type="submit" className="rt-btn rt-btn--lg rt-btn--accent shrink-0">
                    Request a Visit
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                  <p className="text-xs leading-relaxed text-[var(--color-muted)] max-w-[34ch]">
                    Your information will be used to respond to your service request. Please review
                    our{' '}
                    <a
                      href="/privacy-policy/"
                      onClick={(e) =>
                        handlePreparedLink(e, '/privacy-policy/', 'Privacy Policy')
                      }
                      className="text-[var(--color-dark)] font-semibold underline underline-offset-2"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
