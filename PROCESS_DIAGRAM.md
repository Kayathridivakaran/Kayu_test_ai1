# Kayu Magic Cookies - Business Process Diagrams

## 1. CUSTOMER JOURNEY FLOW

### High-Level Overview
```
┌─────────────────────────────────────────────────────────────┐
│                   CUSTOMER AWARENESS PHASE                  │
│  Marketing touch points: Social Media, Ads, PR, Referrals   │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    WEBSITE VISIT & EXPLORATION              │
│ - Landing page with product showcase                        │
│ - Browse product catalog                                    │
│ - Read detailed product info (nutrition, benefits)          │
│ - Check customer reviews & testimonials                    │
└─────────────────────────────────────────────────────────────┘
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
            NO INTEREST          INTERESTED
                    ↓                   ↓
            [Exit/Remarketing]   [Continue]
                                     ↓
┌─────────────────────────────────────────────────────────────┐
│                    SHOPPING PHASE                           │
│ - Add products to cart                                     │
│ - Adjust quantities                                        │
│ - Review total price                                       │
└─────────────────────────────────────────────────────────────┘
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
        CONTINUE TO CHECKOUT    ABANDON CART
                    ↓                   ↓
                [Proceed]         [Email Reminder
                                   After 24h]
┌─────────────────────────────────────────────────────────────┐
│                   CHECKOUT PHASE                            │
│ Step 1: Enter shipping address & contact info              │
│ Step 2: Review order summary                               │
│ Step 3: Enter payment details (mock)                       │
│ Step 4: Review & Confirm order                             │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                  PAYMENT PROCESSING                         │
│ - Validate form data                                       │
│ - Process mock payment (2-second delay)                    │
│ - Generate Order ID                                        │
│ - Create invoice                                           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│               ORDER CONFIRMATION                            │
│ - Display order details                                    │
│ - Show order ID & estimated delivery                       │
│ - Send confirmation email                                  │
│ - Update inventory system                                  │
└─────────────────────────────────────────────────────────────┘
                         ↓ ↓ ↓
                 [Trigger Backend]
                 Fulfillment Process
```

---

## 2. BACKEND OPERATIONS FLOW

### Order Fulfillment Process

```
┌──────────────────────┐
│ ORDER RECEIVED       │
│ (Email notification  │
│  to fulfillment)     │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ PICK ITEMS           │
│ From warehouse       │
│ - Check availability │
│ - Pull products      │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ QUALITY CHECK        │
│ - Inspect packaging  │
│ - Check expiry       │
│ - Verify quantity    │
└──────────┬───────────┘
           ↓
    ┌──────┴──────┐
    ↓             ↓
[PASS]         [FAIL]
    ↓             ↓
[Continue]    [Replace &
               Recheck]
    ↓
┌──────────────────────┐
│ PACK ITEMS           │
│ - Use branded boxes  │
│ - Add thank you note │
│ - Include promo      │
│ - Seal securely      │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ GENERATE SHIPPING    │
│ LABEL                │
│ - Order ID           │
│ - Shipping address   │
│ - Barcode tracking   │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ HANDOFF TO COURIER   │
│ - Scan package       │
│ - Update tracking    │
│ - Send tracking SMS  │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ IN TRANSIT           │
│ - Courier updates    │
│ - Real-time tracking │
│ - 2-4 business days  │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ DELIVERY             │
│ - Delivered to       │
│   customer           │
│ - Signature/OTP      │
│ - Send delivery SMS  │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ POST-DELIVERY        │
│ - Follow-up email    │
│ - Request review     │
│ - Offer loyalty pts  │
└──────────┬───────────┘
           ↓
    ┌──────┴──────┐
    ↓             ↓
[SATISFIED]   [ISSUE]
    ↓             ↓
    ↓      ┌──────┴────────┐
    ↓      ↓               ↓
    ↓   [Quality]    [Delivery
    ↓    [Complaint]  [Issue]
    ↓      ↓               ↓
    ↓   [Replace/     [Refund/
    ↓    [Refund]      Reship]
    ↓      ↓               ↓
    ↓      └────────┬──────┘
    ↓             ↓
    └─────────────┴─────────┐
                  ↓
          [RESOLUTION]
                  ↓
          [CLOSE TICKET]
```

---

## 3. PRODUCTION & INVENTORY FLOW

### Monthly Production Cycle

