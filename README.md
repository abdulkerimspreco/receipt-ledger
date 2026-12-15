# Receipt Ledger

Receipt Ledger is a personal expense tracker where you photograph a receipt and the app pre-fills the expense form with the merchant, date and total for you to review and apply. Each user has their own account and can browse, edit and categorize their spending by month.

## Run the Receipt Ledger app

```
npm install
npx expo start
```

The project uses Expo SDK 58, which matches the current Expo Go app. Scan the QR code with Expo Go on your phone, or press `i` for the iOS Simulator or `a` for Android.

## Features

- [x] Expense type and mock data
- [x] Expenses grid with receipt photos (mock data)
- [x] Expense details component
- [x] Summary header with count and total
- [x] Expense details screen
- [x] Tab navigation: Expenses, Stats, Settings
- [x] Filter by category and month
- [ ] Stats and Settings screen content
- [ ] Add and edit expenses with validation
- [ ] Delete expenses
- [ ] Shared state and saving data on the device
- [ ] Camera and photo library for receipts
- [ ] Sign up and log in, with each user's own data (Supabase)
- [ ] Scan a receipt to pre-fill the form
- [ ] Android build (APK) with app icon and splash screen

## Screenshots

![Home in light mode](docs/home-light.png)

![Home in dark mode](docs/home-dark.png)
