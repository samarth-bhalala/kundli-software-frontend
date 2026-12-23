# Bhalala Traders website

Gujarati-first storefront for Bhalala Traders, High Court Road, Bhavnagar, with service listings, online Kundli checkout, and customer/admin portals.

## Run locally

1. Start the API with its HTTPS profile from `KundliSoftware`:

   ```powershell
   dotnet run --launch-profile https
   ```

2. From this folder, install dependencies and start Angular:

   ```powershell
   npm install
   npm start
   ```

The Angular development server proxies `/api` to `https://localhost:7102`. Trust the local ASP.NET HTTPS development certificate if it has not already been trusted. Configure Razorpay in the backend for checkout to work.

Admins can sign in to create packages, review paid orders, and upload the Kundli PDF. Customers can place an order and later sign in with a one-time code sent to the email address used at checkout to check delivery or download the PDF. Configure the backend SMTP settings to send these codes.

For production, serve the frontend and API behind the same origin or configure an API reverse proxy for `/api`.
