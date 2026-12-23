import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ApiService } from './api.service';
import {
  AdminOrder,
  CustomerOrder,
  Product,
  RazorpayCheckoutResponse,
} from './models';
import { Language, shopCopy } from './translations';

type Screen = 'home' | 'admin-login' | 'admin' | 'customer-login' | 'customer';

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (response: RazorpayCheckoutResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open(): void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

const ADMIN_TOKEN = 'kundli-admin-token';
const CUSTOMER_TOKEN = 'kundli-customer-token';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly api = inject(ApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  readonly shopPhone = '9998960416';
  readonly shopWhatsApp = '919998960416';
  language: Language = this.getSavedLanguage();

  screen: Screen = 'home';
  products: Product[] = [];
  adminProducts: Product[] = [];
  adminOrders: AdminOrder[] = [];
  customerOrders: CustomerOrder[] = [];
  loadingProducts = false;
  submittingOrder = false;
  loadingAdmin = false;
  loadingCustomer = false;
  customerCodeSent = false;
  savingProduct = false;
  downloadingId = '';
  error = '';
  notice = '';
  selectedProductId: number | null = null;
  customerEmail = '';
  orderPublicId = '';
  editingProductId: number | null = null;
  uploadingPdfOrderId: number | null = null;
  deletingPdfOrderId: number | null = null;

  readonly dateToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
  readonly orderForm = {
    name: '',
    gender: '',
    dateOfBirth: '',
    timeOfBirth: '',
    birthCity: '',
    birthState: '',
    birthCountry: 'India',
    customerWhatsApp: '',
    customerEmail: '',
    consentGiven: false,
  };
  readonly customerLogin = { email: '', code: '' };
  readonly adminLogin = { username: '', password: '' };
  readonly productForm = {
    name: '',
    description: '',
    priceRupees: '',
    isActive: true,
  };

  ngOnInit(): void {
    document.documentElement.lang = this.language;
    const adminRoute = this.isAdminRoute();
    if (sessionStorage.getItem(ADMIN_TOKEN)) {
      this.screen = 'admin';
      this.loadAdminData();
    } else if (adminRoute) {
      sessionStorage.removeItem(CUSTOMER_TOKEN);
      this.screen = 'admin-login';
    } else if (sessionStorage.getItem(CUSTOMER_TOKEN)) {
      this.screen = 'customer';
      this.loadCustomerOrders();
    }
    this.loadProducts();
  }

  get selectedProduct(): Product | undefined {
    return this.products.find((product) => product.id === this.selectedProductId);
  }

  get copy() {
    return shopCopy[this.language];
  }

  setLanguage(language: Language): void {
    this.language = language;
    localStorage.setItem('bhalala-language', language);
    document.documentElement.lang = language;
  }

  get paidOrdersCount(): number {
    return this.adminOrders.filter((order) => order.paymentStatus === 'Paid').length;
  }

  get waitingDeliveryCount(): number {
    return this.adminOrders.filter(
      (order) => order.paymentStatus === 'Paid' && order.deliveryStatus !== 'Sent',
    ).length;
  }

  get activeProductsCount(): number {
    return this.adminProducts.filter((product) => product.isActive).length;
  }

  loadProducts(): void {
    this.loadingProducts = true;
    this.api.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.loadingProducts = false;
        if (!this.selectedProductId && products.length) {
          this.selectedProductId = products[0].id;
        }
        this.notifyView();
      },
      error: (error: unknown) => {
        this.loadingProducts = false;
        this.error = this.errorMessage(error, 'Could not load Kundli packages.');
        this.notifyView();
      },
    });
  }

  showHome(): void {
    this.clearMessages();
    this.navigateHomeUrl();
    this.screen = 'home';
  }

  showAdminLogin(): void {
    this.clearMessages();
    if (!this.isAdminRoute()) {
      window.history.pushState(null, '', this.adminPath);
    }
    this.screen = 'admin-login';
  }

  showCustomerLogin(): void {
    this.clearMessages();
    this.customerCodeSent = false;
    this.customerLogin.code = '';
    this.screen = 'customer-login';
  }

  async submitOrder(): Promise<void> {
    if (this.submittingOrder || !this.selectedProductId) {
      return;
    }
    this.clearMessages();
    this.submittingOrder = true;

    try {
      const created = await firstValueFrom(
        this.api.createOrder({
          ...this.orderForm,
          productId: this.selectedProductId,
          timeOfBirth: `${this.orderForm.timeOfBirth}:00`,
        }),
      );
      if (!window.Razorpay) {
        throw new Error('Razorpay checkout did not load. Refresh the page and try again.');
      }
      this.orderPublicId = created.publicId;
      this.customerEmail = this.orderForm.customerEmail.trim().toLowerCase();
      this.notifyView();
      const checkout = new window.Razorpay({
        key: created.razorpayKeyId,
        amount: created.amount,
        currency: created.currency,
        name: 'Jyoti Kundli',
        description: this.selectedProduct?.name ?? 'Personal Kundli',
        order_id: created.razorpayOrderId,
        prefill: {
          name: this.orderForm.name,
          email: this.orderForm.customerEmail,
          contact: this.orderForm.customerWhatsApp,
        },
        theme: { color: '#b77942' },
        handler: (response) => void this.confirmPayment(created.publicId, response),
        modal: {
          ondismiss: () => {
            this.submittingOrder = false;
            this.notifyView();
          },
        },
      });
      checkout.open();
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'We could not start checkout. Please try again.');
      this.submittingOrder = false;
      this.notifyView();
    }
  }

  private async confirmPayment(
    publicId: string,
    response: RazorpayCheckoutResponse,
  ): Promise<void> {
    this.notice = 'Payment received. Verifying securely…';
    this.notifyView();
    try {
      await firstValueFrom(this.api.verifyPayment(response));
      this.orderPublicId = publicId;
      this.notice = 'Your payment is confirmed. Save your order ID to check your Kundli delivery.';
    } catch (error: unknown) {
      this.error = `Payment was returned by Razorpay but could not be confirmed. Do not pay again. Contact support with order ID ${publicId}. ${this.errorMessage(error, 'Verification failed.')}`;
      this.orderPublicId = publicId;
    } finally {
      this.submittingOrder = false;
      this.notifyView();
    }
  }

  async requestCustomerCode(): Promise<void> {
    if (this.loadingCustomer) {
      return;
    }
    this.clearMessages();
    this.loadingCustomer = true;
    try {
      const result = await firstValueFrom(this.api.requestCustomerCode(this.customerLogin.email.trim()));
      this.customerCodeSent = true;
      this.notice = result.message;
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not send a sign-in code.');
    } finally {
      this.loadingCustomer = false;
      this.notifyView();
    }
  }

  async verifyCustomerCode(): Promise<void> {
    if (this.loadingCustomer) {
      return;
    }
    this.clearMessages();
    const code = this.customerLogin.code.trim();
    if (!/^\d{6}$/.test(code)) {
      this.error = 'Enter the six-digit verification code from your email.';
      return;
    }
    this.loadingCustomer = true;
    try {
      const result = await firstValueFrom(
        this.api.verifyCustomerCode(this.customerLogin.email.trim(), code),
      );
      sessionStorage.setItem(CUSTOMER_TOKEN, result.token);
      sessionStorage.removeItem(ADMIN_TOKEN);
      this.screen = 'customer';
      await this.fetchCustomerOrders();
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'The code is invalid or expired. Request a new one and try again.');
    } finally {
      this.loadingCustomer = false;
      this.notifyView();
    }
  }

  private loadCustomerOrders(): void {
    this.loadingCustomer = true;
    this.fetchCustomerOrders().finally(() => {
      this.loadingCustomer = false;
      this.notifyView();
    });
  }

  private async fetchCustomerOrders(): Promise<void> {
    try {
      this.customerOrders = await firstValueFrom(this.api.getCustomerOrders());
      this.error = '';
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not load your orders.');
      if (error instanceof HttpErrorResponse && error.status === 401) {
        sessionStorage.removeItem(CUSTOMER_TOKEN);
        this.screen = 'customer-login';
      }
    }
  }

  async downloadPdf(order: CustomerOrder): Promise<void> {
    this.clearMessages();
    this.downloadingId = order.publicId;
    try {
      const pdf = await firstValueFrom(this.api.downloadPdf(order.publicId));
      const url = URL.createObjectURL(pdf);
      const link = document.createElement('a');
      link.href = url;
      link.download = `kundli-${order.publicId.slice(0, 8)}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not download the Kundli PDF.');
    } finally {
      this.downloadingId = '';
      this.notifyView();
    }
  }

  async loginAdmin(): Promise<void> {
    if (this.loadingAdmin) {
      return;
    }
    this.clearMessages();
    this.loadingAdmin = true;
    try {
      const result = await firstValueFrom(
        this.api.adminLogin(this.adminLogin.username, this.adminLogin.password),
      );
      sessionStorage.setItem(ADMIN_TOKEN, result.token);
      sessionStorage.removeItem(CUSTOMER_TOKEN);
      this.adminLogin.password = '';
      this.screen = 'admin';
      await this.loadAdminDataAsync();
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Admin sign-in failed.');
    } finally {
      this.loadingAdmin = false;
      this.notifyView();
    }
  }

  private loadAdminData(): void {
    this.loadingAdmin = true;
    this.loadAdminDataAsync().finally(() => {
      this.loadingAdmin = false;
      this.notifyView();
    });
  }

  private async loadAdminDataAsync(): Promise<void> {
    try {
      const [orders, products] = await Promise.all([
        firstValueFrom(this.api.getAdminOrders()),
        firstValueFrom(this.api.getAdminProducts()),
      ]);
      this.adminOrders = orders;
      this.adminProducts = products;
      this.error = '';
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not load admin data.');
      if (error instanceof HttpErrorResponse && error.status === 401) {
        sessionStorage.removeItem(ADMIN_TOKEN);
        this.screen = 'admin-login';
      }
    } finally {
      this.notifyView();
    }
  }

  async saveProduct(): Promise<void> {
    const priceRupees = Number(this.productForm.priceRupees);
    if (!this.productForm.name.trim() || !Number.isFinite(priceRupees) || priceRupees <= 0) {
      this.error = 'Enter a package name and a valid price.';
      return;
    }
    this.clearMessages();
    this.savingProduct = true;
    const product = {
      name: this.productForm.name.trim(),
      description: this.productForm.description.trim() || null,
      pricePaise: Math.round(priceRupees * 100),
      isActive: this.productForm.isActive,
    };
    try {
      await firstValueFrom(this.api.saveProduct(product, this.editingProductId ?? undefined));
      this.notice = this.editingProductId ? 'Package updated.' : 'Package created.';
      this.resetProductForm();
      await this.loadAdminDataAsync();
      this.loadProducts();
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not save this package.');
    } finally {
      this.savingProduct = false;
      this.notifyView();
    }
  }

  editProduct(product: Product): void {
    this.clearMessages();
    this.editingProductId = product.id;
    this.productForm.name = product.name;
    this.productForm.description = product.description ?? '';
    this.productForm.priceRupees = (product.pricePaise / 100).toFixed(2);
    this.productForm.isActive = product.isActive;
  }

  async deleteProduct(product: Product): Promise<void> {
    if (!window.confirm(`Delete "${product.name}"? Packages used by orders cannot be deleted.`)) {
      return;
    }
    this.clearMessages();
    try {
      await firstValueFrom(this.api.deleteProduct(product.id));
      this.notice = 'Package deleted.';
      await this.loadAdminDataAsync();
      this.loadProducts();
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not delete this package. Try deactivating it instead.');
    } finally {
      this.notifyView();
    }
  }

  private resetProductForm(): void {
    this.editingProductId = null;
    this.productForm.name = '';
    this.productForm.description = '';
    this.productForm.priceRupees = '';
    this.productForm.isActive = true;
  }

  async onPdfSelected(order: AdminOrder, event: Event): Promise<void> {
    if (this.uploadingPdfOrderId !== null || this.deletingPdfOrderId !== null) {
      return;
    }
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    if (file.type !== 'application/pdf' || file.size > 20_000_000) {
      this.error = 'Choose a PDF file smaller than 20 MB.';
      input.value = '';
      this.notifyView();
      return;
    }
    this.clearMessages();
    this.uploadingPdfOrderId = order.id;
    try {
      await firstValueFrom(this.api.uploadPdf(order.id, file));
      this.notice = this.copy.pdfUploaded;
      await this.loadAdminDataAsync();
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not upload this PDF.');
    } finally {
      input.value = '';
      this.uploadingPdfOrderId = null;
      this.notifyView();
    }
  }

  async deletePdf(order: AdminOrder): Promise<void> {
    if (this.uploadingPdfOrderId !== null || this.deletingPdfOrderId !== null) {
      return;
    }
    if (!window.confirm(this.copy.deletePdfConfirm)) {
      return;
    }
    this.clearMessages();
    this.deletingPdfOrderId = order.id;
    try {
      await firstValueFrom(this.api.deletePdf(order.id));
      this.notice = this.copy.pdfDeleted;
      await this.loadAdminDataAsync();
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not delete this PDF.');
    } finally {
      this.deletingPdfOrderId = null;
      this.notifyView();
    }
  }

  async markSent(order: AdminOrder): Promise<void> {
    this.clearMessages();
    try {
      await firstValueFrom(this.api.markOrderSent(order.id));
      this.notice = `Order for ${order.name} marked as sent.`;
      await this.loadAdminDataAsync();
    } catch (error: unknown) {
      this.error = this.errorMessage(error, 'Could not update delivery status.');
    } finally {
      this.notifyView();
    }
  }

  logout(): void {
    sessionStorage.removeItem(ADMIN_TOKEN);
    sessionStorage.removeItem(CUSTOMER_TOKEN);
    this.adminOrders = [];
    this.customerOrders = [];
    this.clearMessages();
    this.navigateHomeUrl();
    this.screen = 'home';
  }

  formatPrice(paise: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  }

  formatDate(date: string): string {
    const locale = this.language === 'gu' ? 'gu-IN' : this.language === 'hi' ? 'hi-IN' : 'en-IN';
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(date));
  }

  formatStatus(status: string): string {
    switch (status) {
      case 'Paid':
        return this.copy.statusPaid;
      case 'Pending':
        return this.copy.statusPending;
      case 'Failed':
        return this.copy.statusFailed;
      case 'Sent':
        return this.copy.statusSent;
      default:
        return status;
    }
  }

  shortId(publicId: string): string {
    return publicId.slice(0, 8).toUpperCase();
  }

  async copyOrderId(publicId: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(publicId);
      this.notice = 'Full order ID copied.';
      this.error = '';
    } catch {
      this.error = 'Could not copy the order ID. Select and copy the full ID shown in the order row.';
    } finally {
      this.notifyView();
    }
  }

  private notifyView(): void {
    this.changeDetector.markForCheck();
  }

  private isAdminRoute(): boolean {
    return window.location.pathname.replace(/\/+$/, '') === this.adminPath;
  }

  private navigateHomeUrl(): void {
    if (this.isAdminRoute()) {
      window.history.replaceState(null, '', this.homePath);
    }
  }

  private get adminPath(): string {
    return new URL('admin', document.baseURI).pathname.replace(/\/+$/, '');
  }

  private get homePath(): string {
    return new URL('.', document.baseURI).pathname;
  }

  private getSavedLanguage(): Language {
    const saved = localStorage.getItem('bhalala-language');
    return saved === 'en' || saved === 'hi' ? saved : 'gu';
  }

  private clearMessages(): void {
    this.error = '';
    this.notice = '';
  }

  private errorMessage(error: unknown, fallback: string): string {
    if (error instanceof Error && error.name === 'TimeoutError') {
      return 'The API did not respond in time. Start the backend and try again.';
    }
    if (error instanceof HttpErrorResponse) {
      if (typeof error.error === 'string' && error.error.trim()) {
        return error.error;
      }
      if (error.status === 0) {
        return 'Could not reach the API. Start the backend and check its HTTPS certificate.';
      }
      if (error.status === 401) {
        return 'Those details are not valid, or your session has expired.';
      }
      return error.message || fallback;
    }
    return error instanceof Error ? error.message : fallback;
  }
}
