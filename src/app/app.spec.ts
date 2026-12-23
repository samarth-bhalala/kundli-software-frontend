import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ApiService } from './api.service';
import { App } from './app';
import { AdminOrder } from './models';

describe('App', () => {
  const apiStub = {
    getProducts: () => of([]),
    requestCustomerCode: () => of({ message: 'If an order matches this email, a sign-in code has been sent.' }),
    verifyCustomerCode: () => of({ token: 'test-token' }),
    getCustomerOrders: () =>
      of([
        {
          publicId: 'ad0e2854-bdd4-4ac6-b125-2d123683de63',
          productId: 1,
          amount: 150000,
          paymentStatus: 'Paid',
          deliveryStatus: 'Pending',
          pdfFileName: null,
          createdAt: '2026-12-23T00:00:00Z',
          paidAt: null,
        },
      ]),
  };

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    document.documentElement.lang = 'gu';
    window.history.replaceState(null, '', '/');
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: ApiService, useValue: apiStub }],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the customer welcome', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('સરકારી ફોર્મથી');
  });

  it('should leave the loading state and show orders after customer login', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.autoDetectChanges();
    const app = fixture.componentInstance;
    app.customerLogin.email = 'customer@example.com';
    app.customerLogin.code = '123456';

    await app.requestCustomerCode();
    await app.verifyCustomerCode();
    await fixture.whenStable();

    expect(app.loadingCustomer).toBe(false);
    expect(fixture.nativeElement.querySelector('.customer-order-card')).toBeTruthy();
  });

  it('should switch storefront language and expose the shop contact links', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.setLanguage('en');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(document.documentElement.lang).toBe('en');
    expect(compiled.querySelector('.shop-hero h1')?.textContent).toContain('From forms to');
    expect(compiled.querySelector<HTMLAnchorElement>('.shop-call-link')?.getAttribute('href'))
      .toBe('tel:+919998960416');
    expect(compiled.querySelector<HTMLAnchorElement>('.shop-wa-link')?.getAttribute('href'))
      .toBe('https://wa.me/919998960416');

    app.setLanguage('gu');
    localStorage.removeItem('bhalala-language');
  });

  it('should hide admin access on the storefront and open sign-in at /admin', () => {
    const homeFixture = TestBed.createComponent(App);
    homeFixture.detectChanges();
    expect(homeFixture.nativeElement.querySelector('.admin-link')).toBeNull();
    homeFixture.destroy();

    window.history.replaceState(null, '', '/admin');
    const adminFixture = TestBed.createComponent(App);
    adminFixture.detectChanges();

    expect(adminFixture.componentInstance.screen).toBe('admin-login');
    expect(adminFixture.nativeElement.querySelector('.auth-card')).toBeTruthy();

    adminFixture.destroy();
    window.history.replaceState(null, '', '/');
  });

  it('should offer replace and delete actions for an uploaded Kundli PDF', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.screen = 'admin';
    app.adminOrders = [
      {
        id: 1,
        publicId: 'ad0e2854-bdd4-4ac6-b125-2d123683de63',
        productId: 1,
        name: 'Test customer',
        gender: 'Other',
        dateOfBirth: '2000-01-01',
        timeOfBirth: '12:00:00',
        birthCity: 'Bhavnagar',
        birthState: 'Gujarat',
        birthCountry: 'India',
        customerWhatsApp: '9999999999',
        customerEmail: 'customer@example.com',
        amount: 150000,
        razorpayPaymentId: 'pay_test',
        paymentStatus: 'Paid',
        deliveryStatus: 'Sent',
        hasPdf: true,
        createdAt: '2026-12-23T00:00:00Z',
        paidAt: '2026-12-23T00:00:00Z',
      } satisfies AdminOrder,
    ];
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.pdf-action-stack .upload-button')?.textContent)
      .toContain('PDF બદલો');
    expect(compiled.querySelector('.delete-pdf-button')?.textContent)
      .toContain('PDF કાઢી નાખો');
  });
});
