import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import heroImage from '../assets/images/regenerated_image_1778401317030.png';
import {
  CheckCircle2, Star, ShieldCheck, Phone, Mail, MapPin, 
  Send, MessageCircle, FileText, Navigation, Check, Plus, Minus,
  Award, Heart, RefreshCcw, Car
} from 'lucide-react';

const steps = [
  { num: '01', title: 'Assessment Booking', text: 'Contact us to arrange an initial assessment lesson.', color: 'bg-orange-50' },
  { num: '02', title: 'Tailored Plan', text: 'We evaluate your skills and create a custom learning plan.', color: 'bg-yellow-50' },
  { num: '03', title: 'Practical Lessons', text: 'Build real-world confidence on South Auckland roads.', color: 'bg-orange-50' },
  { num: '04', title: 'NZTA Test Success', text: 'Pass your restricted or full licence test with ease.', color: 'bg-yellow-50' },
];

const packages = [
  {
    title: 'Learner Starter',
    price: '75',
    period: 'per lesson',
    best: false,
    color: 'bg-slate-50',
    features: ['Beginner basics', 'Dashboard orientation', 'Low-speed control', 'Intersection basics', 'Pick-up & Drop-off'],
  },
  {
    title: 'Restricted Prep',
    price: '345',
    period: '5 lesson bundle',
    best: true,
    color: 'bg-orange-500',
    features: ['Practical test mock run', 'Parallel parking mastery', 'High-speed motorway entry', 'Hazard identification', 'NZTA route familiarisation'],
  },
  {
    title: 'Full Licence Final',
    price: '145',
    period: '2 lessons + prep',
    best: false,
    color: 'bg-slate-50',
    features: ['Advanced hazard detection', 'Error correction', 'Test strategy', 'Confidence boost', 'South Auckland area focus'],
  },
];

const faqs = [
  { q: 'How long are individual lessons?', a: 'Standard driving lessons are 60 minutes long. We can also arrange 90-minute or 2-hour back-to-back sessions if requested for intensive training.' },
  { q: 'What car do you use for training?', a: 'We use modern, late-model hatchbacks equipped with dual-brake controls for maximum safety. Both automatic and manual vehicles are available.' },
  { q: 'How do I prepare for my NZTA practical test?', a: 'We recommend at least one "Mock Test" lesson where we take you through actual NZTA test routes in South Auckland and grade you based on official criteria.' },
  { q: 'Do you cater for nervous drivers?', a: 'Yes! We specialize in nervous beginners. Our instructor is trained to be calm, patient, and build your confidence step-by-step.' },
  { q: 'What is your cancellation policy?', a: 'We require 24 hours notice for cancellations. This allows us to offer the slot to another student. Late cancellations may incur a fee.' },
  { q: 'Can I hire your car for my driving test?', a: 'Yes, car hire for the practical test is available for regular students. This includes a warm-up lesson before the test.' },
  { q: 'Do you offer pickup and drop-off?', a: 'Absolutely. We offer pickup and drop-off within our service area (Manukau, Papatoetoe, Flat Bush, etc.) at no extra cost.' },
];

