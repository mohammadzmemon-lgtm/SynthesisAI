
import React from 'react';

interface BookingProps {
  isEditMode: boolean;
}

const Booking: React.FC<BookingProps> = ({ isEditMode }) => {
  const calendlyUrl = "https://calendly.com/mohammadzmemon/demo-call?hide_landing_page_details=1&hide_gdpr_banner=1&background_color=050505&text_color=ffffff&primary_color=06b6d4"; 

  return (
    <section id="booking-section" className="py-24 px-6 flex justify-center">
      <div className="card-bg p-10 md:p-14 rounded-[2.5rem] max-w-5xl w-full border-white/5 relative group overflow-hidden">
        <div className="relative grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5">
            <div className="text-cyan-500 font-extrabold text-xl mb-8 tracking-tighter uppercase italic">S-AI.</div>
            <h2 
              contentEditable={isEditMode}
              suppressContentEditableWarning
              className="text-4xl md:text-5xl font-extrabold mb-10 uppercase italic leading-tight text-white tracking-tighter"
            >
              SYNTHESIS REVIEW
            </h2>
            <div className="space-y-5 mb-10">
              <p className="text-gray-500 flex items-center gap-5 text-[10px] font-bold uppercase tracking-[0.2em]">
                <span className="w-6 h-6 flex items-center justify-center bg-white/5 rounded-lg text-cyan-400">⏱</span> 
                30 MIN ALIGNMENT CALL
              </p>
              <p className="text-gray-500 flex items-center gap-5 text-[10px] font-bold uppercase tracking-[0.2em]">
                <span className="w-6 h-6 flex items-center justify-center bg-white/5 rounded-lg text-cyan-400">📅</span> 
                INSTANT SCHEDULING
              </p>
            </div>
            <p 
              contentEditable={isEditMode}
              suppressContentEditableWarning
              className="text-gray-500 leading-relaxed text-[13px] max-w-sm mb-10 font-medium"
            >
              Consult with our architects to map out your customized automation roadmap. Select an available slot on the calendar to book your free demo.
            </p>
            
            <div className="hidden lg:block pt-8 border-t border-white/5">
               <p className="text-gray-800 text-[8px] uppercase tracking-[0.5em] font-bold italic">SECURE CONNECTION // AUTHENTIC SYNTHESIS</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#050505] rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl min-h-[580px] relative">
             <iframe
               src={calendlyUrl}
               width="100%"
               height="100%"
               frameBorder="0"
               title="Select a Date & Time"
               className="absolute inset-0 w-full h-full"
             ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Booking;
