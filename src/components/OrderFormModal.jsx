import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { X, Send, CheckCircle2 } from 'lucide-react';

export default function OrderFormModal({ product, isOpen, onClose }) {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen || !product) return null;

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    // Using your provided credentials
    emailjs.sendForm(
      'service_jlnzgop', 
      'template_p9170mm', 
      form.current, 
      'V02WaCYB7gx5MRSM0'
    )
      .then((result) => {
          console.log(result.text);
          setSuccess(true);
          setLoading(false);
          
          // Clear form and close after 2 seconds on success
          setTimeout(() => {
            onClose();
            setSuccess(false);
            if (e.target) e.target.reset(); 
          }, 2000);
      }, (error) => {
          console.log(error.text);
          alert('Something went wrong. Please check your internet or contact us directly!');
          setLoading(false);
      });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 transition-all">
      <div className="relative w-full max-w-lg rounded-[2.5rem] bg-white p-6 md:p-10 shadow-2xl transition-all scale-100 border border-slate-100">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
        >
          <X size={24} />
        </button>

        {/* Header Section */}
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-black uppercase italic text-slate-950 leading-none">
            Place Order
          </h2>
          <div className="flex items-center gap-2 mt-2">
            <span className="h-1 w-8 bg-lime-400 rounded-full"></span>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">
              Mahedi Hasan Ltd • Instant Checkout
            </p>
          </div>
        </div>

        {success ? (
          <div className="py-12 flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
            <div className="bg-lime-100 p-6 rounded-full mb-6">
              <CheckCircle2 size={48} className="text-lime-600" />
            </div>
            <h3 className="text-2xl font-black uppercase italic text-slate-900">Order Received!</h3>
            <p className="text-slate-500 font-medium mt-2">
              We'll call you shortly to confirm delivery.
            </p>
          </div>
        ) : (
          <form ref={form} onSubmit={sendEmail} className="space-y-5">
            {/* Hidden Fields for the Email Template Variables */}
            <input type="hidden" name="product_name" value={product.name} />
            <input type="hidden" name="product_price" value={product.price} />
            <input type="hidden" name="product_url" value={window.location.href} />

            {/* Selected Product Preview Card */}
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="h-16 w-16 bg-white rounded-xl flex items-center justify-center p-2 shadow-sm">
                <img src={product.image} alt={product.name} className="h-full object-contain" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">You are ordering:</p>
                <p className="text-sm font-black text-slate-900 truncate max-w-[200px]">{product.name}</p>
                <p className="text-md font-black italic text-lime-600">{product.price} BDT</p>
              </div>
            </div>

            {/* Input Fields */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-[10px] uppercase font-black text-slate-900 ml-1 mb-1 block">Full Name *</label>
                <input 
                  type="text" 
                  name="user_name" 
                  required 
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-lime-400 focus:ring-4 focus:ring-lime-100 outline-none text-sm transition-all font-medium" 
                  placeholder="Enter your name" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-black text-slate-900 ml-1 mb-1 block">Phone Number *</label>
                <input 
                  type="tel" 
                  name="user_phone" 
                  required 
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-lime-400 focus:ring-4 focus:ring-lime-100 outline-none text-sm transition-all font-medium" 
                  placeholder="017XXXXXXXX" 
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-black text-slate-900 ml-1 mb-1 block">Delivery Address *</label>
                <textarea 
                  name="user_address" 
                  required 
                  rows="2" 
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-lime-400 focus:ring-4 focus:ring-lime-100 outline-none text-sm transition-all font-medium resize-none" 
                  placeholder="House, Road, Area, City"
                ></textarea>
              </div>

              <div>
                <label className="text-[10px] uppercase font-black text-slate-900 ml-1 mb-1 block">Notes (Optional)</label>
                <input 
                  type="text" 
                  name="message" 
                  className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-lime-400 focus:ring-4 focus:ring-lime-100 outline-none text-sm transition-all font-medium" 
                  placeholder="Special instructions..." 
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full h-16 mt-4 rounded-full bg-lime-400 text-black text-xs font-black uppercase italic tracking-[0.2em] transition-all hover:bg-black hover:text-white flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl active:scale-95"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </span>
              ) : (
                <>Confirm Order <Send size={18} /></>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}