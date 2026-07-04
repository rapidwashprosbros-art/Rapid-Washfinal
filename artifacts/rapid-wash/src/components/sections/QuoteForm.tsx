import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSubmitLead } from '@workspace/api-client-react';
import { LeadInputServiceNeeded } from '@workspace/api-client-react';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const formSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Valid email is required').or(z.literal('')),
  serviceNeeded: z.nativeEnum(LeadInputServiceNeeded, {
    errorMap: () => ({ message: 'Please select a service' })
  }),
  propertyAddress: z.string().optional(),
  additionalDetails: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function QuoteForm() {
  const submitLead = useSubmitLead();
  const [isSuccess, setIsSuccess] = React.useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      serviceNeeded: undefined as any,
      propertyAddress: '',
      additionalDetails: '',
    },
  });

  const onSubmit = (data: FormData) => {
    submitLead.mutate(
      { data: { ...data, email: data.email || null, propertyAddress: data.propertyAddress || null, additionalDetails: data.additionalDetails || null } },
      {
        onSuccess: () => {
          setIsSuccess(true);
          form.reset();
        },
      }
    );
  };

  return (
    <section id="quote" className="py-20 md:py-24 bg-secondary scroll-mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            {isSuccess ? (
              <div className="text-center py-10">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-secondary mb-4">Request Sent!</h3>
                <p className="text-muted-foreground text-lg mb-8">
                  Thanks for reaching out. We'll be in touch shortly to discuss your quote.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="text-primary font-semibold hover:underline"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-10">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-secondary mb-4">
                    Get Your Quote Fast
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    Fill out the form below and we'll get back to you with a free, no-obligation estimate.
                  </p>
                </div>

                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary" htmlFor="fullName">Full Name*</label>
                      <input
                        {...form.register('fullName')}
                        id="fullName"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        placeholder="John Doe"
                      />
                      {form.formState.errors.fullName && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.fullName.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary" htmlFor="phone">Phone Number*</label>
                      <input
                        {...form.register('phone')}
                        id="phone"
                        type="tel"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        placeholder="(629) 301-1813"
                      />
                      {form.formState.errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary" htmlFor="email">Email Address</label>
                      <input
                        {...form.register('email')}
                        id="email"
                        type="email"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        placeholder="john@example.com"
                      />
                      {form.formState.errors.email && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary" htmlFor="serviceNeeded">Service Needed*</label>
                      <select
                        {...form.register('serviceNeeded')}
                        id="serviceNeeded"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                      >
                        <option value="">Select a service...</option>
                        {Object.values(LeadInputServiceNeeded).map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      {form.formState.errors.serviceNeeded && (
                        <p className="text-red-500 text-sm mt-1">{form.formState.errors.serviceNeeded.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary" htmlFor="propertyAddress">Property Address</label>
                    <input
                      {...form.register('propertyAddress')}
                      id="propertyAddress"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      placeholder="123 Main St, Carthage, TN"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary" htmlFor="additionalDetails">Additional Details</label>
                    <textarea
                      {...form.register('additionalDetails')}
                      id="additionalDetails"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                      placeholder="Tell us a bit more about what you need done..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitLead.isPending}
                    className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors shadow-md disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {submitLead.isPending && <Loader2 className="w-5 h-5 animate-spin" />}
                    {submitLead.isPending ? 'Sending...' : 'Get My Free Quote'}
                  </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                  <a
                    href="sms:6293011813"
                    className="inline-flex items-center gap-2 text-secondary font-semibold hover:text-primary transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-primary" />
                    Prefer to text? Message us instantly at (629) 301-1813
                  </a>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
