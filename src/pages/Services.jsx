// src/pages/Services.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Scissors } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionWrapper from '../components/SectionWrapper';
import ServiceCard from '../components/ServiceCard';
import AnimatedDivider from '../components/AnimatedDivider';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { getAllDocuments } from '../firebase/firestore-rest';
import { services as dummyServices } from '../data/dummyData';

const academyCourses = [
  { name: 'Basic Hair Cutting',    duration: '1 Month',  price: '₹15,000', level: 'Beginner' },
  { name: 'Advanced Colouring',    duration: '2 Months', price: '₹25,000', level: 'Intermediate' },
  { name: 'Bridal Specialist',     duration: '3 Months', price: '₹35,000', level: 'Advanced' },
  { name: 'Salon Management',      duration: '6 Months', price: '₹55,000', level: 'Professional' },
  { name: 'Complete Master Diploma',duration:'12 Months',price: '₹80,000', level: 'Master' },
];

const LEVEL_STYLE = {
  Master:       'bg-primary-900 text-white',
  Professional: 'bg-primary-100 text-primary-900',
  Advanced:     'bg-primary-50 text-primary-600',
  Intermediate: 'bg-primary-50 text-primary-500',
  Beginner:     'bg-primary-50 text-primary-400',
};

const whyUs = [
  { emoji: '🏆', title: 'Award-Winning Stylists', desc: 'Our team has won multiple state-level hairstyling competitions.' },
  { emoji: '🧴', title: 'Premium Products', desc: 'We use only L\'Oréal Professionnel, Kérastase and other top brands.' },
  { emoji: '🎓', title: 'Trained Professionals', desc: 'Every stylist holds professional certifications from recognised institutes.' },
  { emoji: '✨', title: 'Hygienic Environment', desc: 'Sterilised tools, fresh towels, and a spotless salon for every visit.' },
];

export default function Services() {
  useScrollAnimation();
  const [salonServices, setSalonServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const dbServices = await getAllDocuments('services');
        if (dbServices.length > 0) {
          setSalonServices(dbServices);
        } else {
          setSalonServices(dummyServices);
        }
      } catch (e) {
        setSalonServices(dummyServices);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <PageHeader
        label="Our Expertise"
        title="Premium Services"
        subtitle="From everyday styling to complete transformations — we offer the full spectrum of hair and beauty."
      />

      {/* Services Grid */}
      <SectionWrapper className="bg-white">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="section-label">Salon Services</p>
          <h2 className="section-title">Crafted for You</h2>
          <AnimatedDivider />
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary-900 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {salonServices.map((service, i) => (
              <div key={service.id} className="animate-on-scroll" style={{ transitionDelay: `${i * 0.1}s` }}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        )}
        
        <div className="text-center mt-10 animate-on-scroll">
          <Link to="/pricing" className="btn-outline inline-flex items-center gap-2">
            View Full Price List <ArrowRight size={14} />
          </Link>
        </div>
      </SectionWrapper>

      {/* Why Choose Us */}
      <SectionWrapper className="bg-white">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="section-label">Why Eminence</p>
          <h2 className="section-title">The Eminence Difference</h2>
          <AnimatedDivider />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {whyUs.map((item, i) => (
            <div key={item.title} className="text-center p-6 border border-primary-50 hover:border-primary-100 hover:bg-primary-50 transition-all duration-300 animate-on-scroll" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="text-4xl mb-4">{item.emoji}</div>
              <h3 className="font-display text-lg text-primary-900 mb-2">{item.title}</h3>
              <p className="font-sans text-sm text-primary-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Academy Section */}
      <SectionWrapper className="bg-primary-50">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="section-label">Education</p>
          <h2 className="font-display text-4xl md:text-5xl text-primary-900">Hair Academy Courses</h2>
          <AnimatedDivider />
          <p className="font-sans text-primary-500 text-lg max-w-xl mx-auto">
            Professional certification courses designed to transform passion into a thriving career.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            ['500+', 'Graduates'],
            ['12+', 'Years of Training'],
            ['95%', 'Job Placement'],
            ['EMI', 'Options Available'],
          ].map(([v, l]) => (
            <div key={l} className="bg-white border border-primary-100 p-5 text-center animate-on-scroll">
              <p className="font-display text-2xl text-primary-900 mb-1">{v}</p>
              <p className="font-sans text-xs text-primary-400 uppercase tracking-wider">{l}</p>
            </div>
          ))}
        </div>

        <div className="overflow-hidden border border-primary-100 bg-white animate-on-scroll">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary-100 bg-primary-50/50">
                <th className="text-left px-6 py-4 font-sans text-xs tracking-[0.25em] uppercase text-primary-900">Course</th>
                <th className="text-left px-6 py-4 font-sans text-xs tracking-[0.25em] uppercase text-primary-900 hidden md:table-cell">Duration</th>
                <th className="text-left px-6 py-4 font-sans text-xs tracking-[0.25em] uppercase text-primary-900 hidden sm:table-cell">Level</th>
                <th className="text-left px-6 py-4 font-sans text-xs tracking-[0.25em] uppercase text-primary-900">Fee</th>
              </tr>
            </thead>
            <tbody>
              {academyCourses.map((course, i) => (
                <tr key={i} className="border-b border-primary-50 hover:bg-primary-50 transition-colors duration-300 group">
                  <td className="px-6 py-5">
                    <p className="font-display text-base text-primary-900 group-hover:text-primary-800 transition-colors">{course.name}</p>
                  </td>
                  <td className="px-6 py-5 hidden md:table-cell">
                    <span className="font-sans text-sm text-primary-500">{course.duration}</span>
                  </td>
                  <td className="px-6 py-5 hidden sm:table-cell">
                    <span className={`font-sans text-xs px-3 py-1 font-bold ${LEVEL_STYLE[course.level] || ''}`}>
                      {course.level}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="font-display text-primary-900 font-bold">{course.price}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-10 animate-on-scroll">
          <Link to="/booking" className="btn-primary inline-flex items-center gap-2">
            Enroll Now <ArrowRight size={14} />
          </Link>
        </div>
      </SectionWrapper>

      {/* Process */}
      <SectionWrapper className="bg-white">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="section-label">How It Works</p>
          <h2 className="section-title">Your Journey With Us</h2>
          <AnimatedDivider />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-px bg-primary-100 hidden md:block" />
          {[
            { step: '01', title: 'Book Online', desc: 'Choose your service and select a date & time that works for you.' },
            { step: '02', title: 'Consultation', desc: 'Discuss your vision with our expert stylist before we begin.' },
            { step: '03', title: 'Transformation', desc: 'Sit back and relax while our artists work their magic.' },
            { step: '04', title: 'Reveal', desc: 'Leave looking and feeling your absolute best self.' },
          ].map((item, i) => (
            <div key={item.step} className="text-center group animate-on-scroll" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="w-16 h-16 border border-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:border-primary-900 group-hover:bg-primary-900 group-hover:text-white transition-all duration-300 relative z-10 bg-white">
                <span className="font-display text-lg text-primary-900 group-hover:text-white">{item.step}</span>
              </div>
              <h3 className="font-display text-xl text-primary-900 mb-2">{item.title}</h3>
              <p className="font-sans text-sm text-primary-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-on-scroll">
          <Link to="/booking" className="btn-primary inline-flex items-center gap-2">
            Book Your Appointment <ArrowRight size={14} />
          </Link>
        </div>
      </SectionWrapper>
    </div>
  );
}
