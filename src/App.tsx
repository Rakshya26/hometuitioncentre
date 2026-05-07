import React, { useState, useEffect, useContext, createContext } from 'react';
import { 
  Menu, X, BookOpen, GraduationCap, School, MapPin, 
  Clock, Users, Send, CheckCircle, FileText, PenTool, BrainCircuit,
  ArrowRight, LogIn
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FormContext = createContext({
  openParent: () => {},
  openTeacher: () => {},
});

const ParentFormModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-text-walnut/60 backdrop-blur-sm">
        <motion.div
           initial={{ opacity: 0, scale: 0.95, y: 10 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.95, y: 10 }}
           className="bg-bg-bone w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex justify-between items-center p-6 border-b border-bg-linen/50 shrink-0">
            <div>
              <h3 className="font-serif text-2xl text-text-walnut">Parent Registration</h3>
              <p className="text-sm text-text-walnut/60 mt-1">Find the perfect tutor for your child.</p>
            </div>
            <button onClick={onClose} className="p-2 text-text-walnut/50 hover:text-text-walnut hover:bg-bg-linen rounded-full transition-colors self-start">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto">
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Registration Sent!'); onClose(); }}>
              <div>
                <label className="block text-sm font-medium text-text-walnut/80 mb-1.5">Full Name</label>
                <input required type="text" placeholder="Enter your name" className="w-full px-4 py-3 rounded-xl border border-text-walnut/10 bg-white focus:outline-none focus:ring-2 focus:ring-accent-sage/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-walnut/80 mb-1.5">Phone Number</label>
                <input required type="tel" placeholder="98XXXXXXXX" className="w-full px-4 py-3 rounded-xl border border-text-walnut/10 bg-white focus:outline-none focus:ring-2 focus:ring-accent-sage/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-walnut/80 mb-1.5">Select Grade</label>
                <select className="w-full px-4 py-3 rounded-xl border border-text-walnut/10 bg-white focus:outline-none focus:ring-2 focus:ring-accent-sage/50 text-text-walnut">
                  <option>Grade 1-5</option>
                  <option>Grade 6-10</option>
                  <option>Class 11/12</option>
                  <option>Bachelor</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-walnut/80 mb-1.5">Preferred Teacher</label>
                <div className="flex gap-4 p-2">
                  <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="gender" className="text-accent-sage focus:ring-accent-sage" /> Male</label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="gender" className="text-accent-sage focus:ring-accent-sage" /> Female</label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="gender" defaultChecked className="text-accent-sage focus:ring-accent-sage" /> Any</label>
                </div>
              </div>
              <button type="submit" className="w-full bg-accent-sage hover:bg-accent-sage-dark text-white py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 mt-4">
                Submit Registration <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const TeacherLoginModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-text-walnut/60 backdrop-blur-sm">
        <motion.div
           initial={{ opacity: 0, scale: 0.95, y: 10 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.95, y: 10 }}
           className="bg-bg-bone w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="flex justify-between items-center p-6 border-b border-bg-linen/50">
            <div>
              <h3 className="font-serif text-2xl text-text-walnut">Teacher Login</h3>
              <p className="text-sm text-text-walnut/60 mt-1">Access your tutoring dashboard.</p>
            </div>
            <button onClick={onClose} className="p-2 text-text-walnut/50 hover:text-text-walnut hover:bg-bg-linen rounded-full transition-colors self-start">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6">
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Login Sent!'); onClose(); }}>
              <div>
                <label className="block text-sm font-medium text-text-walnut/80 mb-1.5">Email Address</label>
                <input required type="email" placeholder="teacher@homeinstitute.com" className="w-full px-4 py-3 rounded-xl border border-text-walnut/10 bg-white focus:outline-none focus:ring-2 focus:ring-accent-sage/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-walnut/80 mb-1.5">Password</label>
                <input required type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl border border-text-walnut/10 bg-white focus:outline-none focus:ring-2 focus:ring-accent-sage/50" />
              </div>
              <div className="flex justify-between items-center py-2 text-sm">
                <a href="#" className="text-text-walnut/70 hover:text-accent-terra transition-colors">Forgot Password?</a>
                <a href="#" className="text-accent-sage font-medium hover:text-accent-sage-dark transition-colors">Create Account</a>
              </div>
              <button type="submit" className="w-full bg-accent-sage hover:bg-accent-sage-dark text-white py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                Login <LogIn className="w-4 h-4 ml-1" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-bg-bone/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-semibold text-text-walnut italic">
          Home Tuition
        </a>
        
        <div className="hidden md:flex space-x-8 items-center">
          {['Home', 'About Us', 'Services', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-text-walnut/80 hover:text-accent-terra font-medium text-sm tracking-wide transition-colors">
              {item}
            </a>
          ))}
          <button onClick={() => useContext(FormContext).openParent()} className="bg-accent-sage text-white px-6 py-2.5 rounded-full font-medium hover:bg-accent-sage-dark transition-colors text-sm shadow-sm">
            Find a Tutor
          </button>
        </div>

        <button className="md:hidden text-text-walnut" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-bg-bone shadow-lg border-t border-bg-linen md:hidden flex flex-col p-6 space-y-4"
          >
            {['Home', 'About Us', 'Services', 'Contact'].map((item) => (
              <a key={item} onClick={() => setIsOpen(false)} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-text-walnut/90 font-medium text-lg hover:text-accent-terra">
                {item}
              </a>
            ))}
            <button onClick={() => { setIsOpen(false); useContext(FormContext).openParent(); }} className="bg-accent-sage text-white px-6 py-3 rounded-full font-medium mt-4 w-full text-center">
              Find a Tutor
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { openParent, openTeacher } = useContext(FormContext);
  return (
    <section id="home" className="relative overflow-hidden w-full min-h-[95vh] flex items-center bg-bg-linen pt-20">
      <div className="absolute top-0 right-0 w-full md:w-[60%] h-full bg-accent-sage z-0 transform origin-bottom-right md:-skew-x-12 md:translate-x-48 opacity-90 md:opacity-100" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           className="bg-bg-linen/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-8 md:p-0 rounded-3xl"
        >
          <div className="inline-block px-4 py-1.5 bg-accent-terra/10 text-accent-terra rounded-full text-sm font-semibold tracking-wider mb-6 uppercase">
            A New Standard in Education
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-text-walnut mb-6 leading-[1.1]">
            Where Young Minds <br />
            <span className="text-accent-terra italic">Bloom</span> into<br/> Champions.
          </h1>
          <p className="text-lg md:text-xl text-text-walnut/80 mb-10 max-w-md leading-relaxed">
            Connecting passionate educators with eager learners. We bring quality, tailored education to the comfort of your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={openParent} className="bg-accent-sage text-white px-8 py-4 rounded-full font-medium hover:bg-accent-sage-dark transition-all shadow-lg hover:shadow-xl text-center">
              Find a Tutor
            </button>
            <button onClick={openTeacher} className="bg-transparent border-2 border-text-walnut text-text-walnut px-8 py-4 rounded-full font-medium hover:bg-text-walnut hover:text-white transition-all text-center">
              Become a Tutor
            </button>
          </div>
        </motion.div>
        
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="hidden md:flex justify-end relative"
        >
          <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-accent-terra/20 rounded-full blur-3xl"></div>
          <img 
            src="https://images.unsplash.com/photo-1577896851231-70ef18a6df24?auto=format&fit=crop&q=80&w=800" 
            alt="Student holding books" 
            className="rounded-t-[10rem] rounded-b-3xl shadow-2xl w-full max-w-[28rem] object-cover aspect-[3/4] border-8 border-bg-bone/40" 
          />
        </motion.div>
      </div>
    </section>
  );
};

