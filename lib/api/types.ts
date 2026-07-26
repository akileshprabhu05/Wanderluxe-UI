export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: "USER" | "ADMIN";
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

export type BookingItemType = "RESORT" | "DESTINATION" | "EXPERIENCE" | "CULTURE";

export interface BookingDetails {
  itemId: string;
  itemTitle: string;
  itemCategory: BookingItemType;
  image: string;
  startDate: string;
  endDate?: string;
  guests: number;
  selectedOption?: string; // Room type or ticket type
  pricePerUnit: number;
  tax: number;
  totalPrice: number;
}

export interface BookingRequest extends BookingDetails {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
}

export interface PaymentVerificationRequest {
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
}
