import { MainLayout } from "@/layout/MainLayout";
import { Button } from "@/components/Button";
import { Link } from "wouter";
import { ArrowRight, HeartPulse, Activity, UserPlus, Clock, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-20 lg:pt-20 lg:pb-32">
        <div className="absolute top-0 right-0 -z-10 opacity-10">
          <svg width="600" height="600" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#0EA5E9" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.3,82.2,22.9,71.1,34.8C60,46.7,49.1,56.9,37,63.5C24.9,70.1,11.6,73.1,-0.7,74.3C-13,75.5,-24.9,74.9,-36.2,69.5C-47.5,64.1,-58.2,53.9,-66.6,42.1C-75,30.3,-81.1,16.9,-80.6,3.8C-80.1,-9.3,-73,-22.1,-63.9,-33.3C-54.8,-44.5,-43.7,-54.1,-31.7,-62.5C-19.7,-70.9,-6.8,-78.1,7.2,-90.6L44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-primary font-bold text-sm tracking-wide mb-6 border border-blue-100">
                  Leading Healthcare Provider
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-tight text-slate-900">
                  Your Health Is Our <br/>
                  <span className="text-gradient">Top Priority</span>
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed max-w-lg mt-6">
                  Experience world-class healthcare with our team of expert doctors and state-of-the-art facilities. We provide comprehensive care for you and your family.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Book Appointment <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    View Services
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-8 pt-4 text-sm font-semibold text-slate-500"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-secondary" />
                  <span>Certified Doctors</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-secondary" />
                  <span>24/7 Support</span>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                {/* Hero Doctor Image */}
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Doctor with patient" 
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Floating Card */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-4 max-w-xs"
              >
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <UserPlus className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">5k+</p>
                  <p className="text-sm text-slate-500">Happy Patients</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Why Choose MediCarePlus?</h2>
            <p className="text-slate-600">We are dedicated to providing the best medical and healthcare services to our patients.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <HeartPulse className="w-10 h-10 text-primary" />,
                title: "Advanced Care",
                desc: "Using the latest technology for diagnosis and treatment."
              },
              {
                icon: <Activity className="w-10 h-10 text-secondary" />,
                title: "Expert Doctors",
                desc: "Highly qualified doctors with years of experience."
              },
              {
                icon: <Clock className="w-10 h-10 text-blue-500" />,
                title: "24/7 Emergency",
                desc: "Round-the-clock support for any medical emergencies."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-primary/20 transition-all"
              >
                <div className="mb-6 bg-slate-50 w-20 h-20 rounded-2xl flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pattern-grid-lg"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Ready to prioritize your health?</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-10 text-lg">
            Schedule a consultation with our expert doctors today and take the first step towards a healthier life.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="text-primary hover:text-primary">
              Book an Appointment
            </Button>
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}
