import { MainLayout } from "@/layout/MainLayout";
import { Button } from "@/components/Button";
import { Link } from "wouter";
import { ArrowRight, HeartPulse, Activity, UserPlus, Clock, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <MainLayout>
      <section className="relative h-[85vh] flex items-center pt-20 overflow-hidden bg-slate-900">
        {/* Background Image with Dark Wash */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80" 
            alt="Modern Hospital Interior" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-blue-200 font-bold text-sm tracking-wide mb-6 border border-white/10 backdrop-blur-md">
                  Leading Healthcare Provider
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-tight text-white">
                  Your Health Is Our <br/>
                  <span className="text-blue-400">Top Priority</span>
                </h1>
                <p className="text-lg text-slate-200 leading-relaxed max-w-lg mt-6">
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
                  <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white border-primary">
                    Book Appointment <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/20 hover:bg-white/10 backdrop-blur-sm">
                    View Services
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-8 pt-4 text-sm font-semibold text-slate-300"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                  <span>Certified Doctors</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <span>24/7 Support</span>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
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
                className="absolute -bottom-6 -left-6 bg-slate-900/80 backdrop-blur-xl p-4 rounded-xl shadow-xl border border-white/10 flex items-center gap-4 max-w-xs"
              >
                <div className="bg-blue-500/20 p-3 rounded-full text-blue-400">
                  <UserPlus className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">5k+</p>
                  <p className="text-sm text-slate-400">Happy Patients</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-slate-900 dark:text-white">Why Choose MediCarePlus?</h2>
            <p className="text-slate-600 dark:text-slate-400">We are dedicated to providing the best medical and healthcare services to our patients.</p>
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
                className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 hover:border-primary/20 transition-all"
              >
                <div className="mb-6 bg-slate-50 dark:bg-slate-800 w-20 h-20 rounded-2xl flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
      <section className="py-24 bg-primary dark:bg-blue-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pattern-grid-lg"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Ready to prioritize your health?</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-10 text-lg">
            Schedule a consultation with our expert doctors today and take the first step towards a healthier life.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="text-primary hover:text-primary dark:bg-white dark:text-blue-600 dark:border-white">
              Book an Appointment
            </Button>
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}
