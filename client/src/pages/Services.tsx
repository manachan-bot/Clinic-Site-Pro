import { MainLayout } from "@/layout/MainLayout";
import { motion } from "framer-motion";
import { Stethoscope, Brain, Baby, Bone, Eye, Pill } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "General Checkup",
      desc: "Comprehensive health screening and preventive care for all ages.",
      icon: <Stethoscope className="w-8 h-8 text-white" />,
      color: "bg-blue-500"
    },
    {
      title: "Neurology",
      desc: "Advanced diagnosis and treatment for disorders of the nervous system.",
      icon: <Brain className="w-8 h-8 text-white" />,
      color: "bg-indigo-500"
    },
    {
      title: "Pediatrics",
      desc: "Specialized healthcare for infants, children, and adolescents.",
      icon: <Baby className="w-8 h-8 text-white" />,
      color: "bg-pink-500"
    },
    {
      title: "Orthopedics",
      desc: "Treatment for conditions affecting bones, joints, and muscles.",
      icon: <Bone className="w-8 h-8 text-white" />,
      color: "bg-orange-500"
    },
    {
      title: "Ophthalmology",
      desc: "Complete eye care services including surgery and vision correction.",
      icon: <Eye className="w-8 h-8 text-white" />,
      color: "bg-cyan-500"
    },
    {
      title: "Pharmacy",
      desc: "24/7 in-house pharmacy with a wide range of medications.",
      icon: <Pill className="w-8 h-8 text-white" />,
      color: "bg-emerald-500"
    }
  ];

  return (
    <MainLayout>
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-slate-900">Medical Services</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We offer a wide range of medical services to cater to your specific health needs using state-of-the-art technology.
          </p>
        </div>
      </section>

      <section className="py-20">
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
                className="bg-white rounded-2xl p-8 border border-slate-100 shadow-lg shadow-slate-200/50 hover:border-primary/30 transition-all group"
              >
                <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <a href="#" className="text-primary font-semibold text-sm hover:underline">Learn more &rarr;</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
