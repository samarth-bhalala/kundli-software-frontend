export interface Product {
  id: number;
  name: string;
  description: string | null;
  pricePaise: number;
  isActive: boolean;
}

export interface AdminOrder {
  id: number;
  publicId: string;
  productId: number;
  name: string;
  gender: string;
  dateOfBirth: string;
  timeOfBirth: string;
  birthCity: string;
  birthState: string;
  birthCountry: string;
  customerWhatsApp: string;
  customerEmail: string;
  amount: number;
  razorpayPaymentId: string | null;
  paymentStatus: string;
  deliveryStatus: string;
  hasPdf: boolean;
  createdAt: string;
  paidAt: string | null;
}

export interface CustomerOrder {
  publicId: string;
  productId: number;
  amount: number;
  paymentStatus: string;
  deliveryStatus: string;
  pdfFileName: string | null;
  createdAt: string;
  paidAt: string | null;
}

export interface CreateOrderResponse {
  publicId: string;
  razorpayOrderId: string;
  razorpayKeyId: string;
  amount: number;
  currency: string;
}

export interface OrderStatus {
  paymentStatus: string;
}

export interface LoginResponse {
  token: string;
}

export interface CustomerLoginCodeResponse {
  message: string;
}

export interface RazorpayCheckoutResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}