const InquiryCards = () => {
  const { openParent, openTeacher } = useContext(FormContext);
  return (
    <section className="py-20 md:py-10 bg-bg-linen px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 md:-mt-32 relative z-20">
          {[
            { title: "For Parents", icon: Users, desc: "Find expert home tutors dedicated to your child's holistic development." },
            { title: "For Teachers", icon: GraduationCap, desc: "Join our network of elite educators and shape the next generation." },
            { title: "For Schools", icon: School, desc: "Partner with us for specialized learning programs and support." }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-bg-bone p-10 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-black/5 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-accent-sage/10 rounded-full flex items-center justify-center mb-6">
                <item.icon className="w-10 h-10 text-accent-sage" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif mb-4 text-text-walnut">{item.title}</h3>
              <p className="text-text-walnut/70 mb-10 flex-grow leading-relaxed">{item.desc}</p>
              <button 
                onClick={() => {
                  if (item.title === 'For Parents') openParent();
                  else if (item.title === 'For Teachers') openTeacher();
                  else window.location.href = '#contact';
                }}
                className="w-full bg-accent-sage text-white py-3.5 rounded-full font-medium hover:bg-accent-sage-dark transition-colors"
               >
                {item.title === 'For Schools' ? 'Partner With Us' : 'Learn More'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedCourses = () => {
  const { openParent } = useContext(FormContext);
  return (
    <section className="py-32 bg-bg-bone px-6 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-text-walnut/10 to-transparent"></div>
      
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-text-walnut mb-6">Available Tuitions</h2>
          <p className="text-text-walnut/70 text-lg leading-relaxed">
            Curated educational opportunities designed to inspire, challenge, and elevate student understanding.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Advanced Mathematics", subject: "Grade 10", loc: "Baneshwor", age: "14-16 yrs", time: "5:00 PM" },
            { title: "Physics Fundamentals", subject: "Grade 12", loc: "Koteshwor", age: "16-18 yrs", time: "6:30 AM" },
            { title: "Creative Writing", subject: "Middle School", loc: "Patan", age: "10-14 yrs", time: "4:00 PM" }
          ].map((course, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5 }}
              className="bg-bg-linen rounded-3xl p-8 border border-black/5 shadow-sm flex flex-col relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-accent-sage opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="inline-block px-4 py-1.5 bg-accent-sage/10 text-accent-sage-dark text-xs font-bold uppercase tracking-wider rounded-full mb-6 self-start">
                {course.subject}
              </div>
              <h3 className="text-2xl font-serif text-text-walnut mb-8 pr-4">{course.title}</h3>
              
              <div className="space-y-4 mb-10 flex-grow">
                <div className="flex items-center text-text-walnut/70 font-medium">
                  <MapPin className="w-5 h-5 mr-4 text-accent-terra" strokeWidth={1.5} />
                  <span>{course.loc}</span>
                </div>
                <div className="flex items-center text-text-walnut/70 font-medium">
                  <Users className="w-5 h-5 mr-4 text-accent-terra" strokeWidth={1.5} />
                  <span>{course.age}</span>
                </div>
                <div className="flex items-center text-text-walnut/70 font-medium">
                  <Clock className="w-5 h-5 mr-4 text-accent-terra" strokeWidth={1.5} />
                  <span>{course.time}</span>
                </div>
              </div>
              
              <button onClick={openParent} className="w-full bg-accent-sage hover:bg-accent-sage-dark text-white py-4 rounded-2xl flex items-center justify-center gap-3 transition-colors font-medium">
                Apply Now <Send className="w-4 h-4 ml-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EducationalServices = () => {
  return (
    <section className="py-32 bg-bg-linen px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/3">
             <h2 className="text-4xl md:text-5xl font-serif text-text-walnut mb-8 leading-tight">Comprehensive<br/>Learning Support</h2>
             <p className="text-lg text-text-walnut/70 mb-10 leading-relaxed">
               We provide an ecosystem of resources to ensure every student reaches their full potential, bridging gaps with expert materials and guidance.
             </p>
             <button className="text-accent-terra font-semibold hover:text-text-walnut transition-colors flex items-center gap-2 group">
               View All Services 
               <span className="transform group-hover:translate-x-1 transition-transform" aria-hidden="true">&rarr;</span>
             </button>
          </div>
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6 w-full">
            {[
              { title: "Subject Notes", icon: FileText, desc: "Curated, comprehensive study materials tailored to syllabi." },
              { title: "Exam Preparation", icon: BrainCircuit, desc: "Strategic mock exams and highly focused revision sessions." },
              { title: "Practice Questions", icon: PenTool, desc: "Extensive categorized question banks for total mastery." },
              { title: "Mentorship", icon: BookOpen, desc: "One-on-one academic counseling and career guidance." }
            ].map((srv, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02 }}
                className="bg-bg-bone p-8 rounded-3xl border border-black/5 shadow-sm"
              >
                <div className="w-14 h-14 bg-bg-linen rounded-2xl flex items-center justify-center mb-6">
                    <srv.icon className="w-7 h-7 text-accent-terra" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif text-text-walnut mb-3">{srv.title}</h3>
                <p className="text-text-walnut/70 leading-relaxed">{srv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const MissionHistory = () => {
  return (
    <section id="about-us" className="py-32 bg-bg-bone px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-text-walnut mb-10">Our Mission & Story</h2>
            <div className="prose prose-lg text-text-walnut/80 mb-12">
              <p className="mb-6 leading-relaxed">
                Founded on the belief that genuine education happens through tailored connection, Home Tuition Institute began as a small collective of passionate educators who wanted to make a difference beyond the traditional classroom setting.
              </p>
              <p className="leading-relaxed">
                Today, we bridge the gap between distinct student needs and expert teaching, fostering environments where learning is an engaging, personalized journey rather than a one-size-fits-all obligation.
              </p>
            </div>
            
            <h3 className="text-2xl font-serif text-text-walnut mb-8 border-b border-text-walnut/10 pb-4 inline-block">Why Choose Us</h3>
            <ul className="space-y-6">
              {[
                  "Rigorous tutor selection and vetting process",
                  "Customized learning plans for individual strengths",
                  "Continuous progress monitoring and feedback",
                  "Secure, professional, and comfortable environment"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="bg-accent-sage/20 rounded-full p-1 mt-0.5">
                      <CheckCircle className="w-5 h-5 text-accent-sage-dark shrink-0" strokeWidth={2} />
                  </div>
                  <span className="text-text-walnut/80 text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative pl-8 md:pl-0 lg:ml-12 pt-12 lg:pt-0">
            <div className="absolute left-0 md:left-1/2 top-4 bottom-4 w-px bg-accent-sage/30"></div>
            <div className="space-y-16">
              {[
                { year: "2018", title: "The Foundation", desc: "Started with just 5 passionate educators committed to better learning." },
                { year: "2020", title: "Regional Expansion", desc: "Reached 500+ families across the Kathmandu region." },
                { year: "2023", title: "Digital Integration", desc: "Launched our comprehensive resource and tracking portal." },
                { year: "2026", title: "Excellence Recognized", desc: "Awarded 'Best Home Tuition Service' by EduTech." }
              ].map((item, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row md:items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="absolute left-[-37px] md:left-1/2 md:-ml-[8px] w-4 h-4 rounded-full bg-accent-sage border-[3px] border-bg-bone z-10 shadow-sm"></div>
                  <div className={`md:w-1/2 pl-8 md:pl-0 ${i % 2 === 0 ? 'md:text-left md:pl-12' : 'md:text-right md:pr-12'}`}>
                    <span className="text-accent-terra font-bold tracking-widest text-sm uppercase block mb-3">{item.year}</span>
                    <h4 className="text-2xl font-serif text-text-walnut mb-3">{item.title}</h4>
                    <p className="text-text-walnut/70 leading-relaxed text-sm md:text-base">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-32 bg-bg-linen px-6 relative overflow-hidden">
      {/* Decorative large circle */}
      <div className="absolute top-0 right-0 -mr-64 -mt-64 w-[40rem] h-[40rem] bg-accent-sage/5 rounded-full blur-3xl mix-blend-multiply pointer-events-none"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <h2 className="text-4xl md:text-5xl text-center font-serif text-text-walnut mb-24">Stories of Success</h2>
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {[
            { quote: "The tutors didn't just teach me formulas; they taught me how to think differently and confidently.", name: "Aarav S.", milestone: "A+ in Calculus", img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=150&h=150&fit=crop" },
            { quote: "I went from dreading literature to writing my own short stories within months of starting.", name: "Maya T.", milestone: "Top of Class '25", img: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&h=150&fit=crop" },
            { quote: "Their personalized approach addressed exactly where I struggled in complex physics problems.", name: "Rahul D.", milestone: "98% in Finals", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" }
          ].map((t, i) => (
            <div key={i} className="bg-bg-bone pb-10 px-8 rounded-[2.5rem] relative mt-12 text-center shadow-sm border border-black/5 flex flex-col items-center">
              <div className="relative -mt-12 mb-8 inline-block select-none pointer-events-none">
                <img src={t.img} alt={t.name} className="w-24 h-24 rounded-full object-cover border-4 border-bg-bone shadow-md" />
                <div className="absolute -bottom-3 -right-8 bg-accent-terra text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm filter drop-shadow-sm uppercase tracking-wider">
                  {t.milestone}
                </div>
              </div>
              <p className="font-serif italic text-text-walnut/80 text-xl leading-relaxed mb-10 flex-grow">"{t.quote}"</p>
              <h4 className="font-bold text-text-walnut tracking-widest text-sm uppercase opacity-80">— {t.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-text-walnut text-bg-linen pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-6xl grid md:grid-cols-4 gap-12 lg:gap-20">
        <div className="md:col-span-2">
          <h3 className="font-serif text-3xl mb-6 italic">Home Tuition Institute</h3>
          <p className="text-bg-linen/60 max-w-md leading-relaxed text-lg mb-8">
            Nurturing curiosity and academic excellence directly in the comfort of your home. Professional, earthy, and dedicated to growth.
          </p>
          <div className="flex gap-4">
             {/* Social placeholders */}
             {[1,2,3].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-sage transition-colors cursor-pointer">
                     <span className="w-4 h-4 bg-bg-linen/80 block rounded-sm"></span>
                 </div>
             ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-accent-sage">Quick Links</h4>
          <ul className="space-y-4 text-bg-linen/70 font-medium">
            <li><a href="#" className="hover:text-accent-terra transition-colors block">Home</a></li>
            <li><a href="#about-us" className="hover:text-accent-terra transition-colors block">About Us</a></li>
            <li><a href="#" className="hover:text-accent-terra transition-colors block">Vacancies</a></li>
            <li><a href="#contact" className="hover:text-accent-terra transition-colors block">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-accent-sage">Contact</h4>
          <ul className="space-y-4 text-bg-linen/70 font-medium">
            <li className="flex items-start gap-3">
               <MapPin className="w-5 h-5 shrink-0 opacity-50 relative top-0.5" />
               <span>123 Educational Blvd, Kathmandu, Nepal</span>
            </li>
            <li className="flex items-center gap-3">
               <PhoneIcon className="w-5 h-5 shrink-0 opacity-50" />
               <a href="tel:9764828999" className="hover:text-accent-terra transition-colors">9764828999</a>
            </li>
            <li className="flex items-center gap-3">
               <MailIcon className="w-5 h-5 shrink-0 opacity-50" />
               <a href="mailto:info@tuitionktm.com" className="hover:text-accent-terra transition-colors">info@tuitionktm.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto max-w-6xl mt-24 pt-8 border-t border-bg-linen/10 text-center text-bg-linen/40 text-sm font-medium tracking-wide">
        &copy; {new Date().getFullYear()} Home Tuition Kathmandu. All rights reserved. Designed with intention.
      </div>
    </footer>
  );
};

// Helper icons for footer
const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);
const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

export default function App() {
  const [parentModalOpen, setParentModalOpen] = useState(false);
  const [teacherModalOpen, setTeacherModalOpen] = useState(false);

  return (
    <FormContext.Provider value={{ 
      openParent: () => setParentModalOpen(true), 
      openTeacher: () => setTeacherModalOpen(true) 
    }}>
      <div className="font-sans text-text-walnut selection:bg-accent-sage selection:text-white scroll-smooth">
        <Navbar />
        <main>
          <Hero />
          <InquiryCards />
          <FeaturedCourses />
          <EducationalServices />
          <MissionHistory />
          <Testimonials />
        </main>
        <Footer />
        <ParentFormModal isOpen={parentModalOpen} onClose={() => setParentModalOpen(false)} />
        <TeacherLoginModal isOpen={teacherModalOpen} onClose={() => setTeacherModalOpen(false)} />
      </div>
    </FormContext.Provider>
  );
}

