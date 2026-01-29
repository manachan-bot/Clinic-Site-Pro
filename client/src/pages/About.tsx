import { MainLayout } from "@/layout/MainLayout";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      role: "Chief Cardiologist",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80",
      bio: "20+ years of experience in cardiology and heart surgery."
    },
    {
      name: "Dr. James Wilson",
      role: "Senior Neurologist",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80",
      bio: "Specializing in complex neurological disorders and treatment."
    },
    {
      name: "Dr. Emily Chen",
      role: "Pediatrician",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80",
      bio: "Dedicated to providing the best care for children of all ages."
    },
    {
      name: "Dr. Michael Brown",
      role: "Orthopedic Surgeon",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
      bio: "Expert in sports injuries and joint replacement surgeries."
    }
  ];

  return (
    <MainLayout>
      {/* Hero */}
      <section className="bg-slate-50 dark:bg-slate-900 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-slate-900 dark:text-white">About MediCare<span className="text-secondary">Plus</span></h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Founded in 1995, MediCarePlus has grown from a small clinic to a premier multi-specialty hospital. Our mission is to provide accessible, affordable, and high-quality healthcare to our community.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80" 
                alt="Hospital building" 
                className="rounded-3xl shadow-xl w-full object-cover h-[400px] border border-slate-100 dark:border-slate-800"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-heading font-bold mb-4 dark:text-white">Our Mission</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  To enhance the quality of life of our patients by providing comprehensive, high-quality medical care with compassion and personalized attention.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-heading font-bold mb-4 dark:text-white">Our Values</h2>
                <ul className="space-y-3">
                  {['Patient-Centered Care', 'Excellence & Innovation', 'Integrity & Transparency', 'Teamwork & Collaboration'].map((val) => (
                    <li key={val} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                      <CheckCircle2 className="text-secondary w-5 h-5" /> {val}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4 dark:text-white">Meet Our Specialists</h2>
            <p className="text-slate-600 dark:text-slate-400">Our team of experienced doctors is here to help you.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doc, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="mb-4 overflow-hidden rounded-2xl relative border border-slate-100 dark:border-slate-800">
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                  <img 
                    src={doc.image} 
                    alt={doc.name} 
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-bold dark:text-white">{doc.name}</h3>
                <p className="text-primary font-medium text-sm mb-2">{doc.role}</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{doc.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
