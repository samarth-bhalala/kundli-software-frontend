import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, timeout } from 'rxjs';
import {
  AdminOrder,
  CreateOrderResponse,
  CustomerLoginCodeResponse,
  CustomerOrder,
  LoginResponse,
  OrderStatus,
  Product,
  RazorpayCheckoutResponse,
} from './models';

declare global {
  interface Window {
    bhalalaAppConfig?: { apiBaseUrl?: string };
  }
}

const API = (window.bhalalaAppConfig?.apiBaseUrl || '/api').replace(/\/+$/, '');
const ADMIN_TOKEN = 'kundli-admin-token';
const CUSTOMER_TOKEN = 'kundli-customer-token';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API}/products`).pipe(timeout({ first: 12_000 }));
  }

  createOrder(order: {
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
    consentGiven: boolean;
  }): Observable<CreateOrderResponse> {
    return this.http.post<CreateOrderResponse>(`${API}/orders`, order);
  }

  getOrderStatus(publicId: string): Observable<OrderStatus> {
    return this.http.get<OrderStatus>(`${API}/orders/${publicId}/status`);
  }

  verifyPayment(payment: RazorpayCheckoutResponse): Observable<OrderStatus> {
    return this.http.post<OrderStatus>(`${API}/orders/verify`, {
      razorpayOrderId: payment.razorpay_order_id,
      razorpayPaymentId: payment.razorpay_payment_id,
      razorpaySignature: payment.razorpay_signature,
    });
  }

  adminLogin(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API}/admin/login`, { username, password });
  }

  getAdminOrders(): Observable<AdminOrder[]> {
    return this.http.get<AdminOrder[]>(`${API}/admin/orders`, {
      headers: this.authHeaders(ADMIN_TOKEN),
    });
  }

  getAdminProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API}/admin/products`, {
      headers: this.authHeaders(ADMIN_TOKEN),
    });
  }

  saveProduct(product: Omit<Product, 'id'>, id?: number): Observable<void> {
    const request = {
      name: product.name,
      description: product.description,
      pricePaise: product.pricePaise,
      isActive: product.isActive,
    };
    if (id === undefined) {
      return this.http.post<void>(`${API}/admin/products`, request, {
        headers: this.authHeaders(ADMIN_TOKEN),
      });
    }
    return this.http.put<void>(`${API}/admin/products/${id}`, request, {
      headers: this.authHeaders(ADMIN_TOKEN),
    });
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/admin/products/${id}`, {
      headers: this.authHeaders(ADMIN_TOKEN),
    });
  }

  uploadPdf(orderId: number, pdf: File): Observable<void> {
    const form = new FormData();
    form.append('pdf', pdf);
    return this.http.put<void>(`${API}/admin/orders/${orderId}/pdf`, form, {
      headers: this.authHeaders(ADMIN_TOKEN),
    });
  }

  deletePdf(orderId: number): Observable<void> {
    return this.http.delete<void>(`${API}/admin/orders/${orderId}/pdf`, {
      headers: this.authHeaders(ADMIN_TOKEN),
    });
  }

  markOrderSent(orderId: number): Observable<void> {
    return this.http.patch<void>(`${API}/admin/orders/${orderId}/sent`, {}, {
      headers: this.authHeaders(ADMIN_TOKEN),
    });
  }

  requestCustomerCode(email: string): Observable<CustomerLoginCodeResponse> {
    return this.http.post<CustomerLoginCodeResponse>(`${API}/customer/login`, { email });
  }

  verifyCustomerCode(email: string, code: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API}/customer/verify`, { email, code });
  }

  getCustomerOrders(): Observable<CustomerOrder[]> {
    return this.http.get<CustomerOrder[]>(`${API}/customer/orders`, {
      headers: this.authHeaders(CUSTOMER_TOKEN),
    });
  }

  downloadPdf(publicId: string): Observable<Blob> {
    return this.http.get(`${API}/customer/orders/${publicId}/pdf`, {
      headers: this.authHeaders(CUSTOMER_TOKEN),
      responseType: 'blob',
    });
  }

  private authHeaders(storageKey: string): HttpHeaders {
    const token = sessionStorage.getItem(storageKey);
    return new HttpHeaders(token ? { Authorization: `Bearer ${token}` } : {});
  }
}
