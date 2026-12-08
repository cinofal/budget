# Budget Bulanan

A monthly budget app for your phone. Log income and spending in a few taps, compare it with your budget, track bank balances, savings goals, and investments. It works offline, and all data stays on your phone. There is no account and no server.

The app's interface is in Indonesian. This guide uses the on-screen labels in **bold** so you can find them.

Contents

1. [Install](#1-install)
2. [First run](#2-first-run)
3. [Logging transactions](#3-logging-transactions)
4. [Budget](#4-budget)
5. [Accounts and balances](#5-accounts-and-balances)
6. [Savings: emergency fund, investments, goals](#6-savings-emergency-fund-investments-goals)
7. [Recap](#7-recap)
8. [Investments](#8-investments)
9. [Backup, restore, moving phones](#9-backup-restore-moving-phones)
10. [Troubleshooting](#10-troubleshooting)
11. [Hosting and updating](#11-hosting-and-updating)

---

## 1. Install

| | Android | iPhone |
|---|---|---|
| Browser | Chrome | Safari (not Chrome, not the WhatsApp/Instagram browser) |
| Steps | **⋮** → **Instal aplikasi** (or **Tambahkan ke layar utama**) | **Share** → **Add to Home Screen** → keep *Open as Web App* on → **Add** |

Always open the app from the home-screen icon. Data saved from the icon is separate from data saved in a normal browser tab, so using both splits your records.

---

## 2. First run

A six-screen tutorial runs once: quick text logging, the quick-action buttons, the "safe to spend" number, account balances, savings goals, and where your data lives. Replay it from **Rekap** → **Lihat tutorial lagi**.

Then two setup steps:

1. **Net salary and payday.** Type your take-home pay (`7500000`, `7.500.000` and `7,5jt` all work) and the day of the month you get paid. **Lanjut** builds a 50/30/20 budget you can edit. **Isi sendiri** starts empty. **Pulihkan** restores a backup file.
2. **Where your money is now** (optional). Name your main account (where salary lands), an emergency-fund account, and an investment account. For each, enter the current balance from your bank app and any monthly admin fee. **+ Tambah rekening lain** adds more accounts. **Lewati** skips this step.

Everything can be changed later.

---

## 3. Logging transactions

### Quick text

Type into **Ketik cepat** on the home screen and press the arrow:

| You type | Logged as |
|---|---|
| `makan siang 25rb qris` | Rp25,000 · Makan · QRIS |
| `kopi 20rb tf bca` | Rp20,000 · Transfer BCA |
| `pulsa 50rb bri` | Rp50,000 · Transfer BRI · from account BRI |
| `gaji 7,5jt` | Income Rp7,500,000 · Gaji |

- Amount units: `rb`, `ribu`, `k`, `jt`, `juta`, or a plain number.
- Payment words it recognizes: `qris`, `tunai`/`cash`, `gopay`, `ovo`, `dana`, `shopeepay`, `debit`, `cc`, `paylater`, and bank names. A bank that matches one of your accounts also sets the account.
- `gaji`, `bonus`, `thr`, `terima` mark it as income.
- The entry form always opens first so you can check it before saving.

### The + button or quick actions

The blue **+** button, or **Pengeluaran** / **Pemasukan** under the balance card, opens the entry form:

1. Enter the amount on the keypad.
2. Tap a category.
3. Optional: note, date (**Hari ini**, **Kemarin**, **Tanggal lain**), payment method.
4. With **Transfer bank**, pick the bank and the transfer fee (none, Rp2,500 BI-FAST, Rp6,500, or custom). The fee is saved as a separate "Biaya admin bank" expense.
5. **Dari rekening** / **Masuk ke rekening**: which account the money leaves or enters. **Tidak dicatat** keeps balances unchanged.
6. **Simpan** to save. Close without saving with **×**, **Batal**, a tap outside the form, or the phone's Back button.

Tap any transaction in the list to edit or delete it.

### Reading the home screen

- **Balance card**: budget left this period, a bar for how much is used, **Aman dipakai** (what you can spend per day until payday and stay within the Needs + Wants budget), and income, spending, and net for the period.
- **Quick actions**: Pengeluaran, Pemasukan, Gajian (jumps to the payday transfer list), Target (new savings goal).
- **Peringatan**: the two most important warnings; tap to see the rest.
- **Per kelompok**: Needs, Wants, Savings against their budgets.
- **Saldo rekening**: current balance of each account. Tap one to update it.
- **Tabungan**: emergency fund progress, investment total, savings goals.
- Use **‹ ›** at the top to switch periods.

---

## 4. Budget

Open the **Anggaran** tab.

### Plans

**Rencana sekarang** is the active plan. **Rencana nanti** is a draft for later, for example after a raise. Open the draft and tap **Pakai** to make it active.

### Summary card

| Field | Meaning |
|---|---|
| Penerimaan bersih | Net income: salary items minus deductions |
| Dialokasikan | Total of all budget lines |
| Belum dialokasikan | Unallocated. Red means the budget exceeds income |
| Gajian tiap tanggal | Payday. Sets the budget period (see below). Empty = calendar month |
| Target dana darurat | Emergency-fund target, in months of Needs spending. Default 6 |
| Peringatan saat terpakai | When to warn about a budget line. Default 90% |

### Income and budget lines

- **Pemasukan**: salary, allowances, and a deductions line (BPJS, tax) that is subtracted.
- Budget lines are grouped as Needs (**Kebutuhan**, guideline max 50%), Wants (**Keinginan**, max 30%), and Savings (**Tabungan**, min 20%). Each group header shows its share of income.
- Tap a number or name to edit it. **+ Tambah pos …** adds a line. **⋯** moves a line to another group, assigns it to an account, or deletes it.
- A line's name is also the category used when logging. Renaming "Makan" means old transactions under "Makan" no longer count toward it, so rename at the start of a period.

### Budget period and payday

With payday on the 25th, the "December" period runs 25 Nov – 24 Dec. The range shows next to the month name. Daily allowance, Recap, and CSV export all follow the period. A salary logged 1–3 days early (payday on a weekend) still counts in the new period, as long as its category is **Gaji**. During the first days of a period, the home screen reminds you to log your salary and split it across accounts.

### Warnings

After saving an expense, a notice appears when a line passes the warning threshold or goes over budget. The home screen lists:

- lines nearly used up or over budget (one-off bills such as rent are not flagged just for being paid),
- Needs or Wants over budget,
- spending in categories that have no budget line,
- accounts with a negative balance,
- today's spending above the daily allowance,
- money taken from the emergency fund.

### When your salary goes up

Change **Gaji pokok** under Pemasukan. Other lines stay the same, so the increase lands in **Belum dialokasikan**, which the goal calculator uses automatically. If the raise starts next month, prepare it in **Rencana nanti** and tap **Pakai** on payday.

---

## 5. Accounts and balances

The app does not connect to any bank. You enter balances by hand once; after that the app keeps them up to date from what you log.

### Set up accounts

At the bottom of the Anggaran tab, under **Pembagian gaji**:

- **Atur rekening** creates your main, emergency-fund, and investment accounts, with balances and monthly admin fees.
- **+ Tambah rekening** adds another account (an e-wallet works too) and opens its settings.
- **⋯** on an account: rename, set the balance, monthly admin fee and its date, which budget lines it pays, its role (receives salary, receives unallocated money), and its savings function (emergency fund, investment, or regular).

### Keep balances in sync

1. Open your bank app, read the balance, then in this app tap the account → enter the amount → **Samakan**.
2. From then on, every transaction with **Dari rekening** / **Masuk ke rekening** set changes that balance. Transactions dated before the sync day are ignored, since the bank balance already includes them.
3. Sync again whenever the numbers drift (interest, fees, something you forgot to log).

Account balance is not the same as income and spending. The balance is what is in the bank now. Income and spending are this period's cash flow from what you logged. Entering a balance is not income.

If you start mid-month with no income logged, the home screen offers to use your account balances as the period's starting money (**Saldo awal**). Delete that entry later if you prefer to log your salary instead.

### Payday transfers

Under **Saat gajian**, the app lists how much to move to each account based on which budget lines each account pays. After making the transfers in your bank app, tap **Sudah ditransfer semua** to move the balances in the app. **Batalkan** undoes it. **Salin daftar transfer** copies the list.

### Bank admin fees

Monthly fees are logged automatically on their date as a "Biaya admin bank" expense from that account. A "Biaya admin bank" line is added to Needs. Deleting one of these entries does not bring it back.

---

## 6. Savings: emergency fund, investments, goals

### Savings card

Shown on the home screen and in Recap:

- **Emergency fund**: balance of the emergency-fund account against the target (months × monthly Needs budget), and how many months it covers.
- **Investments**: cash in the investment account plus the value of holdings in the Investasi tab.
- **Goals**: progress of each savings goal.

### Deposits move between accounts

Logging an expense in a savings line ("Dana darurat", "Investasi", or a "Target: …" line) from your main account lowers the main account and raises the savings account it belongs to. If you already used **Sudah ditransfer semua** on payday, do not log those monthly deposits again, or they count twice.

### Emergency fund used

Spending taken from the emergency-fund account triggers a notice, a home-screen warning, and an **Isi ulang** (top up) button on the savings card. The button opens a deposit for the amount used; once saved, the reminder clears.

### Savings goals

**Anggaran** → **Target tabungan** → **+ Tambah target**, or the **Target** quick action.

1. Pick a type: HP (phone), Motor, Mobil (car), Rumah (house), Sepeda (bike), Liburan (holiday), Lainnya (other). Defaults per type:

   | Type | Payment | Price increase / year | Savings return / year |
   |---|---|---|---|
   | Phone, bike | Cash | 0% | 0% |
   | Motorbike, car, house | 20% down payment | 3.5% | 4% |
   | Holiday | Cash | 3.5% | 0% |

   3.5% is the top of Bank Indonesia's 2026–2027 inflation target range (2.5% ± 1%). 4% is roughly what money-market funds returned over the past year. All values can be changed.
2. Enter today's price. Short forms work: `8jt`, `250jt`, `1,5m`, `2 miliar`.
3. Enter a deadline in months, or leave it empty to see the fastest option.
4. Choose where the money comes from:
   - **Tanpa potong**: unallocated money only.
   - **Ideal**: unallocated money plus 50% of each Wants line. Needs and the emergency fund are untouched.
   - **Ngebut**: all Wants lines plus 10% of food.
   - **Sesuai target**: the smallest cuts that meet the deadline.
   - Or set cuts per line (Wants 25/50/100%, food at most 20%).
5. **Simpan target**. The cuts are taken from those budget lines and a "Target: …" savings line is created.

Progress counts transactions in the goal's line and payday transfers. Deleting a goal returns the cuts to their lines.

These are estimates, not financial advice.

---

## 7. Recap

The **Rekap** tab, for the period selected at the top.

- **Saldo rekening** and **Tabungan**, as on the home screen.
- **Porsi 50/30/20**: actual split of logged income into Needs, Wants, and Savings (unspent money counts as Savings).
- **Per kategori**: each line with used, budget, and remaining. "Cepat habis" marks lines being used up faster than the period is passing.
- **Per rekening**: spending (and income) per account.
- **Per metode bayar**: spending per payment method, with transfers split by bank.
- **Data & cadangan**: backup, restore, CSV export, app version.
- **Atur ulang**: reset the budget (keeps transactions) or delete all data.

---

## 8. Investments

**Investasi** tab → **+**.

| Field | Notes |
|---|---|
| Jenis | Beli (buy), Jual (sell), Dividen, Kupon/bunga |
| Instrumen | Saham (stocks), Reksa dana (mutual fund), Emas (gold), Lainnya |
| Kode / nama | `BBCA`, a fund name, `EMAS ANTAM`. Use the exact same name each time; holdings are grouped by it |
| Jumlah | Stocks in lots (1 lot = 100 shares), funds in units, gold in grams. Decimals with a comma: `0,5` |
| Nilai transaksi | Total rupiah paid or received, including fees |
| Rekening | Buying lowers this account's balance; selling, dividends, and coupons raise it |

Enter **Harga sekarang** (current price per share, per unit, or per gram) for each holding to see value and profit/loss. Prices do not update automatically.

---

## 9. Backup, restore, moving phones

Data lives only on your phone. It is lost if you uninstall the app, clear browser data, reset or replace the phone, or (on iPhone) leave the app unopened for several weeks.

- **Cadangkan ke Drive / WA**: opens the share sheet; save the `budget-cadangan-DATE.json` file to Google Drive, iCloud Drive, or send it to yourself on WhatsApp. If the share sheet does not appear, the file downloads instead. The home screen reminds you after 7 days without a backup.
- **Unduh file**: downloads the same backup file.
- **Pulihkan**: pick a backup file. This replaces all data on this phone.
- **Unduh CSV** / **Salin CSV**: transactions for Excel or Google Sheets.

### PIN lock

Optional. **Rekap** → **Keamanan** → **Aktifkan**, type a 6-digit PIN twice. From then on the app asks for it when opened, and again after it has been in the background for the time you pick (immediately, 1 minute or 5 minutes). **Ganti PIN** and **Matikan** are in the same card; both ask for the current PIN.

- Five wrong tries lock the keypad for 30 seconds.
- The PIN itself is not stored, only a salted SHA-256 hash of it.
- **Lupa PIN?** on the lock screen wipes all data on this phone. Restore a backup afterwards. There is no other way back in.
- This is a screen lock, not encryption. Your data and backup files are still plain JSON. Keep backups somewhere private.

To move to a new phone (Android or iPhone, either direction): back up on the old phone, install the app on the new one, then **Pulihkan** from the welcome screen or Recap. **Cara pindah ke HP baru** in Recap walks through it.

---

## 10. Troubleshooting

**"Install app" / "Add to Home Screen" is missing.** Open the link directly in Chrome (Android) or Safari (iPhone), not inside WhatsApp or Instagram. On iPhone, scroll to the bottom of the share sheet → **Edit Actions** → add **Add to Home Screen**.

**My data is gone.** Make sure you opened the app from the same home-screen icon as before, not a browser tab. If it really was cleared, restore your last backup.

**The app looks the same after an update.** Close it completely, open it while online, then close and open once more. The version is shown at the bottom of **Rekap** → **Data & cadangan**.

**A form will not close.** Tap **×** at its top right, **Batal**, or the phone's Back button.

**A budget line ignores old transactions.** The line was probably renamed. Rename it back, or edit the old transactions' category.

**Dates show as month/day on iPhone.** Settings → General → Language & Region → Region: Indonesia.

**Can I use it on phone and laptop?** Yes, but the two do not sync. Pick one device for logging; move data with a backup file.

---

## 11. Hosting and updating

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `manifest.json` | Name, icon, colors, full-screen mode |
| `sw.js` | Service worker for offline use |
| `icons/` | App icons |

`index.html` contains no personal data. Each user's budget starts empty and lives on their own phone, so the files are safe in a public repository.

**GitHub Pages**: create a repository, upload the files (the contents, not the folder), then Settings → Pages → branch `main`, folder `/ (root)`. The site appears at `https://<username>.github.io/<repo>/` after a minute or two.

**Netlify Drop**: drag the folder onto app.netlify.com/drop for an instant link.

**Updating**: replace `index.html`, raise the version in `sw.js` (`const VERSI = 'budget-v15'` → `'budget-v16'`), and upload both. Users keep their data. A new version reaches phones the next time the app is opened online.

**Android APK (optional)**: paste the site URL into pwabuilder.com → Package for stores → Android. Data in the APK is separate from the browser version; move it with a backup file.

**App Store (optional)**: not required, since Safari installs the app for free. Publishing needs an Apple Developer account (USD 99/year), a Mac with Xcode, and a wrapper such as PWABuilder or Capacitor, followed by Apple review.
