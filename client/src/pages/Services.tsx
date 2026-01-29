import { MainLayout } from "@/layout/MainLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Stethoscope, Brain, Baby, Bone, Eye, Pill, X, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ServiceDetail {
  title: string;
  desc: string;
  icon: JSX.Element;
  color: string;
  details: {
    procedures: string[];
    about: string;
    documentation: string[];
  };
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  const services: ServiceDetail[] = [
    {
      title: "General Checkup",
      desc: "Comprehensive health screening and preventive care for all ages.",
      icon: <Stethoscope className="w-8 h-8 text-white" />,
      color: "bg-blue-500",
      details: {
        about: "Our General Checkup service provides a thorough assessment of your overall health status.",
        procedures: ["Physical examination", "Blood pressure monitoring", "Basic blood tests", "BMI assessment"],
        documentation: ["Health history form", "Previous medical records", "List of current medications"]
      }
    },
    {
      title: "Neurology",
      desc: "Advanced diagnosis and treatment for disorders of the nervous system.",
      icon: <Brain className="w-8 h-8 text-white" />,
      color: "bg-indigo-500",
      details: {
        about: "Expert care for neurological conditions affecting the brain, spinal cord, and nerves.",
        procedures: ["EEG", "Neurological exam", "Nerve conduction studies", "MRI coordination"],
        documentation: ["Referral letter", "Previous imaging results", "Symptom diary"]
      }
    },
    {
      title: "Pediatrics",
      desc: "Specialized healthcare for infants, children, and adolescents.",
      icon: <Baby className="w-8 h-8 text-white" />,
      color: "bg-pink-500",
      details: {
        about: "Dedicated medical care for the growth and development of children from birth through adolescence.",
        procedures: ["Immunizations", "Growth monitoring", "Developmental screening", "School physicals"],
        documentation: ["Immunization record", "Birth certificate", "Growth charts"]
      }
    },
    {
      title: "Orthopedics",
      desc: "Treatment for conditions affecting bones, joints, and muscles.",
      icon: <Bone className="w-8 h-8 text-white" />,
      color: "bg-orange-500",
      details: {
        about: "Specialized treatment for musculoskeletal injuries and degenerative conditions.",
        procedures: ["X-ray diagnostics", "Joint injections", "Fracture care", "Physical therapy planning"],
        documentation: ["Injury report", "Previous X-rays/MRIs", "List of physical activities"]
      }
    },
    {
      title: "Ophthalmology",
      desc: "Complete eye care services including surgery and vision correction.",
      icon: <Eye className="w-8 h-8 text-white" />,
      color: "bg-cyan-500",
      details: {
        about: "Comprehensive eye examinations and treatments for visual health and eye diseases.",
        procedures: ["Vision testing", "Glaucoma screening", "Retinal exam", "Cataract evaluation"],
        documentation: ["Current eyeglasses/contacts", "Previous eye exam results", "Family history of eye disease"]
      }
    },
    {
      title: "Pharmacy",
      desc: "24/7 in-house pharmacy with a wide range of medications.",
      icon: <Pill className="w-8 h-8 text-white" />,
      color: "bg-emerald-500",
      details: {
        about: "Full-service pharmacy providing prescription and over-the-counter medications.",
        procedures: ["Prescription fulfillment", "Medication counseling", "Drug interaction checking", "Health supplies"],
        documentation: ["Medical prescription", "ID card", "Insurance information"]
      }
    }
  ];

  return (
    <MainLayout>
      <section className="bg-slate-50 dark:bg-slate-900 py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-slate-900 dark:text-white">Medical Services</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We offer a wide range of medical services to cater to your specific health needs using state-of-the-art technology.
          </p>
        </div>
      </section>

      <section className="py-20 dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-100 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-none hover:border-primary/30 transition-all group"
              >
                <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">{service.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <button 
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-2 text-primary dark:text-blue-400 font-bold text-sm hover:gap-3 transition-all group/btn"
                >
                  Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden"
            >
              <div className={`${selectedService.color} p-6 text-white flex justify-between items-center`}>
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-2 rounded-lg">
                    {selectedService.icon}
                  </div>
                  <h2 className="text-2xl font-bold">{selectedService.title}</h2>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setSelectedService(null)}
                  className="text-white hover:bg-white/20 rounded-full"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
              
              <div className="p-8 max-h-[70vh] overflow-y-auto">
                <div className="space-y-8">
                  <section>
                    <h3 className="text-lg font-bold text-slate-900 mb-3">About the Service</h3>
                    <p className="text-slate-600 leading-relaxed">
                      {selectedService.details.about}
                    </p>
                  </section>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <section>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">Common Procedures</h3>
                      <ul className="space-y-2">
                        {selectedService.details.procedures.map((proc, i) => (
                          <li key={i} className="flex items-center gap-2 text-slate-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {proc}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">Required Documents</h3>
                      <ul className="space-y-2">
                        {selectedService.details.documentation.map((doc, i) => (
                          <li key={i} className="flex items-center gap-2 text-slate-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
                  <Button 
                    onClick={() => setSelectedService(null)}
                    className="rounded-xl px-8"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}