```
MONTH START
    ↓
┌─────────────────────────────────┐
│ DEMAND FORECASTING              │
│ - Analyze last 3 months sales   │
│ - Check seasonal trends         │
│ - Review inventory levels       │
│ - Project monthly demand        │
└─────────────┬───────────────────┘
              ↓
┌─────────────────────────────────┐
│ PRODUCTION PLANNING             │
│ - Plan production schedule      │
│ - Allocate by product variety   │
│ - Buffer for safety stock       │
└─────────────┬───────────────────┘
              ↓
┌─────────────────────────────────┐
│ INGREDIENT PROCUREMENT          │
│ - Order from suppliers          │
│ - Verify organic certification  │
│ - Inspect upon delivery         │
│ - Store appropriately           │
└─────────────┬───────────────────┘
              ↓
┌─────────────────────────────────┐
│ MANUFACTURING (WEEK 1-2)        │
│ - Partner bakery production     │
│ - Monitor quality in real-time  │
│ - Conduct in-process checks     │
│ - Test batches                  │
└─────────────┬───────────────────┘
              ↓
┌─────────────────────────────────┐
│ PACKAGING (WEEK 2-3)            │
│ - Box/label production          │
│ - Pack finished cookies         │
│ - Affix labels with info        │
│ - Quality assurance check       │
└─────────────┬───────────────────┘
              ↓
┌─────────────────────────────────┐
│ INVENTORY STORAGE (WEEK 3-4)    │
│ - Receive at warehouse          │
│ - Do final QA                   │
│ - Update inventory system       │
│ - Categorize by product         │
│ - Ready for fulfillment         │
└─────────────┬───────────────────┘
              ↓
        [MONTH END]
        [Inventory
         Report]
              ↓
    ┌─────────┴──────────┐
    ↓                    ↓
[EXCESS]              [LOW STOCK]
[Stock]               [Alert]
[Adjust              [Increase
 Next Month]          Next Month]

Continuous Cycle →→→→→→→→→→→→→→→→→
```

---

## 4. MARKETING & SALES FUNNEL

### Customer Acquisition Funnel

```
┌──────────────────────────────────────────────────┐
│ AWARENESS (Top of Funnel)                        │
│ Traffic: 10,000 visitors/month (Target)          │
│ Sources:                                         │
│  - Social Media (30%)                           │
│  - Google Ads (30%)                             │
│  - Organic Search (20%)                         │
│  - Referrals/PR (20%)                           │
└──────────────┬───────────────────────────────────┘
               ↓ (25% Click-through)
┌──────────────────────────────────────────────────┐
│ INTEREST (Middle of Funnel)                      │
│ Product Page Visitors: 2,500/month               │
│ Actions:                                         │
│  - View product details                         │
│  - Read reviews                                 │
│  - Check nutrition info                         │
└──────────────┬───────────────────────────────────┘
               ↓ (30% Add to Cart)
┌──────────────────────────────────────────────────┐
│ CONSIDERATION (Product Views)                    │
│ Add to Cart: 750/month                           │
│ Actions:                                         │
│  - Browse multiple varieties                    │
│  - Compare prices                               │
│  - Read testimonials                            │
└──────────────┬───────────────────────────────────┘
               ↓ (22% Proceed to Checkout - Conversion)
┌──────────────────────────────────────────────────┐
│ CONVERSION (Purchase)                            │
│ Purchases: 165/month → ₹20-25K MRR (Target)     │
│ Average Order: 5-7 boxes × ₹120-140             │
└──────────────┬───────────────────────────────────┘
               ↓
┌──────────────────────────────────────────────────┐
│ RETENTION (Post-Purchase)                        │
│ Email follow-ups: 40%                            │
│ Repeat purchase rate: 30% (Target: 40%+)        │
│ Loyalty program enrollment: 50%                 │
│ Actions:                                         │
│  - Thank you email                              │
│  - Ask for review                               │
│  - Send recipes/tips                            │
│  - Offer loyalty benefits                       │
└──────────────────────────────────────────────────┘
               ↓
┌──────────────────────────────────────────────────┐
│ ADVOCACY (Customer Champions)                    │
│ Referrals: 20% of customers                     │
│ Reviews: 30% leave reviews                      │
│ Social sharing: 15%                             │
│ Actions:                                         │
│  - Referral program rewards                    │
│  - Share customer testimonials                 │
│  - Create case studies                         │
└──────────────────────────────────────────────────┘
```

---

## 5. PAYMENT PROCESSING FLOW (Mock Implementation)

