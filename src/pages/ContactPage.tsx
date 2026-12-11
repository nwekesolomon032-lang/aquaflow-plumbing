import * as React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {SITE_CONFIG, buildWhatsAppUrl} from '@/src/config/site';
import {SERVICES_LIST} from '@/src/data/services';
import {Button} from '@/src/components/ui/button';
import {Input} from '@/src/components/ui/input';
import {Textarea} from '@/src/components/ui/textarea';
import {Select} from '@/src/components/ui/select';

interface ContactPageProps {
  initialService?: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  propertyType: string;
  location: string;
  preferredDate: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  propertyType?: string;
  location?: string;
  preferredDate?: string;
  description?: string;
  attachment?: string;
}

interface SubmittedBooking extends FormValues {
  referenceId: string;
  submittedAt: string;
  attachmentName?: string;
  attachmentPreviewUrl?: string;
}

const PROPERTY_TYPES = [
  'Residential House',
  'Apartment / Condominium',
  'Multi-Unit / HOA Building',
  'Commercial Office',
  'Retail / Hospitality Venue',
  'Industrial / Warehouse Facility',
];

function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ContactPage({initialService}: ContactPageProps) {
  const todayIso = React.useMemo(() => getLocalTodayIso(), []);

  const [values, setValues] = React.useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    service: initialService || SERVICES_LIST[0].title,
    propertyType: PROPERTY_TYPES[0],
    location: '',
    preferredDate: todayIso,
    description: '',
  });

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [attachmentFile, setAttachmentFile] = React.useState<File | null>(null);
  const [attachmentPreviewUrl, setAttachmentPreviewUrl] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState<SubmittedBooking | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (initialService) {
      setSubmitted(null);
      setValues((prev) => ({...prev, service: initialService}));
    }
  }, [initialService]);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      if (fileInputRef.current) fileInputRef.current.value = '';
      setErrors((prev) => ({
        ...prev,
        attachment: 'Please attach a JPG, PNG, or WEBP image file.',
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      if (fileInputRef.current) fileInputRef.current.value = '';
      setErrors((prev) => ({
        ...prev,
        attachment: 'Image size must be 5 MB or smaller.',
      }));
      return;
    }

    setErrors((prev) => ({...prev, attachment: undefined}));
    setAttachmentFile(file);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachmentPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const removeAttachment = () => {
    setAttachmentFile(null);
    setAttachmentPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid contact telephone number.';
    }

    if (!values.service) {
      nextErrors.service = 'Please select the plumbing service required.';
    }

    if (!values.propertyType) {
      nextErrors.propertyType = 'Please select the property type.';
    }

    if (!values.location.trim() || values.location.trim().length < 3) {
      nextErrors.location = 'Please provide your street area, suburb, or postcode.';
    }

    if (!values.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred appointment date.';
    }

    if (!values.description.trim() || values.description.trim().length < 10) {
      nextErrors.description =
        'Please describe the plumbing issue or project scope (minimum 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      window.requestAnimationFrame(() => {
        const firstInvalid = document.querySelector<HTMLElement>('[aria-invalid="true"]');
        firstInvalid?.focus();
      });
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setSubmitted({
        ...values,
        referenceId: `AQF-${new Date().getFullYear()}-${randomNum}`,
        submittedAt: new Date().toLocaleString(),
        attachmentName: attachmentFile?.name,
        attachmentPreviewUrl: attachmentPreviewUrl || undefined,
      });
      setIsSubmitting(false);
      window.scrollTo({top: 0, behavior: 'smooth'});
    }, 350);
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues({
      name: '',
      email: '',
      phone: '',
      service: SERVICES_LIST[0].title,
      propertyType: PROPERTY_TYPES[0],
      location: '',
      preferredDate: todayIso,
      description: '',
    });
    removeAttachment();
    setErrors({});
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0369A1]">Contact &amp; Service Booking</p>
            <h1
              className="mt-3 font-display font-bold tracking-tight text-[#0B1F3A] leading-[1.12]"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
            >
              Request a Plumbing Service or Maintenance Estimate
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Complete the booking form below—including an optional photo of the fixture or leak—or
              contact our dispatch desk directly by phone or WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F7F7F5] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Contact Details & WhatsApp */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-lg border border-slate-200 bg-white p-6 space-y-5">
                <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Direct Dispatch &amp; Office
                </h2>

                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-[#0369A1] mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Office Address</p>
                      <p className="mt-0.5 text-slate-600">
                        {SITE_CONFIG.addressLine1}
                        <br />
                        {SITE_CONFIG.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#0369A1] mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Telephone &amp; Emergency Line</p>
                      <p className="mt-0.5 text-slate-600 tabular-nums">
                        Office:{' '}
                        <a href={SITE_CONFIG.phoneHref} className="text-[#0369A1] hover:underline">
                          {SITE_CONFIG.phoneDisplay}
                        </a>
                      </p>
                      <p className="text-slate-600 tabular-nums">
                        24/7 Urgent: {SITE_CONFIG.emergencyPhoneDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#0369A1] mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-0.5 block text-[#0369A1] hover:underline break-all"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#0369A1] mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">Operating Hours</p>
                      <p className="mt-0.5 text-slate-600">{SITE_CONFIG.serviceHours}</p>
                      <p className="text-slate-600">{SITE_CONFIG.emergencyHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-[#0B1F3A] text-white p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-white">
                  WhatsApp Rapid Dispatch
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Prefer messaging? Send photos of a leaking valve, water heater serial plate, or
                  drain issue directly to our duty coordinator via WhatsApp.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${SITE_CONFIG.companyName}, I would like to book ${values.service} for my ${values.propertyType}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#0369A1] px-4 text-sm font-semibold text-white hover:bg-[#0284C7] transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Message on WhatsApp
                </a>
              </div>
            </aside>

            {/* Right Column: Service Request Form or Confirmation Screen */}
            <div className="lg:col-span-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-slate-200 bg-white p-6 sm:p-10 space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F0F9FF] text-[#0369A1]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0369A1]">
                        Service Request Received <span aria-hidden="true">·</span> Ref{' '}
                        <span className="font-mono tabular-nums">{submitted.referenceId}</span>
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
                        Thank You, {submitted.name}. Your Request Is Logged.
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Our dispatch desk has recorded your inquiry for{' '}
                        <strong className="font-semibold text-[#0B1F3A]">
                          {submitted.service}
                        </strong>{' '}
                        and will confirm your appointment window via telephone or email.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-md border border-slate-200 bg-[#F7F7F5] p-5 text-sm">
                    <div>
                      <p className="text-xs text-slate-500">Customer Name</p>
                      <p className="font-semibold text-[#0B1F3A]">{submitted.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Contact Details</p>
                      <p className="font-semibold text-[#0B1F3A] tabular-nums">
                        {submitted.phone} · {submitted.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Service &amp; Property</p>
                      <p className="font-semibold text-[#0B1F3A]">
                        {submitted.service} ({submitted.propertyType})
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Location &amp; Preferred Date</p>
                      <p className="font-semibold text-[#0B1F3A] tabular-nums">
                        {submitted.location} · {submitted.preferredDate}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-xs text-slate-500">Problem Description</p>
                      <p className="mt-0.5 text-slate-700">{submitted.description}</p>
                    </div>
                    {submitted.attachmentName && (
                      <div className="sm:col-span-2 flex items-center gap-3 pt-2 border-t border-slate-200">
                        {submitted.attachmentPreviewUrl && (
                          <img
                            src={submitted.attachmentPreviewUrl}
                            alt="Uploaded plumbing site photo"
                            className="h-14 w-14 rounded object-cover border border-slate-300"
                          />
                        )}
                        <div>
                          <p className="text-xs text-slate-500">Attached Image</p>
                          <p className="text-xs font-medium text-[#0B1F3A]">
                            {submitted.attachmentName}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Button variant="outline" onClick={handleReset}>
                      Submit Another Request
                    </Button>
                    <a
                      href={buildWhatsAppUrl(
                        `Booking Reference ${submitted.referenceId} — Name: ${submitted.name}, Service: ${submitted.service}, Property: ${submitted.propertyType}, Location: ${submitted.location}, Preferred Date: ${submitted.preferredDate}. Details: ${submitted.description}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-md bg-[#0369A1] px-5 text-sm font-semibold text-white hover:bg-[#0284C7] transition-colors"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Send Summary via WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 space-y-6"
                >
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                      Service Request Form
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Fields marked with <span className="text-red-600">*</span> are required so we
                      can assign the right specialist and vehicle stock.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Customer Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0B1F3A]">
                        Customer Name <span className="text-red-600">*</span>
                      </label>
                      <Input
                        id="contact-name"
                        name="name"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0B1F3A]">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0B1F3A]">
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <Input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+1 (555) 012-3456"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Service Required */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-service" className="block text-sm font-semibold text-[#0B1F3A]">
                        Service Required <span className="text-red-600">*</span>
                      </label>
                      <Select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                      >
                        {SERVICES_LIST.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Project Consultation & Site Survey">
                          Project Consultation &amp; Site Survey
                        </option>
                        <option value="General Plumbing Inquiry">General Plumbing Inquiry</option>
                      </Select>
                      {errors.service && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    {/* Property Type */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-property" className="block text-sm font-semibold text-[#0B1F3A]">
                        Property Type <span className="text-red-600">*</span>
                      </label>
                      <Select
                        id="contact-property"
                        name="propertyType"
                        value={values.propertyType}
                        onChange={(e) => handleFieldChange('propertyType', e.target.value)}
                        aria-invalid={Boolean(errors.propertyType)}
                      >
                        {PROPERTY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </Select>
                      {errors.propertyType && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.propertyType}</span>
                        </p>
                      )}
                    </div>

                    {/* Preferred Appointment Date */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-date" className="block text-sm font-semibold text-[#0B1F3A]">
                        Preferred Appointment Date <span className="text-red-600">*</span>
                      </label>
                      <Input
                        id="contact-date"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        value={values.preferredDate}
                        onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                      />
                      {errors.preferredDate && (
                        <p className="flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Location */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-location" className="block text-sm font-semibold text-[#0B1F3A]">
                      Service Location / Suburb / Address <span className="text-red-600">*</span>
                    </label>
                    <Input
                      id="contact-location"
                      name="location"
                      value={values.location}
                      onChange={(e) => handleFieldChange('location', e.target.value)}
                      placeholder="e.g. 142 Oakridge Ave, Northgate"
                      aria-invalid={Boolean(errors.location)}
                    />
                    {errors.location && (
                      <p className="flex items-center gap-1.5 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>

                  {/* Description of Problem */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-description" className="block text-sm font-semibold text-[#0B1F3A]">
                      Description of the Plumbing Problem <span className="text-red-600">*</span>
                    </label>
                    <Textarea
                      id="contact-description"
                      name="description"
                      value={values.description}
                      onChange={(e) => handleFieldChange('description', e.target.value)}
                      placeholder="Describe the issue, affected fixtures, whether water shutoff is accessible, or commercial site access instructions..."
                      aria-invalid={Boolean(errors.description)}
                    />
                    {errors.description && (
                      <p className="flex items-center gap-1.5 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  {/* Image Attachment */}
                  <div className="space-y-2">
                    <label htmlFor="contact-attachment" className="block text-sm font-semibold text-[#0B1F3A]">
                      Attach Photo of Issue (Optional)
                    </label>
                    <div className="rounded-md border border-dashed border-slate-300 bg-[#F7F7F5] p-4">
                      {!attachmentFile ? (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <Upload className="h-5 w-5 shrink-0 text-[#0369A1]" aria-hidden="true" />
                            <div>
                              <p className="text-sm font-medium text-[#0B1F3A]">
                                Upload a photo of the pipe, valve, fixture, or water heater
                              </p>
                              <p className="text-xs text-slate-500">
                                JPG, PNG, or WEBP up to 5 MB
                              </p>
                            </div>
                          </div>
                          <div>
                            <input
                              ref={fileInputRef}
                              id="contact-attachment"
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={handleFileChange}
                              className="sr-only"
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => fileInputRef.current?.click()}
                            >
                              Choose Image
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 min-w-0">
                            {attachmentPreviewUrl && (
                              <img
                                src={attachmentPreviewUrl}
                                alt="Selected attachment preview"
                                className="h-14 w-14 shrink-0 rounded object-cover border border-slate-300"
                              />
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#0B1F3A]">
                                {attachmentFile.name}
                              </p>
                              <p className="text-xs text-slate-500 tabular-nums">
                                {(attachmentFile.size / 1024).toFixed(0)} KB
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={removeAttachment}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-600 hover:text-red-600 cursor-pointer shrink-0"
                            aria-label="Remove attached image"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                    {errors.attachment && (
                      <p className="flex items-center gap-1.5 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.attachment}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                    <p className="text-xs text-slate-500">
                      No payment is charged online. Upfront scope approval is confirmed before work
                      starts.
                    </p>
                    <Button type="submit" variant="aqua" size="lg" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting Request...' : 'Submit Service Request'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
