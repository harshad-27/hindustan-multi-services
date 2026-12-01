"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOOKING_PRODUCTS, CUSTOMER_TYPES, INSTALLATION_TIMELINES } from "@/constants/products";
import { siteConfig } from "@/config/site";

// ─── Validation Schemas ───────────────────────────────────────────────────────
const step1Schema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  customerEmail: z.string().email("Enter a valid email").optional().or(z.literal("")),
  customerType: z.string().min(1, "Please select customer type"),
});

const step2Schema = z.object({
  fullAddress: z.string().min(5, "Enter your full address"),
  building: z.string().min(1, "Enter building/society name"),
  flat: z.string().min(1, "Enter flat/wing number"),
  landmark: z.string().optional(),
  area: z.string().min(1, "Enter your area"),
  city: z.string().min(1, "Enter your city"),
  pinCode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit PIN code"),
});

const step3Schema = z.object({
  products: z.array(z.string()).min(1, "Select at least one product"),
  approximateArea: z.string().optional(),
  installationTimeline: z.string().min(1, "Select installation timeline"),
  notes: z.string().optional(),
});

const step4Schema = z.object({
  visitDate: z.string().min(1, "Select a visit date"),
  visitSlot: z.string().min(1, "Select a time slot"),
});

const step5Schema = z.object({
  paymentMethod: z.enum(["online", "cash"]),
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type Step3Data = z.infer<typeof step3Schema>;
type Step4Data = z.infer<typeof step4Schema>;
type Step5Data = z.infer<typeof step5Schema>;

type BookingData = Step1Data & Step2Data & Step3Data & Step4Data & Step5Data;

// ─── Time Slots ───────────────────────────────────────────────────────────────
const TIME_SLOTS = [
  "9:00 AM – 11:00 AM",
  "11:00 AM – 1:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
];

// ─── Step Indicator ───────────────────────────────────────────────────────────
function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
              i + 1 < current
                ? "bg-forest text-ivory"
                : i + 1 === current
                ? "bg-forest text-ivory ring-4 ring-forest/20"
                : "bg-border text-muted"
            }`}
          >
            {i + 1 < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
          </div>
          {i < total - 1 && (
            <div
              className={`h-px flex-1 w-8 transition-colors ${
                i + 1 < current ? "bg-forest" : "bg-border"
              }`}
            />
          )}
        </div>
      ))}
      <span className="ml-2 text-sm text-muted">Step {current} of {total}</span>
    </div>
  );
}

// ─── Step 1: Customer Info ────────────────────────────────────────────────────
function Step1({
  onNext,
  defaultValues,
}: {
  onNext: (data: Step1Data) => void;
  defaultValues?: Partial<Step1Data>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <div>
        <h2 className="font-heading font-semibold text-xl text-charcoal mb-1">
          Your Information
        </h2>
        <p className="text-muted text-sm">Tell us a bit about yourself.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          {...register("customerName")}
          placeholder="Your full name"
          className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
        />
        {errors.customerName && (
          <p className="text-red-500 text-xs mt-1">{errors.customerName.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">
          Mobile / WhatsApp Number <span className="text-red-500">*</span>
        </label>
        <div className="flex">
          <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-border bg-ivory text-muted text-sm">
            +91
          </span>
          <input
            {...register("customerPhone")}
            placeholder="10-digit mobile number"
            maxLength={10}
            className="flex-1 h-11 px-4 rounded-r-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
          />
        </div>
        {errors.customerPhone && (
          <p className="text-red-500 text-xs mt-1">{errors.customerPhone.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">
          Email Address <span className="text-muted font-normal">(optional)</span>
        </label>
        <input
          {...register("customerEmail")}
          type="email"
          placeholder="your@email.com"
          className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
        />
        {errors.customerEmail && (
          <p className="text-red-500 text-xs mt-1">{errors.customerEmail.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">
          I am a <span className="text-red-500">*</span>
        </label>
        <select
          {...register("customerType")}
          className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
        >
          <option value="">Select type</option>
          {CUSTOMER_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {errors.customerType && (
          <p className="text-red-500 text-xs mt-1">{errors.customerType.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full">
        Continue <ArrowRight className="w-4 h-4" />
      </Button>
    </form>
  );
}

// ─── Step 2: Address ──────────────────────────────────────────────────────────
function Step2({
  onNext,
  onBack,
  defaultValues,
}: {
  onNext: (data: Step2Data) => void;
  onBack: () => void;
  defaultValues?: Partial<Step2Data>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <div>
        <h2 className="font-heading font-semibold text-xl text-charcoal mb-1">
          Installation Address
        </h2>
        <p className="text-muted text-sm">Where should we visit?</p>
      </div>

      {[
        { name: "fullAddress" as const, label: "Full Address", placeholder: "House/flat number, street name", required: true },
        { name: "building" as const, label: "Building / Society", placeholder: "Building or society name", required: true },
        { name: "flat" as const, label: "Flat / Wing", placeholder: "Flat number and wing", required: true },
        { name: "landmark" as const, label: "Landmark", placeholder: "Nearby landmark (optional)", required: false },
        { name: "area" as const, label: "Area", placeholder: "Your area / locality", required: true },
      ].map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            {field.label} {field.required && <span className="text-red-500">*</span>}
          </label>
          <input
            {...register(field.name)}
            placeholder={field.placeholder}
            className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
          />
          {errors[field.name] && (
            <p className="text-red-500 text-xs mt-1">{errors[field.name]?.message}</p>
          )}
        </div>
      ))}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            City <span className="text-red-500">*</span>
          </label>
          <select
            {...register("city")}
            className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
          >
            <option value="">Select city</option>
            {siteConfig.serviceAreas.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
          {errors.city && (
            <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-1.5">
            PIN Code <span className="text-red-500">*</span>
          </label>
          <input
            {...register("pinCode")}
            placeholder="6-digit PIN"
            maxLength={6}
            className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
          />
          {errors.pinCode && (
            <p className="text-red-500 text-xs mt-1">{errors.pinCode.message}</p>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Button type="submit" className="flex-1">
          Continue <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}

// ─── Step 3: Products ─────────────────────────────────────────────────────────
function Step3({
  onNext,
  onBack,
  defaultValues,
}: {
  onNext: (data: Step3Data) => void;
  onBack: () => void;
  defaultValues?: Partial<Step3Data>;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: { products: [], ...defaultValues },
  });

  const selectedProducts = watch("products") ?? [];

  const toggleProduct = (product: string) => {
    const current = selectedProducts;
    if (current.includes(product)) {
      setValue("products", current.filter((p) => p !== product));
    } else {
      setValue("products", [...current, product]);
    }
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <div>
        <h2 className="font-heading font-semibold text-xl text-charcoal mb-1">
          Products & Requirements
        </h2>
        <p className="text-muted text-sm">What are you interested in?</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-2">
          Select Products <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {BOOKING_PRODUCTS.map((product) => (
            <button
              key={product}
              type="button"
              onClick={() => toggleProduct(product)}
              className={`text-left px-3 py-2.5 rounded-lg border text-sm transition-colors ${
                selectedProducts.includes(product)
                  ? "border-forest bg-forest/10 text-forest font-medium"
                  : "border-border bg-white text-charcoal hover:border-forest/30"
              }`}
            >
              {product}
            </button>
          ))}
        </div>
        {errors.products && (
          <p className="text-red-500 text-xs mt-1">{errors.products.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">
          Approximate Area (sq ft){" "}
          <span className="text-muted font-normal">(optional)</span>
        </label>
        <input
          {...register("approximateArea")}
          placeholder="e.g. 200 sq ft or 'Not sure'"
          className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">
          Installation Timeline <span className="text-red-500">*</span>
        </label>
        <select
          {...register("installationTimeline")}
          className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
        >
          <option value="">Select timeline</option>
          {INSTALLATION_TIMELINES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
        {errors.installationTimeline && (
          <p className="text-red-500 text-xs mt-1">{errors.installationTimeline.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">
          Additional Notes <span className="text-muted font-normal">(optional)</span>
        </label>
        <textarea
          {...register("notes")}
          rows={3}
          placeholder="Any specific requirements or questions..."
          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-charcoal placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors resize-none"
        />
      </div>

      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Button type="submit" className="flex-1">
          Continue <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}

// ─── Step 4: Slot Selection ───────────────────────────────────────────────────
function Step4({
  onNext,
  onBack,
  defaultValues,
}: {
  onNext: (data: Step4Data) => void;
  onBack: () => void;
  defaultValues?: Partial<Step4Data>;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Step4Data>({
    resolver: zodResolver(step4Schema),
    defaultValues,
  });

  const selectedSlot = watch("visitSlot");

  // Generate next 14 available dates (Mon–Sat)
  const availableDates = Array.from({ length: 21 })
    .map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i + 1);
      return d;
    })
    .filter((d) => d.getDay() !== 0) // exclude Sundays
    .slice(0, 14);

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <div>
        <h2 className="font-heading font-semibold text-xl text-charcoal mb-1">
          Preferred Visit Slot
        </h2>
        <p className="text-muted text-sm">Choose a convenient date and time.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">
          Visit Date <span className="text-red-500">*</span>
        </label>
        <select
          {...register("visitDate")}
          className="w-full h-11 px-4 rounded-lg border border-border bg-white text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-colors"
        >
          <option value="">Select a date</option>
          {availableDates.map((date) => (
            <option
              key={date.toISOString()}
              value={date.toISOString().split("T")[0]}
            >
              {date.toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </option>
          ))}
        </select>
        {errors.visitDate && (
          <p className="text-red-500 text-xs mt-1">{errors.visitDate.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-2">
          Time Slot <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setValue("visitSlot", slot)}
              className={`px-3 py-3 rounded-lg border text-sm transition-colors ${
                selectedSlot === slot
                  ? "border-forest bg-forest/10 text-forest font-medium"
                  : "border-border bg-white text-charcoal hover:border-forest/30"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
        {errors.visitSlot && (
          <p className="text-red-500 text-xs mt-1">{errors.visitSlot.message}</p>
        )}
      </div>

      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Button type="submit" className="flex-1">
          Continue <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}

// ─── Step 5: Payment ──────────────────────────────────────────────────────────
function Step5({
  onSubmit,
  onBack,
  isSubmitting,
}: {
  onSubmit: (data: Step5Data) => void;
  onBack: () => void;
  isSubmitting: boolean;
}) {
  const { handleSubmit, watch, setValue } = useForm<Step5Data>({
    defaultValues: { paymentMethod: "online" },
  });

  const method = watch("paymentMethod");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <h2 className="font-heading font-semibold text-xl text-charcoal mb-1">
          Payment
        </h2>
        <p className="text-muted text-sm">
          Site visit charge: <strong className="text-charcoal">₹500</strong> — adjusted
          in your final bill if you confirm the service.
        </p>
      </div>

      <div className="bg-brass/10 border border-brass/30 rounded-xl p-4 text-sm text-charcoal">
        <p className="font-medium mb-1">Important</p>
        <p className="text-muted">
          Your ₹500 visit charge will be adjusted in your final bill if you confirm
          the service or order with Hindustan Multi Services.
        </p>
      </div>

      <div className="space-y-3">
        {[
          {
            value: "online" as const,
            label: "Pay Online Now",
            desc: "Secure payment via Razorpay — UPI, cards, net banking",
          },
          {
            value: "cash" as const,
            label: "Pay Cash at Visit",
            desc: "Pay ₹500 cash to our executive at the time of visit",
          },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setValue("paymentMethod", option.value)}
            className={`w-full text-left p-4 rounded-xl border transition-colors ${
              method === option.value
                ? "border-forest bg-forest/5"
                : "border-border bg-white hover:border-forest/30"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  method === option.value ? "border-forest" : "border-border"
                }`}
              >
                {method === option.value && (
                  <div className="w-2 h-2 rounded-full bg-forest" />
                )}
              </div>
              <div>
                <p className="font-medium text-charcoal text-sm">{option.label}</p>
                <p className="text-muted text-xs">{option.desc}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1" disabled={isSubmitting}>
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <Button type="submit" className="flex-1" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Processing…
            </>
          ) : (
            <>
              Confirm Booking <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

// ─── Success ──────────────────────────────────────────────────────────────────
function BookingSuccess({ bookingRef }: { bookingRef: string }) {
  return (
    <div className="text-center py-8">
      <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center mx-auto mb-5">
        <CheckCircle2 className="w-8 h-8 text-forest" />
      </div>
      <h2 className="font-heading font-bold text-2xl text-charcoal mb-2">
        Booking Request Received
      </h2>
      <p className="text-muted mb-4">
        Your booking reference is{" "}
        <strong className="text-charcoal font-mono">{bookingRef}</strong>
      </p>
      <div className="bg-ivory-sand rounded-xl p-5 text-sm text-left max-w-sm mx-auto mb-6">
        <p className="font-medium text-charcoal mb-2">Next Steps</p>
        <ul className="space-y-1.5 text-muted">
          <li>• Our team will confirm your appointment</li>
          <li>• You will receive a confirmation call/WhatsApp</li>
          <li>• Our expert will visit at your chosen slot</li>
          <li>• ₹500 will be adjusted in your final bill</li>
        </ul>
      </div>
      <p className="text-xs text-muted">
        Questions? Call us at{" "}
        <a href={`tel:${siteConfig.phone}`} className="text-forest font-medium">
          {siteConfig.phoneDisplay}
        </a>
      </p>
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────────────────
export function BookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BookingData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const TOTAL_STEPS = 5;

  const handleStep1 = (data: Step1Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(2);
  };

  const handleStep2 = (data: Step2Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(3);
  };

  const handleStep3 = (data: Step3Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(4);
  };

  const handleStep4 = (data: Step4Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(5);
  };

  const handleStep5 = async (data: Step5Data) => {
    setIsSubmitting(true);
    try {
      const payload = { ...formData, ...data };
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Booking failed");
      setBookingRef(json.bookingRef);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (bookingRef) return <BookingSuccess bookingRef={bookingRef} />;

  return (
    <div className="bg-white rounded-2xl border border-border p-6 md:p-8">
      <StepIndicator current={step} total={TOTAL_STEPS} />

      {step === 1 && (
        <Step1 onNext={handleStep1} defaultValues={formData as Partial<Step1Data>} />
      )}
      {step === 2 && (
        <Step2
          onNext={handleStep2}
          onBack={() => setStep(1)}
          defaultValues={formData as Partial<Step2Data>}
        />
      )}
      {step === 3 && (
        <Step3
          onNext={handleStep3}
          onBack={() => setStep(2)}
          defaultValues={formData as Partial<Step3Data>}
        />
      )}
      {step === 4 && (
        <Step4
          onNext={handleStep4}
          onBack={() => setStep(3)}
          defaultValues={formData as Partial<Step4Data>}
        />
      )}
      {step === 5 && (
        <Step5
          onSubmit={handleStep5}
          onBack={() => setStep(4)}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}
