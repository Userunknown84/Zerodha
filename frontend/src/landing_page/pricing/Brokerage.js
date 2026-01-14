import React from "react";

function Brokerage() {
  return (
    <div className="container p-4">
      <h1 className="fs-4">Charges explained</h1>
      <div className="row mt-5">
        <div className="col-6">
          <h3 className="fs-5 text-muted">
            Securities/Commodities transaction tax
          </h3>
          <p className="text-muted">
            Tax by the government when transacting on the exchanges. Charged as
            above on both buy and sell sides when trading equity delivery.
            Charged only on selling side when trading intraday or on F&O.
          </p>
          <p className="text-muted">
            When trading at Zerodha, STT/CTT can be a lot more than the
            brokerage we charge. Important to keep a tab.
          </p>
          <h3 className="fs-5 text-muted">Transaction/Turnover Charges</h3>
          <p className="text-muted">
            Charged by exchanges (NSE, BSE, MCX) on the value of your
            transactions.
          </p>
          <p className="text-muted">
            <p className="text-muted">
              Charged by exchanges (NSE, BSE, MCX) on the value of your
              transactions.
            </p>
          </p>
          <p className="text-muted">
            BSE has revised transaction charges in SS and ST groups to ₹1,00,000
            per crore of gross turnover.
          </p>
          <p className="text-muted">
            BSE has revised transaction charges for group A, B and other non
            exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC,
            W, T) at ₹375 per crore of turnover on flat rate basis w.e.f.
            December 1, 2022.
          </p>
          <p className="text-muted">
            BSE has revised transaction charges in M, MT, TS and MS groups to
            ₹275 per crore of gross turnover.
          </p>
          <h3 className="fs-5 text-muted">Call & trade</h3>
          <p className="text-muted">
            Additional charges of ₹50 per order for orders placed through a
            dealer at Zerodha including auto square off orders.
          </p>

          <h3 className="fs-5 text-muted">Stamp charges</h3>
          <p className="text-muted">
            Stamp charges by the Government of India as per the Indian Stamp Act
            of 1899 for transacting in instruments on the stock exchanges and
            depositories.
          </p>

          <h3 className="fs-5 text-muted">NRI brokerage charges</h3>
          <div className="p-4">
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>For a non-PIS account, 0.5% or
              ₹50 per executed order for equity and F&O (whichever is lower).
            </p>
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>For a PIS account, 0.5% or ₹200
              per executed order for equity (whichever is lower).
            </p>
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>₹500 + GST as yearly account
              maintenance charges (AMC) charges.
            </p>
          </div>

          <h3 className="fs-5 text-muted">Account with debit balance</h3>
          <p className="text-muted">
            If the account is in debit balance, any order placed will be charged
            ₹40 per executed order instead of ₹20 per executed order.
          </p>

          <h3 className="fs-5 text-muted">
            Charges for Investor's Protection Fund Trust (IPFT) by NSE
          </h3>
          <div className="p-4">
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>Equity and Futures - ₹10 per
              crore + GST of the traded value.
            </p>
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>Options - ₹50 per crore + GST
              traded value (premium value).
            </p>
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>Currency - ₹0.05 per lakh + GST
              of turnover for Futures and ₹2 per lakh + GST of premium for
              Options.
            </p>
          </div>

          <h3 className="fs-5 text-muted">Margin Trading Facility (MTF)</h3>
          <div className="p-4">
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>MTF Interest: 0.04% per day (₹40
              per lakh) on the funded amount. The interest is applied from T+1
              day until the day MTF stocks are sold.
            </p>
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>MTF Brokerage: 0.3% or Rs.
              20/executed order, whichever is lower.
            </p>
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>MTF pledge charge: ₹15 + GST per
              pledge and unpledge request per ISIN.
            </p>
          </div>
        </div>
        <div className="col-6">
          <h3 className="fs-5 text-muted">GST</h3>
          <p className="text-muted">
            Tax levied by the government on the services rendered. 18% of (
            brokerage + SEBI charges + transaction charges)
          </p>
          <h3 className="fs-5 text-muted">SEBI Charges</h3>
          <p className="text-muted">
            Charged at ₹10 per crore + GST by Securities and Exchange Board of
            India for regulating the markets.
          </p>
          <h3 className="fs-5 text-muted">
            DP (Depository participant) charges
          </h3>
          <p className="text-muted">
            ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is
            charged on the trading account ledger when stocks are sold,
            irrespective of quantity.
          </p>
          <p className="text-muted">
            Female demat account holders (as first holder) will enjoy a discount
            of ₹0.25 per transaction on the CDSL fee.
          </p>
          <p className="text-muted">
            <p className="text-muted">
              Female demat account holders (as first holder) will enjoy a
              discount of ₹0.25 per transaction on the CDSL fee.
            </p>
          </p>
          <h3 className="fs-5 text-muted">Pledging charges</h3>
          <p className="text-muted">₹30 + GST per pledge request per ISIN.</p>
          <h3 className="fs-5 text-muted">AMC (Account maintenance charges)</h3>
          <p className="text-muted">
            For BSDA demat account: Zero charges if the holding value is less
            than ₹4,00,000. To learn more about BSDA.
          </p>
          <p className="text-muted">
            For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly
            (90 days). To learn more about AMC.
          </p>

          <h3 className="fs-5 text-muted">Corporate action order charges</h3>
          <p className="text-muted">
            ₹20 plus GST will be charged for OFS / buyback / takeover /
            delisting orders placed through Console.
          </p>

          <h3 className="fs-5 text-muted">Off-market transfer charges</h3>
          <p className="text-muted">₹25 per transaction.</p>

          <h3 className="fs-5 text-muted">Physical CMR request</h3>
          <p className="text-muted">
            First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for
            subsequent requests.
          </p>

          <h3 className="fs-5 text-muted">Payment gateway charges</h3>
          <p className="text-muted">
            ₹9 + GST (Not levied on transfers done via UPI)
          </p>

          <h3 className="fs-5 text-muted">Delayed Payment Charges</h3>
          <p className="text-muted">
            Interest is levied at 18% a year or 0.05% per day on the debit
            balance in your trading account.
          </p>

          <h3 className="fs-5 text-muted">
            Trading using 3-in-1 account with block functionality
          </h3>
          <div className="p-4">
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>Delivery & MTF Brokerage: 0.5%
              per executed order.
            </p>
            <p className="text-muted">
              <i class="fa-solid fa-circle"></i>Intraday Brokerage: 0.05% per
              executed order.
            </p>
          </div>
        </div>
        <h3 className=" text-muted fs-5">Disclaimer</h3>
        <p className="text-muted">
          For Delivery based trades, a minimum of ₹0.01 will be charged per
          contract note. Clients who opt to receive physical contract notes will
          be charged ₹20 per contract note plus courier charges. Brokerage will
          not exceed the rates specified by SEBI and the exchanges. All
          statutory and regulatory charges will be levied at actuals. Brokerage
          is also charged on expired, exercised, and assigned options contracts.
          Free investments are available only for our retail individual clients.
          Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20
          (whichever is less) as delivery brokerage. A brokerage of 0.25% of the
          contract value will be charged for contracts where physical delivery
          happens. For netted off positions in physically settled contracts, a
          brokerage of 0.1% will be charged.
        </p>
      </div>
    </div>
  );
}
export default Brokerage;