```
CUSTOMER FILLS CHECKOUT FORM
    ↓
┌─────────────────────────────────────┐
│ FORM VALIDATION                     │
│ - Validate all fields               │
│ - Check email format                │
│ - Verify required fields            │
└─────────┬───────────────────────────┘
          ↓
    ┌─────┴─────┐
    ↓           ↓
[VALID]    [INVALID]
    ↓           ↓
    ↓      [Show Error
[Continue] Messages]
    ↓           ↓
    ↓      [User Fixes]
    ↓           ↓
    ↓      └─────┬─────┘
    ↓
┌─────────────────────────────────────┐
│ PAYMENT DETAILS SCREEN              │
│ - Display mock card form            │
│ - Show security badge              │
│ - Confirm total amount             │
└─────────┬───────────────────────────┘
          ↓
CUSTOMER ENTERS PAYMENT INFO
          ↓
┌─────────────────────────────────────┐
│ MOCK PAYMENT PROCESSING             │
│ - Submit payment request            │
│ - Show "Processing..." message      │
│ - 2-second processing delay         │
│ (Simulating gateway response)       │
└─────────┬───────────────────────────┘
          ↓
    ┌─────┴──────────┐
    ↓                ↓
[SUCCESS]       [FAILED]
    ↓                ↓
    ↓         [Show Error:
    ↓          Card declined]
    ↓                ↓
    ↓         [Retry Option]
    ↓                ↓
    ↓         [User Re-enters]
    ↓
┌─────────────────────────────────────┐
│ GENERATE ORDER ID                   │
│ - Create unique Order ID            │
│ - Record timestamp                  │
│ - Store order data                  │
└─────────┬───────────────────────────┘
          ↓
┌─────────────────────────────────────┐
│ ORDER CONFIRMATION PAGE             │
│ - Display Order ID                  │
│ - Show total amount paid            │
│ - Display items ordered             │
│ - Estimated delivery date           │
└─────────┬───────────────────────────┘
          ↓
┌─────────────────────────────────────┐
│ CONFIRMATION EMAIL SENT             │
│ - Order details                     │
│ - Tracking info (when shipped)      │
│ - Customer support contact          │
│ - Thank you message                 │
└─────────┬───────────────────────────┘
          ↓
┌─────────────────────────────────────┐
│ CLEAR CART                          │
│ - Remove items from cart            │
│ - Update cart UI                    │
│ - Show "Order Placed!" message      │
└─────────────────────────────────────┘
```

---

## 6. CUSTOMER SUPPORT WORKFLOW

```
CUSTOMER INQUIRY RECEIVED
    ↓
┌──────────────────────────┐
│ CATEGORIZE ISSUE         │
└──────────┬───────────────┘
           ↓
    ┌──────┴──────┬───────────┬─────────┐
    ↓             ↓           ↓         ↓
[PRODUCT]  [SHIPPING]   [PAYMENT]  [OTHER]
    ↓             ↓           ↓         ↓
    ↓      ┌───┬──┐     ┌───┬──┐
    ↓      ↓   ↓  ↓     ↓   ↓  ↓
    ↓    [Delay][Lost][Issue][Recur]
    ↓      ↓   ↓       ↓   ↓
    ↓      ↓   ↓       ↓   ↓
    ↓    ┌─┴─┬─┴─┐   ┌─┴─┬─┴──┐
    ↓    ↓   ↓   ↓   ↓   ↓    ↓

    ↓
┌──────────────────────────┐
│ INITIAL RESPONSE         │
│ Within 2 hours:          │
│ - Acknowledge issue      │
│ - Request details       │
│ - Provide timeline      │
└──────────┬───────────────┘
           ↓
┌──────────────────────────┐
│ INVESTIGATE              │
│ - Check order status     │
│ - Review tracking        │
│ - Assess claim          │
└──────────┬───────────────┘
           ↓
       ┌───┴───────────┐
       ↓               ↓
   [VALID]        [INVALID]
       ↓               ↓
       ↓         [Polite Denial
       ↓          + Explanation]
       ↓               ↓
       ↓         [Close Ticket]
       ↓
┌──────────────────────────┐
│ RESOLUTION OPTIONS       │
└──────────┬───────────────┘
        ┌──┴────┬──────┐
        ↓       ↓      ↓
    [REPLACE] [REFUND] [CREDIT]
        ↓       ↓      ↓
        ↓       ↓      ↓
   [Process] [Process] [Add to
    [Ship]   [Reverse  Account]
    [New]    [Txn]
        ↓       ↓      ↓
        └───┬───┴──┬───┘
            ↓      ↓
        [Send Tracking
         OR Confirmation]
            ↓
        ┌────────────┐
        │ FOLLOW-UP  │
        │ After 3-5  │
        │ days:      │
        │ - Confirm  │
        │   receipt  │
        │ - Assess   │
        │   satisfaction
        └────────────┘
```

