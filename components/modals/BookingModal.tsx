"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Users, ShieldCheck, CreditCard, Sparkles, CheckCircle2 } from "lucide-react";
import { useBookingStore } from "@/store/useBookingStore";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { toast } from "sonner";

export default function BookingModal() {
  const { isBookingModalOpen, activeBooking, closeBookingModal } = useBookingStore();

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isBookingModalOpen || !activeBooking) return null;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !guestPhone) {
      toast.error("Please fill in all contact details.");
      return;
    }

    setIsProcessing(true);

    // Simulate Payment Gateway (Razorpay API payload prep)
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      toast.success("Booking confirmed! Payment successful.");
    }, 1500);
  };

  const handleFinish = () => {
    setIsSuccess(false);
    closeBookingModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl my-8 p-6 sm:p-8"
        >
          <button
            onClick={closeBookingModal}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-[#666666] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {isSuccess ? (
            <div className="text-center py-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>
              <h3 className="text-3xl font-semibold text-[#0a0a0a] mb-2">
                Reservation Confirmed!
              </h3>
              <p className="text-[#666666] text-sm max-w-md mx-auto mb-6">
                Thank you, <span className="font-semibold text-[#0a0a0a]">{guestName}</span>. Your booking for{" "}
                <span className="font-semibold text-[#0a0a0a]">{activeBooking.itemTitle}</span> has been processed successfully.
              </p>
              <div className="p-4 rounded-2xl bg-[#f5f1ed] text-left text-xs space-y-1 mb-6 max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-[#666666]">Confirmation ID:</span>
                  <span className="font-mono font-bold">WLX-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Total Paid:</span>
                  <span className="font-bold text-[#0d3b66]">${activeBooking.totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Email sent to:</span>
                  <span>{guestEmail}</span>
                </div>
              </div>
              <button
                onClick={handleFinish}
                className="px-8 py-3 rounded-xl bg-[#0d3b66] text-white font-medium hover:bg-[#0d3b66]/90 transition-colors"
              >
                Return to Exploration
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 text-[#0d3b66] text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Instant Luxury Reservation</span>
              </div>
              <h2 className="text-2xl font-bold text-[#0a0a0a] mb-6">
                Complete Your Reservation
              </h2>

              {/* Item Card Header */}
              <div className="flex gap-4 p-4 rounded-2xl bg-[#f5f1ed] mb-6">
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <ImageWithFallback
                    src={activeBooking.image}
                    alt={activeBooking.itemTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#0d3b66]/10 text-[#0d3b66]">
                      {activeBooking.itemCategory}
                    </span>
                    <h3 className="font-semibold text-lg text-[#0a0a0a] line-clamp-1 mt-1">
                      {activeBooking.itemTitle}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-[#666666]">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{activeBooking.startDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>{activeBooking.guests} Guests</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handlePayment} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-[#666666] mb-1 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full px-4 py-2.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#666666] mb-1 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="eleanor@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-[#666666] mb-1 block">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#666666] mb-1 block">
                      Special Requests (Optional)
                    </label>
                    <input
                      type="text"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Airport transfer, quiet room..."
                      className="w-full px-4 py-2.5 rounded-xl border border-black/10 text-sm outline-none focus:border-[#0d3b66]"
                    />
                  </div>
                </div>

                {/* Price Calculation Summary */}
                <div className="p-4 rounded-2xl border border-black/10 space-y-2 text-sm pt-4">
                  <div className="flex justify-between text-[#666666]">
                    <span>Rate / Night or Unit</span>
                    <span>${activeBooking.pricePerUnit}</span>
                  </div>
                  <div className="flex justify-between text-[#666666]">
                    <span>Taxes & Service Fees (12%)</span>
                    <span>${activeBooking.tax}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-[#0a0a0a] pt-2 border-t border-black/5">
                    <span>Total Amount Payable</span>
                    <span className="text-[#0d3b66]">${activeBooking.totalPrice}</span>
                  </div>
                </div>

                {/* Payment Guarantee Notice */}
                <div className="flex items-center gap-2 text-xs text-[#666666]">
                  <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                  <span>256-Bit SSL Encrypted Razorpay Checkout</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  disabled={isProcessing}
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#f4a261] to-[#e76f51] text-white font-medium flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 disabled:opacity-50"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>
                    {isProcessing ? "Processing Security Checkout..." : `Pay $${activeBooking.totalPrice} with Razorpay`}
                  </span>
                </motion.button>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