const reviews = [
  { name: 'Sophie R.', rating: 5, date: '2 weeks ago', text: 'RTNZ Driving School made learning to drive so enjoyable! My instructor was incredibly patient and thorough. I passed my test with confidence thanks to them.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150' },
  { name: 'Liam T.', rating: 5, date: '1 month ago', text: 'Fantastic experience with RTNZ. The lessons were well-structured, and I felt completely prepared for my practical test. A definite 5-star driving school!', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150' },
  { name: 'Amrit Kaur', rating: 5, date: '3 months ago', text: 'I couldn’t have asked for a better driving school. My instructor was professional, friendly, and always went the extra mile. I’m now a confident driver!', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150' },
];

const specialPrograms = [
  { title: 'Nervous Drivers', icon: Heart, desc: 'We take things slow. Patient guidance to build confidence at your own pace.' },
  { title: 'Overseas Conversions', icon: RefreshCcw, desc: 'Adapting your skills to New Zealand road rules and driving culture.' },
  { title: 'Defensive Driving', icon: ShieldCheck, desc: 'Essential skills to handle unexpected hazards and tricky Kiwi weather.' },
];

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('sending');
    const formData = new FormData(e.currentTarget);
    
    // Customize subject
    const selectedSubject = formData.get('subject_selection');
    if (selectedSubject) {
      formData.set('subject', `Inquiry - ${selectedSubject}`);
      formData.delete('subject_selection');
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setFormState('success');
      } else {
        console.error("Form submission failed", data);
        setFormState('idle');
      }
    } catch (err) {
      console.error("Error submitting form", err);
      setFormState('idle');
    }
  };

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section id="home" className="relative pt-12 pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Happy Student Driver"
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 pt-8">
            {/* Text Side */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-white"
            >
              <div className="inline-block bg-white/10 text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-widest uppercase mb-6 border border-white/20 backdrop-blur-sm">
                South Auckland's #1 Choice
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">
                GET DRIVING <br className="hidden md:block"/>
                <span className="text-orange-500 drop-shadow-md">WITH CONFIDENCE</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 font-medium mb-10 max-w-xl leading-relaxed">
                Don't let nerves hold you back. With our patient instruction, receive tailored learning and get on the road safely in New Zealand.
              </p>
              
              <ul className="space-y-4 mb-10 text-white font-bold tracking-wide">
                <li className="flex items-center"><CheckCircle2 className="w-6 h-6 text-orange-500 mr-3" /> NZTA Approved Instruction</li>
                <li className="flex items-center"><CheckCircle2 className="w-6 h-6 text-orange-500 mr-3" /> Dedicated Dual-Control Vehicles</li>
                <li className="flex items-center"><CheckCircle2 className="w-6 h-6 text-orange-500 mr-3" /> Flexible Weekend & Evening Lessons</li>
              </ul>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-orange-500 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-center shadow-xl hover:bg-orange-600 transition-all hover:scale-105 border border-orange-400">
                  Book A Lesson
                </a>
                <a href="#pricing" className="bg-white/10 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-center hover:bg-white/20 transition-all border border-white/30 backdrop-blur-sm">
                  View Pricing
                </a>
              </div>
            </motion.div>
            
            {/* Image Side */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 relative w-full"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white/20">
                <img 
                  src={heroImage} 
                  alt="Student driving" 
                  className="w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-md p-4 pr-6 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/20">
                <div className="bg-white rounded-full p-2 shadow-sm shrink-0">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-black text-slate-800 text-lg leading-none">4.9</span>
                    <div className="flex text-orange-500">
                       <Star className="w-4 h-4 fill-current"/>
                       <Star className="w-4 h-4 fill-current"/>
                       <Star className="w-4 h-4 fill-current"/>
                       <Star className="w-4 h-4 fill-current"/>
                       <Star className="w-4 h-4 fill-current"/>
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Based on 145 reviews</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES BOX (Overlapping Hero) */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
             <div className="md:pr-8 md:border-r border-slate-100 flex md:flex-col items-center md:items-start gap-4">
               <div className="bg-green-100 p-3 rounded-xl"><ShieldCheck className="w-8 h-8 text-green-500" /></div>
               <div>
                 <h4 className="font-black text-slate-800 uppercase tracking-widest text-sm mb-1">Patience & Safety</h4>
                 <p className="text-sm text-slate-500 font-medium">We ensure a smooth and stress-free experience by tailoring every lesson to your pace.</p>
               </div>
             </div>
             <div className="md:px-4 md:border-r border-slate-100 flex md:flex-col items-center md:items-start gap-4">
               <div className="bg-orange-100 p-3 rounded-xl"><Award className="w-8 h-8 text-orange-500" /></div>
               <div>
                 <h4 className="font-black text-slate-800 uppercase tracking-widest text-sm mb-1">Fast and Reliable</h4>
                 <p className="text-sm text-slate-500 font-medium">Streamlined procedures to build your confidence effectively without delays.</p>
               </div>
             </div>
             <div className="md:pl-4 flex md:flex-col items-center md:items-start gap-4">
               <div className="bg-blue-50 p-3 rounded-xl"><Phone className="w-8 h-8 text-blue-500" /></div>
               <div>
                 <h4 className="font-black text-slate-800 uppercase tracking-widest text-sm mb-1">Quick Support</h4>
                 <p className="text-sm text-slate-500 font-medium">Our dedicated team is ready to guide you at every step of your licensing journey.</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECION (#about) */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 w-full"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                  alt="Instructor" 
                  className="rounded-3xl shadow-xl w-full object-cover aspect-square md:aspect-auto"
                />
                <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white p-6 rounded-3xl shadow-2xl">
                  <div className="text-4xl font-black mb-1">20+</div>
                  <div className="font-bold text-sm tracking-widest uppercase">Years Exp.</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-8"
            >
              <h2 className="text-orange-500 font-black tracking-widest uppercase text-sm">About RTNZ</h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight">
                Searching for a Solution? <br/>
                We Provide <span className="text-orange-500">Prominent Service.</span>
              </h3>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                Led by Head Instructor David Smith, we take pride in simplifying your driving journey. As your trusted partner, we provide swift and efficient services to ensure you master New Zealand road rules. Navigating South Auckland roads has never been easier — drive confidently with us.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
                  <ShieldCheck className="w-8 h-8 text-orange-500 flex-shrink-0" />
                  <div>
                    <h4 className="font-black text-slate-800 text-sm uppercase mb-1">Fully Certified</h4>
                    <p className="text-xs text-slate-500 font-semibold">NZTA Approved instruction</p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
                  <CheckCircle2 className="w-8 h-8 text-orange-500 flex-shrink-0" />
                  <div>
                    <h4 className="font-black text-slate-800 text-sm uppercase mb-1">High Pass Rate</h4>
                    <p className="text-xs text-slate-500 font-semibold">Consistently great results</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. STEPS (#steps) */}
      <section id="steps" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-orange-500 font-black tracking-widest uppercase text-sm mb-4">Our Winning Process</h2>
            <h3 className="text-4xl font-black text-slate-800">Steps To Get Your Licence</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`${step.color} p-8 rounded-[2rem] border border-orange-100 flex flex-col items-start relative overflow-hidden group`}
              >
                <div className="text-5xl font-black text-slate-200 absolute -top-4 -right-4 transition-transform group-hover:scale-110">
                  {step.num}
                </div>
                <div className="bg-white px-4 py-1.5 rounded-full text-orange-600 font-black mb-6 shadow-sm z-10 box-border text-sm">
                  {step.num}
                </div>
                <h4 className="text-xl font-black text-slate-800 mb-3 z-10">{step.title}</h4>
                <p className="text-slate-600 font-medium z-10 leading-relaxed text-sm">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRICING (#pricing) */}
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-orange-500 font-black tracking-widest uppercase text-sm mb-4">Pricing</h2>
          <h3 className="text-4xl font-black text-slate-800 mb-6">Choose Your Package</h3>
          <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto mb-16">
             All formats are covered by our flexible scheduling and pass guarantee commitment. Select the package that fits your stage.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`rounded-[2rem] overflow-hidden text-left flex flex-col ${pkg.best ? 'shadow-2xl scale-100 lg:scale-105 z-10 border-4 border-orange-500' : 'bg-white shadow-xl border border-slate-100'}`}
              >
                {/* Header */}
                <div className={`${pkg.color} p-8 ${pkg.best ? 'text-white' : 'text-slate-800'} relative`}>
                  {pkg.best && (
                    <div className="absolute top-4 right-4 bg-white text-orange-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                       Popular
                    </div>
                  )}
                  <h4 className="text-2xl font-black mb-2">{pkg.title}</h4>
                  <div className="flex items-end mb-2">
                    <span className="text-5xl font-black">${pkg.price}</span>
                    <span className={`ml-2 font-bold mb-1 ${pkg.best ? 'text-orange-100' : 'text-slate-500'}`}>NZD</span>
                  </div>
                  <div className={`text-sm font-bold uppercase tracking-wider ${pkg.best ? 'text-orange-100' : 'text-slate-500'}`}>
                    {pkg.period}
                  </div>
                </div>
                
                {/* Body */}
                <div className="bg-white p-8 flex-1 flex flex-col">
                  <ul className="space-y-4 mb-8 flex-1">
                    {pkg.features.map(feat => (
                      <li key={feat} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-3 shrink-0" />
                        <span className="text-slate-600 font-medium text-sm leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className={`block w-full text-center py-4 rounded-xl font-black uppercase tracking-widest transition-all ${pkg.best ? 'bg-slate-800 text-white hover:bg-slate-900 shadow-md' : 'bg-orange-100 text-orange-700 hover:bg-orange-200'}`}>
                    Select Package
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Special Needs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left">
            {specialPrograms.map((prog, i) => (
              <div key={prog.title} className="bg-white p-6 rounded-2xl border border-slate-100 flex gap-4">
                 <div className="bg-orange-50 p-3 rounded-xl h-fit">
                    <prog.icon className="w-6 h-6 text-orange-500" />
                 </div>
                 <div>
                    <h5 className="font-black text-slate-800 mb-1">{prog.title}</h5>
                    <p className="text-xs font-medium text-slate-500 leading-relaxed">{prog.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS (#testimonials) */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-orange-500 font-black tracking-widest uppercase text-sm mb-4">Student Stories</h2>
          <h3 className="text-4xl font-black text-slate-800 mb-16">Trusted Excellence</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((row, i) => (
              <motion.div
                key={row.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 text-left"
              >
                <div className="flex text-yellow-400 mb-6">
                  {[...Array(row.rating)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-slate-600 font-medium italic leading-relaxed mb-8">"{row.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={row.avatar} alt={row.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-black text-slate-800">{row.name}</div>
                    <div className="text-xs font-bold text-slate-400 uppercase">{row.date}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ (#faq) */}
      <section id="faq" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-orange-500 font-black tracking-widest uppercase text-sm mb-4">Knowledge Base</h2>
            <h3 className="text-4xl font-black text-slate-800">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border text-left border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between focus:outline-none"
                >
                  <span className="text-left font-black text-slate-800 uppercase tracking-wide text-sm pr-4">
                    {faq.q}
                  </span>
                  <div className={`shrink-0 p-1.5 rounded-full ${openFaqIndex === i ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {openFaqIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaqIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                        <p className="text-slate-600 font-medium leading-relaxed text-sm">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT (#contact) */}
      <section id="contact" className="py-24 bg-white border-t border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 bg-slate-50 p-6 sm:p-10 rounded-[3rem] border border-slate-200 w-full relative">
            
            {/* Left Connect Box */}
            <div className="flex-1 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-[2rem] p-10 text-white shadow-xl relative overflow-hidden shrink-0 lg:max-w-sm">
               <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                 <Send className="w-40 h-40" />
               </div>
               
               <h3 className="text-3xl font-black mb-2 relative z-10">Let's Connect With Us</h3>
               <p className="text-white/90 font-medium mb-12 text-sm leading-relaxed relative z-10">
                 Got a question about our instruction? Ready to book? We're here to guide you through the process.
               </p>

               <div className="space-y-8 relative z-10">
                 <div className="flex items-start gap-4">
                   <div className="bg-white/20 p-3 rounded-xl"><Phone className="w-5 h-5 text-white" /></div>
                   <div>
                     <div className="text-xs font-black uppercase tracking-widest text-orange-200 mb-1">Phone Number</div>
                     <div className="font-bold">+64 224 300 100</div>
                   </div>
                 </div>
                 <div className="flex items-start gap-4">
                   <div className="bg-white/20 p-3 rounded-xl"><MessageCircle className="w-5 h-5 text-white" /></div>
                   <div>
                     <div className="text-xs font-black uppercase tracking-widest text-orange-200 mb-1">Text Message</div>
                     <div className="font-bold">+64 224 300 100</div>
                   </div>
                 </div>
                 <div className="flex items-start gap-4">
                   <div className="bg-white/20 p-3 rounded-xl"><MapPin className="w-5 h-5 text-white" /></div>
                   <div>
                     <div className="text-xs font-black uppercase tracking-widest text-orange-200 mb-1">Service Area</div>
                     <div className="font-bold leading-tight text-sm">South Auckland<br/>(Manukau, Flat Bush, Papakura)</div>
                   </div>
                 </div>
                 <div className="flex items-start gap-4">
                   <div className="bg-white/20 p-3 rounded-xl"><Mail className="w-5 h-5 text-white" /></div>
                   <div>
                     <div className="text-xs font-black uppercase tracking-widest text-orange-200 mb-1">Contact Info</div>
                     <div className="font-bold">info@rtnz.nz</div>
                   </div>
                 </div>
               </div>
            </div>

            {/* Right Form Box */}
            <div className="flex-[2] bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col justify-center">
              <h3 className="text-3xl font-black text-slate-800 mb-8">Let's Send Us a Message Below</h3>
              
              {formState === 'success' ? (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h4 className="text-3xl font-black text-slate-800 mb-3">Form submitted successfully</h4>
                  <p className="text-lg text-slate-600 font-medium">Thank you! We will be in touch with you soon!</p>
                  <button onClick={() => setFormState('idle')} className="mt-8 text-orange-500 font-black uppercase tracking-widest text-sm hover:text-orange-600 transition-colors">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <input type="hidden" name="access_key" value="c74aee77-b711-4249-82c8-7bebebfb05e8" />
                  <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Your Name *</label>
                       <input required name="name" type="text" className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-sm font-medium outline-none" placeholder="First Last" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Your Email *</label>
                       <input required name="email" type="email" className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-sm font-medium outline-none" placeholder="email@address.com" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Phone Number *</label>
                       <input required name="phone" type="tel" pattern="^(?:\+?64|0)[2-9]\d{7,9}$" title="Please enter a valid NZ phone number (e.g., 021 123 4567 or +64 21 123 4567)" className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-sm font-medium outline-none" placeholder="e.g. 021 123 4567" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Subject *</label>
                       <select required name="subject_selection" className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-sm font-medium outline-none text-slate-600">
                         <option value="General Enquiry">General Enquiry</option>
                         <option value="Book Learner Lesson">Book Learner Lesson</option>
                         <option value="Restricted Test Prep">Restricted Test Prep</option>
                         <option value="Full Licence Final">Full Licence Final</option>
                       </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Your Message *</label>
                     <textarea required name="message" rows={4} className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-sm font-medium outline-none resize-none" placeholder="Tell us about your driving goals..." />
                  </div>
                  
                  <div className="pt-2 flex justify-end">
                    <button 
                      type="submit" 
                      disabled={formState === 'sending'}
                      className="bg-orange-500 text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-orange-500/30 hover:bg-orange-600 active:scale-95 transition-all outline-none disabled:opacity-50"
                    >
                      {formState === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>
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