---

## 7. MONTHLY REPORTING DASHBOARD

```
╔════════════════════════════════════════════════════════════╗
║          MAGIC MILLET COOKIES - MONTHLY REPORT             ║
║                    April 2024                              ║
╚════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────┐
│ SALES METRICS                                              │
├─────────────────────────────────────────────────────────────┤
│ Orders Placed:              125        (↑ 15% vs March)     │
│ Units Sold:                 750        (↑ 18% vs March)     │
│ Revenue:                    ₹95,000    (↑ 20% vs March)     │
│ Average Order Value:        ₹760       (↑ 5% vs March)      │
│ Repeat Customers:           18%        (Target: 25%)        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ TRAFFIC METRICS                                            │
├─────────────────────────────────────────────────────────────┤
│ Website Visitors:           3,200      (↑ 25% vs March)     │
│ Conversion Rate:            3.9%       (↑ 0.5 vs March)     │
│ Avg. Session Duration:      4m 20s                          │
│ Bounce Rate:                38%        (Target: <35%)       │
│ Top Source:                 Google Ads (35% traffic)        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ PRODUCT PERFORMANCE                                        │
├─────────────────────────────────────────────────────────────┤
│ Best Seller:                Ragi Cookies (180 units, 24%)   │
│ Runner-up:                  Mixed Deluxe (140 units, 19%)   │
│ Least Popular:              Kodo Cookies (65 units, 9%)     │
│ Avg Rating (5-star):        4.6/5                           │
│ Product Reviews:            32 received                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ OPERATIONS METRICS                                         │
├─────────────────────────────────────────────────────────────┤
│ On-time Delivery Rate:      96%        (Target: 95%+) ✓     │
│ Quality Issues:             2%         (Target: <2%) ✓      │
│ Customer Complaints:        3          (1% of orders)       │
│ Return/Refund Rate:         1%         (Target: <2%) ✓      │
│ Avg Response Time:          2.5 hours  (Target: <4h) ✓      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ CUSTOMER METRICS                                           │
├─────────────────────────────────────────────────────────────┤
│ Total Customers:            280        (Cumulative)         │
│ New Customers:              45         (16% of orders)      │
│ Customer Satisfaction:      4.5/5      (Target: 4.3+) ✓     │
│ Churn Rate:                 8%         (Target: <10%) ✓     │
│ Email List:                 125 subscribers (Target: 200)   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ FINANCIAL SUMMARY                                          │
├─────────────────────────────────────────────────────────────┤
│ Revenue (Month):            ₹95,000                         │
│ COGS:                       ₹54,750    (57.6%)              │
│ Fulfillment Cost:           ₹28,500    (30%)                │
│ Gross Profit:               ₹11,750    (12.4%)              │
│ Marketing Spend:            ₹18,000                         │
│ Operating Loss:             -₹6,250                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ ACTION ITEMS FOR NEXT MONTH                               │
├─────────────────────────────────────────────────────────────┤
│ 1. Increase Ragi cookie production (highest demand)        │
│ 2. Launch email campaign to newsletter list                │
│ 3. Partner with 2-3 fitness influencers                    │
│ 4. Optimize checkout page (reduce 2% bounce)              │
│ 5. Launch referral program (improve retention)             │
│ 6. Investigate Kodo cookie underperformance                │
│ 7. Expand to 2 new cities                                 │
└─────────────────────────────────────────────────────────────┘
```

---

## Key Insights from Process Flows

1. **Customer Journey**: From awareness to loyalty takes 30-60 days average
2. **Fulfillment Cycle**: Order to delivery averages 5 business days
3. **Production Lead Time**: Monthly cycle with 2-week manufacturing window
4. **Payment Processing**: Mock system shows 2-second processing time
5. **Support Response**: Target response time is 2-4 hours
6. **Conversion Rate**: Target 3-5% from traffic to purchase
7. **Repeat Purchase**: Building from 18% to target 30-40% in 6 months
8. **Customer Support**: 1% negative feedback acceptable, <2% returns target

---

**Document Version:** 1.0
**Last Updated:** April 2024
