const BOOK={
 "val": {
  "title": "Valuation",
  "stages": [
   {
    "title": "Scope and valuation date",
    "output": "A signed-off brief naming the asset, intended users, purpose, basis of value, currency and valuation date.",
    "tasks": [
     {
      "id": "V1.1",
      "title": "Identify the interest being valued",
      "kind": "Ask",
      "essential": true,
      "detail": "Specify the operating business, all equity, a particular stake, an asset or a business unit. For a stake, document the ownership percentage, voting power and economic rights."
     },
     {
      "id": "V1.2",
      "title": "Define the decision and intended users",
      "kind": "Ask",
      "essential": true,
      "detail": "Ask who will use the analysis and whether it supports a sale, funding round, partner exit, internal plan, dispute or formal filing. Agree on the decision threshold and deadline."
     },
     {
      "id": "V1.3",
      "title": "Agree on the basis of value",
      "kind": "Ask",
      "essential": false,
      "detail": "Establish the required basis, such as market value, investment value to a particular buyer or a prescribed reporting measure. Identify the premise of continued operation or liquidation, treatment of synergies and rights to control or sell."
     },
     {
      "id": "V1.4",
      "title": "Set the valuation date and information cutoff",
      "kind": "Adapt",
      "essential": true,
      "detail": "Match market inputs and opening balances to the valuation date, and identify when each source became available. Record subsequent developments separately and follow the applicable reporting standard."
     },
     {
      "id": "V1.5",
      "title": "Choose the currency and price basis",
      "kind": "Adapt",
      "essential": true,
      "detail": "Specify units such as BRL thousands and whether cash flows include inflation. Pair nominal cash flows with nominal rates and constant-price cash flows with real rates in the same currency."
     },
     {
      "id": "V1.6",
      "title": "Check whether the approach fits the business",
      "kind": "Detail",
      "essential": false,
      "detail": "This route covers nonfinancial businesses. Consider a specialized model for financial institutions, probability-weighted milestones for a pre-revenue company or a finite-life cash flow model for an expiring concession."
     },
     {
      "id": "V1.7",
      "title": "Confirm formal requirements",
      "kind": "Ask",
      "essential": false,
      "detail": "Obtain the engagement terms, governing agreements and applicable legal, tax or reporting requirements. Identify mandatory disclosures, independence requirements, approval steps and any need for a qualified appraiser."
     }
    ]
   },
   {
    "title": "Business and financial data",
    "output": "A reconciled financial data set and a one-page explanation of how the company earns money.",
    "tasks": [
     {
      "id": "V2.1",
      "title": "Request the core documents",
      "kind": "Ask",
      "essential": true,
      "detail": "Ask for three to five years of statements where available, monthly trial balances, the business plan, contracts, debt schedules and ownership records. Track missing items, owners and due dates."
     },
     {
      "id": "V2.2",
      "title": "Map how the business makes money",
      "kind": "Build",
      "essential": true,
      "detail": "Explain what customers buy, how often they pay and which channels serve them. Identify unit economics, capacity limits, major costs and the resources required for growth."
     },
     {
      "id": "V2.3",
      "title": "Assess the industry and competitive position",
      "kind": "Build",
      "essential": false,
      "detail": "Estimate addressable demand, competitor capacity, entry barriers and customer and supplier bargaining power. Use the evidence to bound price, volume and sustainable margin assumptions."
     },
     {
      "id": "V2.4",
      "title": "Reconcile revenue, cash and debt",
      "kind": "Validate",
      "essential": true,
      "detail": "Tie revenue to invoices and service delivery, cash to bank records and debt to lender balances at the valuation date. Explain timing differences and investigate every unresolved variance above the agreed tolerance."
     },
     {
      "id": "V2.5",
      "title": "List related parties and nonoperating items",
      "kind": "Ask",
      "essential": true,
      "detail": "Request owner loans, related-party leases, personal expenses, excess investments and unused property. Identify income or costs attached to assets that may be valued separately."
     },
     {
      "id": "V2.6",
      "title": "Identify contingent and off-balance-sheet claims",
      "kind": "Ask",
      "essential": false,
      "detail": "Obtain schedules of litigation, guarantees, leases, tax instalments, options and shareholder commitments. Record the amount, timing, likelihood and whether each item already affects projected cash."
     },
     {
      "id": "V2.7",
      "title": "Open the evidence register",
      "kind": "Build",
      "essential": false,
      "detail": "For every material input, record the value, unit, source, reference date, publication date and reason for selection. Flag management estimates and assign someone to verify them."
     },
     {
      "id": "V9.1",
      "title": "Request and screen relevant peers",
      "kind": "Ask",
      "essential": true,
      "detail": "Select comparable businesses before looking at their valuation multiples. Record differences in business model, geography, maturity, growth, risk and capital intensity and explain exclusions. Use this shortlist to estimate operating risk in the discount rate stage. Revisit the multiples after completing the equity bridge."
     }
    ]
   },
   {
    "title": "Normalize historical results",
    "output": "A bridge from the reported accounts to sustainable earnings and operating capital.",
    "tasks": [
     {
      "id": "V3.1",
      "title": "Separate operations from financing",
      "kind": "Build",
      "essential": false,
      "detail": "Recast the statements into operating, financing and nonoperating lines. Link each reported account to one destination and reconcile invested capital to its funding sources."
     },
     {
      "id": "V3.2",
      "title": "Isolate exceptional gains and losses",
      "kind": "Build",
      "essential": true,
      "detail": "Document the date, amount, tax effect and evidence for each adjustment to disposals, settlements or restructuring costs. Check past years before classifying an expense as exceptional."
     },
     {
      "id": "V3.3",
      "title": "Price owner services at market rates",
      "kind": "Detail",
      "essential": true,
      "detail": "Estimate the cost of replacing the owners’ work, including benefits and coverage. Apply the same market test to related-party rent, purchases and service agreements."
     },
     {
      "id": "V3.4",
      "title": "Align accounting policies",
      "kind": "Detail",
      "essential": false,
      "detail": "Reconcile revenue recognition, leases, capitalized costs and provisions across historical periods, forecasts and peers. Keep both reported and adjusted figures accessible."
     },
     {
      "id": "V3.5",
      "title": "Calculate historical operating metrics",
      "kind": "Build",
      "essential": false,
      "detail": "Calculate annual growth, margins, working capital days, capex intensity and return on invested capital (ROIC). State how you measure invested capital and handle seasonal balances."
     },
     {
      "id": "V3.6",
      "title": "Establish the actual tax basis",
      "kind": "Detail",
      "essential": false,
      "detail": "Identify the tax regime, effective cash taxes, loss carryforwards, incentives and expiry dates. In Brazil, confirm whether Simples Nacional, Lucro Presumido or Lucro Real applies and when growth could change that assessment."
     },
     {
      "id": "V3.7",
      "title": "Reconcile reported and normalized earnings",
      "kind": "Validate",
      "essential": true,
      "detail": "Add signed adjustments to reported EBITDA and check that the sum equals normalized EBITDA. Confirm that each adjustment appears once and that the forecast reflects the cost of continuing operations."
     }
    ]
   },
   {
    "title": "Forecast to maturity",
    "output": "An integrated operating forecast through the first sustainable year.",
    "tasks": [
     {
      "id": "V4.8",
      "title": "Reconcile with the FP&A forecast",
      "kind": "Detail",
      "essential": false,
      "detail": "Use the approved operating model as the starting point and document the version. Reconcile overlapping months for sales, margins, investment and working capital, and explain every valuation-specific adjustment."
     },
     {
      "id": "V4.2",
      "title": "Set the forecast horizon by maturity",
      "kind": "Adapt",
      "essential": true,
      "detail": "Extend the forecast until growth, operating margin, reinvestment and incremental returns can reasonably persist. A business still opening locations may need several additional years."
     },
     {
      "id": "V4.1",
      "title": "Forecast sales by operating driver",
      "kind": "Build",
      "essential": true,
      "detail": "Build net realized price × units for each product and channel, using the latest reconciled FP&A model where available. Compare demand against capacity, market growth and the market share implied by the forecast."
     },
     {
      "id": "V4.3",
      "title": "Model fixed, variable and step costs",
      "kind": "Build",
      "essential": false,
      "detail": "Tie expenses to the activity or contract that triggers them and specify the timing of price changes. In a studio, booked teaching hours stay payable when a class has empty seats."
     },
     {
      "id": "V4.4",
      "title": "Schedule capital spending and depreciation",
      "kind": "Build",
      "essential": false,
      "detail": "Separate replacements from expansion and roll forward assets by class, including disposals. Align the cash payment, commissioning date, useful life and capacity increase."
     },
     {
      "id": "V4.5",
      "title": "Project operating working capital",
      "kind": "Build",
      "essential": false,
      "detail": "Estimate receivables from credit sales, inventory from cost of sales and payables from credit purchases where available. Include customer advances and check cash use against seasonal peaks."
     },
     {
      "id": "V4.6",
      "title": "Apply tax rules by effective date",
      "kind": "Detail",
      "essential": true,
      "detail": "Schedule applicable thresholds, regime changes, credits and payment dates. For Brazilian cases, have the adviser validate the treatment of Simples Nacional and the IBS/CBS transition before relying on projected cash taxes."
     },
     {
      "id": "V4.7",
      "title": "Test the transition to a stable year",
      "kind": "Validate",
      "essential": true,
      "detail": "Check capacity in every period, then compare end-state growth, margins, incremental returns and reinvestment with long-run evidence. Extend the explicit forecast if a final opening, tax change or temporary cost saving still distorts the result."
     }
    ]
   },
   {
    "title": "Free cash flow",
    "output": "A dated cash flow schedule for the chosen capital providers, reconciled to the forecast.",
    "tasks": [
     {
      "id": "V5.1",
      "title": "Choose the cash flow perspective",
      "kind": "Build",
      "essential": true,
      "detail": "Use free cash flow to the firm (FCFF) to value operations for all capital providers or free cash flow to equity (FCFE) to value equity directly. If leverage changes sharply, model the financing path and consider period-specific rates or adjusted present value."
     },
     {
      "id": "V5.2",
      "title": "Build free cash flow to the firm",
      "kind": "Build",
      "essential": true,
      "detail": "Start with EBIT less operating taxes calculated without financing effects, add depreciation and amortization, then subtract capex and the increase in operating working capital. Reconcile other noncash items and tax timing once."
     },
     {
      "id": "V5.3",
      "title": "Derive cash flow to equity",
      "kind": "Build",
      "essential": false,
      "detail": "For a simple debt and common equity structure, FCFE equals FCFF less cash interest net of realized tax savings, plus new borrowing, less principal repayments. Reconcile preferred dividends or other senior claims separately if applicable."
     },
     {
      "id": "V5.4",
      "title": "Calculate taxes without financing effects",
      "kind": "Detail",
      "essential": true,
      "detail": "Compute operating taxes under the actual regime, allowing for losses, timing and deductions. Where the tax base depends on revenue or presumed profit, model that base directly and exclude taxes already charged in operating expenses."
     },
     {
      "id": "V5.5",
      "title": "Explain how earnings turn into free cash flow",
      "kind": "Detail",
      "essential": false,
      "detail": "Trace the differences between EBITDA, net income, operating cash flow and the chosen free cash flow measure. Identify the investment, working capital, financing and tax items that explain the gap."
     },
     {
      "id": "V5.6",
      "title": "Treat leases consistently",
      "kind": "Detail",
      "essential": false,
      "detail": "If the forecast deducts full cash rent as an operating expense, exclude the matching lease debt from the equity bridge. If leases are financing, align asset investment, depreciation, payments, debt and peer multiples with that treatment."
     },
     {
      "id": "V5.7",
      "title": "Reconcile free cash flow to the cash statement",
      "kind": "Validate",
      "essential": true,
      "detail": "Bridge FCFE to the movement in cash through owner contributions, distributions, nonoperating flows and other reconciling items. The unexplained difference must be zero within rounding tolerance in each period."
     }
    ]
   },
   {
    "title": "Discount rate",
    "output": "A dated cost-of-capital calculation matched to the cash flow, currency and financing path.",
    "tasks": [
     {
      "id": "V6.1",
      "title": "Match the rate to the cash flow",
      "kind": "Build",
      "essential": true,
      "detail": "Discount FCFF at the weighted average cost of capital (WACC) and FCFE at the cost of equity (Ke). Confirm currency, inflation basis and compounding frequency for each period."
     },
     {
      "id": "V6.2",
      "title": "Select a risk-free benchmark",
      "kind": "Adapt",
      "essential": true,
      "detail": "Match the maturity and currency to the cash flows and choose the corresponding real or nominal basis. Record the instrument, observation date and any adjustment for sovereign default exposure."
     },
     {
      "id": "V6.3",
      "title": "Source the equity risk premium",
      "kind": "Adapt",
      "essential": false,
      "detail": "Choose a defensible historical or implied equity risk premium and record the market, method and vintage. In a CAPM estimate, add beta × the compatible market premium to the risk-free rate before any separately justified risk adjustments."
     },
     {
      "id": "V6.4",
      "title": "Count country risk once",
      "kind": "Detail",
      "essential": true,
      "detail": "Check the benchmark yield and market premium for risk already embedded in each. If using a mature-market premium plus a separate country adjustment, document the company’s exposure and reconcile to the total premium."
     },
     {
      "id": "V6.9",
      "title": "Set target market-value weights",
      "kind": "Adapt",
      "essential": false,
      "detail": "Justify the target debt and equity shares from market evidence and the financing plan. For two funding sources, WACC = equity weight × Ke + debt weight × pretax debt cost × (1 − usable tax benefit per unit of interest)."
     },
     {
      "id": "V6.5",
      "title": "Estimate beta from comparable companies",
      "kind": "Build",
      "essential": false,
      "detail": "Select firms with similar operating risk, remove the effect of each firm’s leverage and apply the target capital structure to the representative asset beta. Document the tax shield, debt risk and cash assumptions behind the adjustment."
     },
     {
      "id": "V6.6",
      "title": "Challenge discretionary premiums",
      "kind": "Detail",
      "essential": false,
      "detail": "Require evidence for size or company-specific adjustments. Check whether the same exposure has already reduced expected cash flows or will be addressed in a discount on the interest being valued."
     },
     {
      "id": "V6.7",
      "title": "Convert rates to the cash flow currency",
      "kind": "Detail",
      "essential": true,
      "detail": "If the underlying risk is unchanged, a nominal BRL estimate equals (1 + nominal USD rate) × (1 + expected Brazilian inflation) ÷ (1 + expected US inflation) − 1. Use matching long-term horizons and separate any change in underlying risk."
     },
     {
      "id": "V6.8",
      "title": "Estimate the marginal cost of debt",
      "kind": "Build",
      "essential": true,
      "detail": "Use current borrowing terms for comparable maturity, currency, security and credit quality. Compare taxes with and without interest to measure the usable tax shield, including a zero-shield case."
     },
     {
      "id": "V6.10",
      "title": "Test the rate against independent evidence",
      "kind": "Validate",
      "essential": false,
      "detail": "Check that weights sum to 100% and that a two-source WACC lies between Ke and the after-tax cost of debt. Compare with dated sector estimates on the same currency and price basis and investigate unusual spreads."
     }
    ]
   },
   {
    "title": "Reinvestment and terminal value",
    "output": "A sustainable terminal cash flow, its present value and an independent reasonableness check.",
    "tasks": [
     {
      "id": "V7.7",
      "title": "Apply a consistent timing convention",
      "kind": "Detail",
      "essential": false,
      "detail": "If cash is earned evenly, consider midyear timing for operating flows and align the continuing cash flows with that convention. Discount a transaction-based exit to its expected sale date."
     },
     {
      "id": "V7.8",
      "title": "Handle a partial first period",
      "kind": "Detail",
      "essential": false,
      "detail": "Include only future cash flows from the valuation date onward and calculate fractional periods from actual dates. Anchor the first date explicitly when using XNPV and cross-check against a manual discounted sum."
     },
     {
      "id": "V7.2",
      "title": "Set a sustainable perpetual growth rate",
      "kind": "Adapt",
      "essential": true,
      "detail": "Compare growth (g) with long-term economic growth in the same currency and price basis. Block the perpetuity calculation whenever g is at or above the relevant discount rate."
     },
     {
      "id": "V7.3",
      "title": "Link growth to reinvestment",
      "kind": "Detail",
      "essential": true,
      "detail": "With stable returns, required net reinvestment as a share of after-tax operating profit equals g divided by the incremental return on new invested capital. Reconcile that amount to net capex, working capital and other investment required to grow."
     },
     {
      "id": "V7.1",
      "title": "Build the first stable cash flow",
      "kind": "Build",
      "essential": false,
      "detail": "Calculate year N+1 using sustainable margins, taxes, investment and working capital. For a finite-life business, model wind-down costs, asset proceeds and working capital release instead of assuming indefinite operations."
     },
     {
      "id": "V7.4",
      "title": "Calculate terminal value",
      "kind": "Build",
      "essential": true,
      "detail": "For end-of-year payments, terminal value at year N equals FCFF in year N+1 ÷ (WACC − g), or FCFE in year N+1 ÷ (Ke − g) for equity. Discount this value to the valuation date and ensure the first perpetuity cash flow appears only once."
     },
     {
      "id": "V7.5",
      "title": "Cross-check the implied exit multiple",
      "kind": "Validate",
      "essential": false,
      "detail": "Divide terminal enterprise value by positive, representative EBITDA and label the denominator as year N or N+1. Compare with similarly mature peers and solve for the growth and reinvestment implied by a proposed exit multiple."
     },
     {
      "id": "V7.6",
      "title": "Measure dependence on terminal value",
      "kind": "Validate",
      "essential": true,
      "detail": "Divide the discounted terminal value by the corresponding total present value and show both components separately. If the denominator is near zero or negative, emphasize the amounts and retest the forecast horizon."
     }
    ]
   },
   {
    "title": "Enterprise to equity value",
    "output": "An itemized bridge to the equity and specific ownership interest being valued.",
    "tasks": [
     {
      "id": "V8.1",
      "title": "Add discounted cash flows and terminal value",
      "kind": "Build",
      "essential": false,
      "detail": "Sum the present values of the explicit forecast and the terminal period. The FCFF route produces operating enterprise value, while the FCFE route already gives equity value for the modeled assets."
     },
     {
      "id": "V8.2",
      "title": "Deduct relevant debt from enterprise value",
      "kind": "Build",
      "essential": true,
      "detail": "Identify loans, bonds and shareholder debt outstanding at the valuation date, using market value when materially different from book value. Skip the debt deduction when starting from FCFE."
     },
     {
      "id": "V8.3",
      "title": "Identify excess cash",
      "kind": "Detail",
      "essential": true,
      "detail": "Separate minimum operating cash, restricted balances and cash that owners could withdraw. Add available excess cash once, either separately or as a reduction of debt."
     },
     {
      "id": "V8.4",
      "title": "Account for debt-like obligations",
      "kind": "Detail",
      "essential": true,
      "detail": "Assess unpaid acquisition consideration, tax settlements, declared dividends, financing leases and contingent liabilities. Deduct only claims that belong in the deal perimeter and have not reduced the projected cash flows."
     },
     {
      "id": "V8.5",
      "title": "Add nonoperating assets",
      "kind": "Build",
      "essential": false,
      "detail": "Value idle property, investments and other separately recoverable assets omitted from the operating forecast. Exclude associated income from the operating cash flows if you add their full value here."
     },
     {
      "id": "V8.6",
      "title": "Allocate value across ownership claims",
      "kind": "Detail",
      "essential": false,
      "detail": "If the forecast consolidates 100% of a subsidiary, account for outside shareholders’ claims. Model options, preference rights and convertibles under the same scenario, avoiding duplicate debt and dilution adjustments."
     },
     {
      "id": "V8.7",
      "title": "Assess control and marketability adjustments",
      "kind": "Detail",
      "essential": false,
      "detail": "Apply a premium or discount only when warranted by the basis of value, rights and comparable evidence. Verify whether the transaction price or benchmark already reflects control or illiquidity."
     },
     {
      "id": "V8.8",
      "title": "Check the working capital target at closing",
      "kind": "Detail",
      "essential": false,
      "detail": "Define eligible accounts and a seasonally normal level under the purchase agreement. Reconcile the proposed adjustment against working capital already funded in the forecast."
     },
     {
      "id": "V8.9",
      "title": "Rebuild the equity bridge independently",
      "kind": "Validate",
      "essential": true,
      "detail": "Start with enterprise value, add excess cash and other excluded assets, then deduct debt, debt-like items and other senior or third-party claims. Reconcile to the amount attributable to common owners and apply the actual share rights to the stake being valued."
     }
    ]
   },
   {
    "title": "Comparable valuations",
    "output": "A market-based range with transparent peer selection, adjustments and a reconciliation to discounted cash flow.",
    "tasks": [
     {
      "id": "V9.2",
      "title": "Match the numerator and denominator",
      "kind": "Build",
      "essential": true,
      "detail": "Compare enterprise value with revenue, EBIT or EBITDA and common equity value with attributable earnings or common book value. Flag negative or near-zero earnings denominators as unsuitable for conventional earnings multiples."
     },
     {
      "id": "V9.3",
      "title": "Normalize peer results on the same basis",
      "kind": "Detail",
      "essential": false,
      "detail": "Use consistent lease accounting, exceptional-item adjustments, share counts and periods, such as trailing or forward twelve months. Align market prices with information available on the valuation date."
     },
     {
      "id": "V9.4",
      "title": "Explain differences in size, liquidity and country",
      "kind": "Detail",
      "essential": false,
      "detail": "Assess how growth, margin, market access, reinvestment and country exposure affect each multiple. Support adjustments with evidence and explain why a private business could trade above or below the sample."
     },
     {
      "id": "V9.5",
      "title": "Build a separate transaction set",
      "kind": "Build",
      "essential": false,
      "detail": "Capture the acquisition date, stake, control rights, debt assumed, contingent payments and potential synergies. Convert consideration to a consistent basis before comparing transaction and trading multiples."
     },
     {
      "id": "V9.6",
      "title": "Summarize dispersion",
      "kind": "Build",
      "essential": false,
      "detail": "Show the number of peers, individual observations for small samples, median and range. Use quartiles for larger samples and explain the rationale if using a harmonic mean of positive multiples."
     },
     {
      "id": "V9.7",
      "title": "Compare the DCF-implied multiple with peers",
      "kind": "Validate",
      "essential": true,
      "detail": "Apply the selected multiples to normalized company metrics and reconcile to common equity using the same bridge. Explain any gap with discounted cash flow through growth, margins, risk or reinvestment."
     }
    ]
   },
   {
    "title": "Scenarios and reverse valuation",
    "output": "A range by method and a measurable operating target implied by the asking price.",
    "tasks": [
     {
      "id": "V10.1",
      "title": "Build a discount rate and growth sensitivity",
      "kind": "Build",
      "essential": true,
      "detail": "Vary the discount rate and terminal growth in a two-way table, identify the base case and block invalid combinations. Refresh reinvestment as growth changes and distinguish enterprise and equity outputs."
     },
     {
      "id": "V10.2",
      "title": "Test operating sensitivities",
      "kind": "Build",
      "essential": false,
      "detail": "Change price, occupancy, margin, capital expenditure and payment terms individually. Record the effect on value, the worst cash balance and the funding required before maturity."
     },
     {
      "id": "V10.3",
      "title": "Model coherent scenarios",
      "kind": "Build",
      "essential": false,
      "detail": "Develop base, upside and downside narratives linking demand, pricing, staff, capacity and investment. If using probabilities, explain the weights and check that they sum to 100%."
     },
     {
      "id": "V10.4",
      "title": "Solve for the operating target behind the price",
      "kind": "Build",
      "essential": true,
      "detail": "Convert the asking price to the same ownership and debt basis, then vary one driver at a time until the value reaches the price. For a business that sells monthly plans, test whole plans and verify the preceding step without assuming a selling price."
     },
     {
      "id": "V10.5",
      "title": "Test whether the implied target is feasible",
      "kind": "Validate",
      "essential": true,
      "detail": "Compare implied occupancy with sellable capacity, growth with available demand and margins with comparable operators. Reprice additional shifts, staff and equipment, then test the target again."
     },
     {
      "id": "V10.6",
      "title": "Compare valuation ranges side by side",
      "kind": "Build",
      "essential": false,
      "detail": "Plot the discounted cash flow, trading and transaction ranges for the same date and ownership basis. Explain which method deserves the most weight and why the ranges overlap or diverge."
     },
     {
      "id": "V10.7",
      "title": "Review where each risk enters the analysis",
      "kind": "Detail",
      "essential": false,
      "detail": "Map each material risk to expected cash flows, the discount rate or a specific adjustment. Check for duplicate charges, distinguishing expected losses from compensation for exposure to market risk."
     }
    ]
   },
   {
    "title": "Review and decision",
    "output": "An independently checked model and decision summary with a defensible range, sensitivities and limitations.",
    "tasks": [
     {
      "id": "V11.1",
      "title": "Run the complete model checks",
      "kind": "Validate",
      "essential": true,
      "detail": "Confirm the balance sheet balances, cash reconciles, demand fits capacity, perpetual growth stays below the rate and the equity bridge contains no duplicates. Show a single check summary with the first failing period and its cause."
     },
     {
      "id": "V11.2",
      "title": "Run direction and consistency tests",
      "kind": "Validate",
      "essential": true,
      "detail": "Holding positive future cash flows fixed, a higher discount rate should lower present value. Holding enterprise value and cash fixed, an extra unit of debt should reduce residual equity by one unit before contractual limits."
     },
     {
      "id": "V11.3",
      "title": "Challenge terminal margins and returns",
      "kind": "Validate",
      "essential": false,
      "detail": "Compare incremental returns with the cost of capital and margins with mature peers. Document what could sustain any long-term excess return and how the estimate changes if the advantage fades."
     },
     {
      "id": "V11.4",
      "title": "Reconcile to earlier reference values",
      "kind": "Validate",
      "essential": false,
      "detail": "Compare with the last financing round, prior valuation, third-party offer and book value where relevant. Separate changes in date, rights, operating expectations, market rates, debt and cash."
     },
     {
      "id": "V11.5",
      "title": "Audit the source register",
      "kind": "Build",
      "essential": true,
      "detail": "Trace every material forecast assumption, risk-free benchmark, premium, beta, inflation estimate and borrowing cost to its source, unit and observation date. Preserve the version used so a reviewer can reproduce the result."
     },
     {
      "id": "V11.6",
      "title": "Present a defensible valuation range",
      "kind": "Build",
      "essential": true,
      "detail": "Report the central estimate, range, asking price and three largest sensitivities on the same basis. State the recommendation and which new evidence would change it."
     },
     {
      "id": "V11.7",
      "title": "Disclose limitations and subsequent events",
      "kind": "Detail",
      "essential": false,
      "detail": "Identify unverified inputs, dependencies on advisers and relevant events after the cutoff. State their potential impact and who will resolve each issue."
     },
     {
      "id": "V11.8",
      "title": "Distinguish history, assumptions and illustrations",
      "kind": "Detail",
      "essential": false,
      "detail": "Label reported data, normalization adjustments, management targets, analyst assumptions and hypothetical exercises throughout the model. Remove any placeholder values from decision outputs."
     },
     {
      "id": "V11.9",
      "title": "Obtain an independent review before release",
      "kind": "Validate",
      "essential": false,
      "detail": "Ask a reviewer to reproduce one forecast year, the discount rate, terminal value and equity bridge before seeing your conclusion. Record challenges, corrections and retests, then release the approved version."
     }
    ]
   }
  ],
  "reminders": [
   "Agree on the asset, interest, purpose, basis of value and valuation date before building the model.",
   "Discount FCFF at WACC for operating value or FCFE at the cost of equity for equity value.",
   "Keep inflation, currency, time periods and cash flow dates consistent with the discount rate.",
   "Normalize exceptional items, owner compensation and related-party contracts before projecting.",
   "Extend the forecast until growth, margins, capital needs and incremental returns have stabilized.",
   "Calculate operating taxes under the applicable regime and verify actual tax savings from interest.",
   "Check the risk-free benchmark and equity premium for country risk already included.",
   "Keep perpetual growth below the discount rate and fund it with reinvestment based on incremental returns.",
   "Reconcile each adjustment from operating value to the specific ownership stake exactly once.",
   "Compare like periods, lease treatments and claims when selecting market multiples.",
   "Solve for the operating target implied by the asking price, then test demand and capacity.",
   "Report a range, document assumptions and identify what would change the recommendation."
  ],
  "request": "Please confirm the valuation date, asset or stake, rights, intended users, decision and basis of value. For each item, provide the source, date available, currency and units. Please share editable financial files and the relevant signed documents, with personal identifiers removed where practical.\n\n• Ownership — articles, ownership table, shareholder agreements, preferences, options and convertibles.\n• Financials — three to five years of financial statements and notes where available, 24 months of trial balances, reconciliations at the valuation date, current budget, operating model and business plan.\n• Operations — sales by segment, anonymized customer and channel, price, volume, capacity, utilization, staffing and owner pay, material contracts, planned and historical investment, asset lives and working capital schedules.\n• Funding and claims — cash and restricted balances, loan agreements, repayment terms, collateral, leases, guarantees, tax instalments and counsel’s estimates of contingent obligations.\n• Taxes — applicable regime, loss carryforwards, incentives, disputes and expected changes.\n• Adjustments — related-party dealings, owner expenses, nonoperating assets and exceptional items.\n• Market evidence — principal competitors, known transactions, recent offers and financing terms.\n\nPlease flag estimates, missing documents and the expected date for each outstanding item.",
  "changes": [
   [
    "Raise the discount rate by one percentage point",
    "Recalculate the present value of fixed positive future cash flows.",
    "Present value falls. For a single cash flow of 110 in one year, 10% gives 100 and 11% gives 99.10."
   ],
   [
    "Set terminal growth equal to or above the discount rate",
    "Recalculate the continuing value.",
    "The model flags the assumption and suppresses the invalid result."
   ],
   [
    "Increase perpetual growth by one percentage point",
    "Recompute reinvestment as growth divided by incremental return on capital.",
    "Compare with the unadjusted result. Holding first stable after-tax profit fixed, growth creates value only when the incremental return exceeds WACC."
   ],
   [
    "Set incremental return on capital equal to WACC",
    "Keep first stable after-tax operating profit and WACC fixed as growth changes.",
    "With reinvestment equal to g ÷ WACC, terminal value equals that profit divided by WACC for every admissible g."
   ],
   [
    "Increase net debt at the valuation date",
    "Keep enterprise value, cash and all other claims fixed.",
    "Common equity falls by the debt increase before contractual limits. Check for a duplicate debt adjustment."
   ],
   [
    "Increase excess cash by BRL 100,000",
    "Keep operating requirements, debt and other assets fixed.",
    "Common equity rises by BRL 100,000 if that cash is accessible and excluded from operating value."
   ],
   [
    "Move equally spaced payments six months earlier",
    "Keep amounts and the flat annual effective rate r unchanged.",
    "Each affected present value rises by a factor of (1 + r)^0.5. Exclude an unchanged exit date from this comparison."
   ],
   [
    "Restate nominal cash flows in constant prices",
    "Deflate each payment and convert its rate consistently for inflation.",
    "The two present values agree within rounding tolerance."
   ],
   [
    "Cross-check using cash flow to equity",
    "Use the same borrowing path, tax benefits, leverage assumptions and nonoperating items.",
    "Explain any discrepancy between equity from FCFE and the equity bridge from FCFF."
   ],
   [
    "Raise occupancy by five percentage points",
    "Recalculate plan volumes, sales, staff, taxes and new capacity costs.",
    "Check that demand fits the schedule. Examine any margin loss caused by an extra shift or capacity investment."
   ],
   [
    "Change the tax regime",
    "Recalculate operating taxes and the tax benefit of interest for the affected periods.",
    "If interest leaves taxes unchanged, the modeled tax shield is zero."
   ],
   [
    "Move the valuation date",
    "Update opening balances, information cutoff, market inputs and the partial first period.",
    "Exclude elapsed cash flows and reconcile changes in value to updated information and timing."
   ]
  ],
  "examples": [
   {
    "title": "Illustrative five-year forecast · BRL thousands",
    "text": "For a fictional business, use annual EBITDA of 900, 1,064, 1,232, 1,331 and 1,410. Depreciation is 150, 160, 170, 180 and 190. Capex is 250, 240, 230, 220 and 215. Operating working capital increases by 50, 60, 56, 49 and 40. Assume a flat 34% operating tax on EBIT and no other adjustments. Year 1 FCFF = (900 − 150) × 0.66 + 150 − 250 − 50 = 345. Applying the same formula gives annual FCFF of 345.00, 456.64, 584.92, 670.66 and 740.20."
   },
   {
    "title": "Terminal value and discounting · BRL thousands",
    "text": "Assume end-of-year cash flows, WACC of 15%, growth of 5% and an incremental return of 20%. Reinvestment absorbs 5% ÷ 20% = 25% of after-tax operating profit. Year 6 profit = (1,410 − 190) × 0.66 × 1.05 = 845.46. Year 6 FCFF = 845.46 × 0.75 = 634.095. Terminal value at year 5 = 634.095 ÷ 0.10 = 6,340.95, or 4.50× year 5 EBITDA. The five discounted cash flows sum to 1,781.34 and the discounted terminal value is 3,152.57. Enterprise value is 4,933.91, of which 63.90% comes from the terminal period."
   },
   {
    "title": "Equity bridge · BRL thousands",
    "text": "Of 300 in cash, 100 is required to operate and 200 is excess. Gross debt of 1,200 therefore gives net debt of 1,000. Subtract a 150 claim omitted from the forecast and add a 400 property whose rental income was excluded. Common equity = 4,933.91 − 1,000 − 150 + 400 = 4,183.91."
   },
   {
    "title": "Illustrative BRL cost of capital",
    "text": "Assume a USD risk-free rate of 4.50%, beta of 1.10, mature-market equity premium of 4.23% and separate country adjustment of 3.24%. USD Ke = 4.50% + 1.10 × 4.23% + 3.24% = 12.393%. Long-run inflation of 3.5% in Brazil and 2% in the US gives BRL Ke = 1.12393 × 1.035 ÷ 1.02 − 1 ≈ 14.05%. With 70% equity and 30% debt costing 16%, WACC is 13.00% with a fully usable 34% interest tax benefit, or 14.63% without it. These are hypothetical inputs. Investigate why borrowing costs exceed Ke before using any similar estimate."
   },
   {
    "title": "Reverse valuation of a fictional studio",
    "text": "Assume an asking price of BRL 1,200,000 for all equity and BRL 200,000 of net debt. Required enterprise value is BRL 1,400,000. With immediate stable growth of 5% and WACC of 16%, next-year FCFF must reach BRL 154,000. Assume revenue taxes are already included in contribution, no further cash taxes apply and next-year net reinvestment is BRL 30,000. Required EBITDA is BRL 184,000. With BRL 48,000 monthly fixed costs and BRL 323 monthly contribution per plan, the minimum is (184,000 ÷ 12 + 48,000) ÷ 323 = 196.08, rounded up to 197 whole plans. That is 49.25% of 400 available plans. At 196 plans equity is about BRL 1,197,236. At 197 it reaches BRL 1,232,473. Test whether demand can support this and how growth continues when capacity fills. Every figure in this exercise is invented."
   }
  ]
 },
 "fpa": {
  "title": "FP&A",
  "stages": [
   {
    "title": "Decision and scope",
    "output": "A one-page brief naming the decision owner, deadline, key questions and forecast horizon.",
    "tasks": [
     {
      "id": "F1.1",
      "title": "Name the decision and owner",
      "kind": "Ask",
      "essential": true,
      "detail": "Write who needs to decide what, by when and what result would change their mind. Work back from that decision to the outputs, calculations and inputs."
     },
     {
      "id": "F1.2",
      "title": "Pick the questions for the summary",
      "kind": "Ask",
      "essential": true,
      "detail": "Ask which results the decision maker needs to see first. A language school, for example, may need separate occupancy thresholds for positive EBITDA, no fresh funding and positive net income."
     },
     {
      "id": "F1.3",
      "title": "Set the horizon and reporting frequency",
      "kind": "Adapt",
      "essential": true,
      "detail": "Use the shortest interval needed to catch a cash shortfall, then roll up quarters and years separately. A school opening in September 2030, for example, could use 36 monthly periods from September 2030 through August 2033."
     },
     {
      "id": "F1.4",
      "title": "Separate the key dates",
      "kind": "Detail",
      "essential": true,
      "detail": "Record incorporation, opening, first sale, model reference date and last closed period. A business registered on 15 June 2030 that plans to open on 1 September 2030 has pre-opening obligations to model."
     },
     {
      "id": "F1.5",
      "title": "Declare currency, scale and price basis",
      "kind": "Adapt",
      "essential": false,
      "detail": "Choose full currency units or thousands and nominal or constant prices. Repeat these choices on the cover and in each schedule header."
     },
     {
      "id": "F1.6",
      "title": "Agree on users and deliverables",
      "kind": "Ask",
      "essential": false,
      "detail": "Identify who changes inputs, reviews exceptions and reads the summary. Agree on spreadsheet software, reporting format and which decisions justify more detail."
     },
     {
      "id": "F1.7",
      "title": "Review the summary sketch",
      "kind": "Validate",
      "essential": false,
      "detail": "Show a rough layout with the decision, thresholds and key outputs. Ask the owner to explain the action they would take if a threshold were missed."
     }
    ]
   },
   {
    "title": "Data and reconciliation",
    "output": "A reconciled historical dataset, an opening balance sheet and a register of sources and gaps.",
    "tasks": [
     {
      "id": "F2.1",
      "title": "Send a tailored data request",
      "kind": "Ask",
      "essential": true,
      "detail": "Request editable files covering the full period with field definitions, reporting dates and units. For a new business, collect quotes, signed commitments and payments already made."
     },
     {
      "id": "F2.2",
      "title": "Collect documents that set the rules",
      "kind": "Ask",
      "essential": false,
      "detail": "Obtain incorporation records, price lists, discount policies, leases, employment terms, debt contracts and tax elections. In Brazil, check CNPJ registration, activity codes and effective dates with the accountant."
     },
     {
      "id": "F2.3",
      "title": "Create a source register",
      "kind": "Build",
      "essential": true,
      "detail": "Record the metric, source file and location, reporting date, date received, unit, owner and caveats. Preserve original extracts and map each account to one reporting line."
     },
     {
      "id": "F2.4",
      "title": "Reconcile the opening position",
      "kind": "Validate",
      "essential": true,
      "detail": "Tie sales to billings, receivables and collections, payroll to the ledger and debt to contracts. Reconcile bank statements to book cash at the same date and assign each unresolved difference an owner."
     },
     {
      "id": "F2.5",
      "title": "Label facts, estimates and examples",
      "kind": "Detail",
      "essential": false,
      "detail": "Distinguish reported results, signed commitments, management targets, estimates and illustrations. An unconfirmed expense should stay visible as an open estimate."
     },
     {
      "id": "F2.6",
      "title": "Check the level of detail against the data",
      "kind": "Detail",
      "essential": false,
      "detail": "Verify that records support the proposed split by product, channel or site. If a segment is missing, request evidence or aggregate it and document the limitation."
     },
     {
      "id": "F2.7",
      "title": "Identify unpriced commitments",
      "kind": "Ask",
      "essential": false,
      "detail": "List missing estimates for maintenance, marketing, software, insurance and professional fees. Assign each a provisional amount or range, owner and confirmation date."
     }
    ]
   },
   {
    "title": "Workbook design and controls",
    "output": "A workbook with a common calendar, an input convention and a visible model health check.",
    "tasks": [
     {
      "id": "F3.1",
      "title": "Designate one working model",
      "kind": "Build",
      "essential": true,
      "detail": "Record the official file link and preserve dated snapshots for comparison. Give the only editable workbook an unmistakable name, such as “Language school · Financial model (working file)”."
     },
     {
      "id": "F3.2",
      "title": "Separate inputs, calculations and outputs",
      "kind": "Build",
      "essential": true,
      "detail": "Organize the cover, assumptions, scenarios, operating schedules, financial statements, summary and checks in reading order. Show how each schedule feeds the next."
     },
     {
      "id": "F3.3",
      "title": "Align all periods",
      "kind": "Build",
      "essential": true,
      "detail": "Put the same month in the same column across schedules and freeze the row of actual period-end dates. Flag historical, forecast and partial periods explicitly."
     },
     {
      "id": "F3.4",
      "title": "Create an accessible formatting key",
      "kind": "Build",
      "essential": false,
      "detail": "One convention uses blue for inputs, black for formulas and green for links to other sheets. Add input labels and a distinct fill so readers can identify editable cells without relying on color."
     },
     {
      "id": "F3.5",
      "title": "Keep each assumption in one place",
      "kind": "Build",
      "essential": true,
      "detail": "Reference a single editable cell for each business assumption and copy consistent formulas across each row. Scan calculation areas for hard-coded prices, dates and rates and document intentional exceptions."
     },
     {
      "id": "F3.6",
      "title": "Break long formulas into steps",
      "kind": "Build",
      "essential": false,
      "detail": "Use separate rows for timing flags, rates, volumes and subtotals. Avoid circular references and unnecessary volatile functions, and confirm compatibility with the target spreadsheet version."
     },
     {
      "id": "F3.7",
      "title": "Standardize signs and units",
      "kind": "Build",
      "essential": false,
      "detail": "Choose a consistent expense and cash outflow convention. Label currency, percentage points, hours, seats, contracts and any change in scale beside the relevant figures."
     },
     {
      "id": "F3.8",
      "title": "Create a master error indicator",
      "kind": "Build",
      "essential": true,
      "detail": "Return a pass or fail for each control and publish the overall result on the cover, summary and frozen header. Introduce a known error in a test copy, verify the warning, then restore the original."
     },
     {
      "id": "F3.9",
      "title": "Make assumptions easy to edit",
      "kind": "Adapt",
      "essential": false,
      "detail": "Group inputs by topic, show valid ranges and keep permitted fields editable. Respect the user's access settings and use warnings on formulas only where agreed."
     },
     {
      "id": "F3.10",
      "title": "Turn the cover into a user guide",
      "kind": "Build",
      "essential": false,
      "detail": "Include purpose, update steps, active scenario, data cutoff, formatting key, check status and known limitations. Keep the financial indicators together on the summary."
     },
     {
      "id": "F3.11",
      "title": "Maintain a change log",
      "kind": "Detail",
      "essential": false,
      "detail": "Record the date, owner, reason and results affected by each revision. Use an ISO date and short description when naming snapshots so a reviewer can locate the prior baseline."
     },
     {
      "id": "F3.12",
      "title": "Centralize external data links",
      "kind": "Detail",
      "essential": false,
      "detail": "Bring external files into a controlled import area. Record refresh dates and flag missing columns, stale inputs and changed row counts before updating calculations."
     }
    ]
   },
   {
    "title": "Assumptions and scenarios",
    "output": "A dated assumption register and a scenario selector that changes every relevant output.",
    "tasks": [
     {
      "id": "F4.1",
      "title": "Document each assumption",
      "kind": "Build",
      "essential": true,
      "detail": "Display source, as-of date, unit and rationale beside the value. Add the owner, effective period and next review date for assumptions that could reverse the decision."
     },
     {
      "id": "F4.2",
      "title": "Build one scenario selector",
      "kind": "Build",
      "essential": true,
      "detail": "Place base, upside and downside values side by side. Use a validated selector with INDEX or CHOOSE and display the active scenario on every output."
     },
     {
      "id": "F4.3",
      "title": "Isolate scenario overrides",
      "kind": "Detail",
      "essential": false,
      "detail": "Keep temporary discounts, opening delays and credit losses in scenario-specific fields. A 4% base-case discount, for example, takes R$275.50 to R$264.48 without changing the list price or the other scenarios."
     },
     {
      "id": "F4.4",
      "title": "Date macroeconomic inputs",
      "kind": "Adapt",
      "essential": false,
      "detail": "Gather relevant inflation forecasts, wage agreements, lease indices, interest rates and exchange rates. Match the release date, currency, horizon and index to the contract or decision."
     },
     {
      "id": "F4.5",
      "title": "Distinguish percentage points from growth",
      "kind": "Detail",
      "essential": true,
      "detail": "Label the input as an absolute change or a relative growth rate. Moving from 25% to 30% occupancy is an increase of 5 percentage points or 20% relative growth."
     },
     {
      "id": "F4.6",
      "title": "Convert effective rates consistently",
      "kind": "Detail",
      "essential": false,
      "detail": "For a uniform monthly equivalent, use (1 + effective annual rate)^(1/12) − 1. An effective annual rate of 12% gives about 0.949% per month, which must compound back to 12% before rounding."
     },
     {
      "id": "F4.7",
      "title": "Set the timing of price and cost resets",
      "kind": "Adapt",
      "essential": false,
      "detail": "Give each price, wage, lease and supplier contract its own reset date, index and base. Check the period before, during and after each reset to detect duplicate increases."
     },
     {
      "id": "F4.8",
      "title": "Compare assumptions with external evidence",
      "kind": "Validate",
      "essential": false,
      "detail": "Compare growth, margins and productivity with relevant history and matched peers. Explain differences in size, geography, maturity, outsourcing and accounting treatment."
     },
     {
      "id": "F4.9",
      "title": "Challenge forecasting bias",
      "kind": "Detail",
      "essential": false,
      "detail": "Ask a second reviewer to build the downside case and identify evidence that would weaken the base case. Backtest a prior forecast using only information available at its original date."
     }
    ]
   },
   {
    "title": "Revenue, capacity and pricing",
    "output": "A revenue schedule by product that reconciles whole units sold with available capacity, realized prices and customer movements.",
    "tasks": [
     {
      "id": "F5.1",
      "title": "Calculate sellable capacity",
      "kind": "Build",
      "essential": true,
      "detail": "Multiply available hours by seats per slot and deduct downtime and reserves once. A classroom offering 250 × 8 × (1 − 10%) provides 1,800 monthly lesson slots."
     },
     {
      "id": "F5.2",
      "title": "Set a ramp for each product",
      "kind": "Build",
      "essential": true,
      "detail": "Keep starting utilization and monthly growth editable by product or site. Cap fulfilled demand at available capacity, record unmet demand and flag unavailable periods separately."
     },
     {
      "id": "F5.3",
      "title": "Translate plan mix into capacity use",
      "kind": "Build",
      "essential": true,
      "detail": "Weight each plan’s usage by its share and confirm that shares total 100%. A twice-weekly plan uses 2 × 52/12 ≈ 8.67 sessions per average month."
     },
     {
      "id": "F5.4",
      "title": "Round units and recompute utilization",
      "kind": "Detail",
      "essential": true,
      "detail": "Round contracts, people and classes to feasible whole units and rerun the capacity test. At 30% of 1,800 slots, 540 lessons at 13 a month imply 41.54 plans, and 42 plans use roughly 30.3% of capacity."
     },
     {
      "id": "F5.5",
      "title": "Count bundled revenue once",
      "kind": "Detail",
      "essential": false,
      "detail": "Charge each resource for the sessions used by a bundle and record one sale. Reconcile total revenue to contracts sold, including any allocation across services."
     },
     {
      "id": "F5.6",
      "title": "Separate list price from realized price",
      "kind": "Build",
      "essential": true,
      "detail": "Where discounts compound, multiply list price by (1 − plan discount), the applicable price adjustment factor and (1 − scenario discount). Confirm whether offers stack and when existing contracts reprice."
     },
     {
      "id": "F5.7",
      "title": "Reconcile customer movements and seasonality",
      "kind": "Build",
      "essential": false,
      "detail": "Closing customers equal opening customers plus new and returning customers less cancellations. If occupancy already determines the customer base, derive required additions and apply seasonality only once."
     },
     {
      "id": "F5.8",
      "title": "Separate booking, service and collection",
      "kind": "Detail",
      "essential": false,
      "detail": "Document when the customer commits, receives service, gets billed and pays. For a prepaid annual service, model the receipt, remaining performance obligation and revenue earned through delivery."
     },
     {
      "id": "F5.9",
      "title": "Test operational limits",
      "kind": "Validate",
      "essential": true,
      "detail": "In every scenario, check that commitments fit each resource, including peak hours. With no committed units, unit-driven revenue should fall to zero while independent fees follow their own terms."
     },
     {
      "id": "F5.10",
      "title": "Rebuild revenue independently",
      "kind": "Validate",
      "essential": false,
      "detail": "Multiply sold units by realized prices for a sample month and reconcile to reported sales. Compare revenue per active customer, floor area, staffed hour or employee with a credible reference."
     }
    ]
   },
   {
    "title": "Staffing and operating costs",
    "output": "An expense schedule tied to the contracts, activity and capacity decisions that trigger each cost.",
    "tasks": [
     {
      "id": "F6.1",
      "title": "Classify costs by behavior",
      "kind": "Build",
      "essential": true,
      "detail": "Distinguish committed, per-unit, revenue-linked and step costs. State the exact trigger for each step, such as adding a shift, instructor or site."
     },
     {
      "id": "F6.2",
      "title": "Cost the contracted schedule",
      "kind": "Build",
      "essential": true,
      "detail": "Multiply scheduled hours by simultaneous staff and the hourly rate. With the timetable unchanged, 250 × (3 + 1) × R$30 = R$30,000 per month even at zero sales."
     },
     {
      "id": "F6.3",
      "title": "Apply the correct engagement terms",
      "kind": "Detail",
      "essential": false,
      "detail": "For employees, include local payroll charges, leave, bonuses and benefits where applicable. Model contractors using their actual billing terms and keep owner compensation separate."
     },
     {
      "id": "F6.4",
      "title": "Include support roles",
      "kind": "Build",
      "essential": false,
      "detail": "Budget reception, cleaning, maintenance, coordination and administration. Identify services covered by an existing contract and work currently supplied by owners."
     },
     {
      "id": "F6.5",
      "title": "Schedule premises and overhead costs",
      "kind": "Build",
      "essential": true,
      "detail": "Model rent, building charges, property taxes, utilities, connectivity, insurance, software and professional services. Record start dates, concessions, minimum charges and reset rules."
     },
     {
      "id": "F6.6",
      "title": "Link variable costs to the correct base",
      "kind": "Build",
      "essential": true,
      "detail": "Apply commissions, card fees, payment charges, supplies and sales taxes to their contractual bases. Reconcile fees withheld at settlement and taxes imported from the tax schedule to avoid double deductions."
     },
     {
      "id": "F6.7",
      "title": "Price each capacity expansion",
      "kind": "Detail",
      "essential": false,
      "detail": "Use the activation date for an extra class, shift or room to trigger staffing, utilities, cleaning and maintenance. Include hiring lead times and minimum hours where relevant."
     },
     {
      "id": "F6.8",
      "title": "Split launch and ongoing marketing",
      "kind": "Build",
      "essential": false,
      "detail": "Budget pre-opening campaigns separately from recurring acquisition and retention spend. Compare the implied customer acquisition cost with the number of new paying customers."
     },
     {
      "id": "F6.9",
      "title": "Investigate unusually high EBITDA",
      "kind": "Validate",
      "essential": true,
      "detail": "Check bundles, discounts, capacity limits, full scheduled staffing, support functions, maintenance, rent, marketing, owner pay, fees and taxes. Compare the resulting margin with matched peers and explain the gap."
     }
    ]
   },
   {
    "title": "Taxes and effective dates",
    "output": "One dated tax schedule that reconciles amounts accrued, liabilities, recoverable balances and cash settlements.",
    "tasks": [
     {
      "id": "F7.1",
      "title": "Confirm the actual tax election",
      "kind": "Ask",
      "essential": true,
      "detail": "Ask the accountant to confirm the jurisdiction, activity, tax regime, election date and period covered. In Brazil, a company’s ME classification alone does not establish which tax regime it uses."
     },
     {
      "id": "F7.2",
      "title": "Build a dated rate table",
      "kind": "Build",
      "essential": true,
      "detail": "For each tax, store the base, rate, start and end dates, and source. Change one rate and confirm that prior periods stay intact and subsequent liabilities and payments follow the applicable dates."
     },
     {
      "id": "F7.4",
      "title": "Verify payroll eligibility for factor R",
      "kind": "Detail",
      "essential": false,
      "detail": "Check salaries, owner remuneration, eligible charges and reference periods with the accountant. Avoid treating corporate contractor invoices as eligible payroll by default."
     },
     {
      "id": "F7.3",
      "title": "Model the effective Simples Nacional rate",
      "kind": "Detail",
      "essential": false,
      "detail": "If applicable, establish the correct revenue history, start-up rules, schedule and factor R classification. Recalculate the effective rate as the tax base and relevant thresholds change."
     },
     {
      "id": "F7.6",
      "title": "Schedule Brazilian tax reform by period",
      "kind": "Adapt",
      "essential": false,
      "detail": "Where relevant, establish effective dates, rates and credit rules for CBS and IBS. Confirm whether collection falls under the unified DAS payment or the regular regime for the elected period."
     },
     {
      "id": "F7.7",
      "title": "Isolate the effect of CBS and IBS",
      "kind": "Build",
      "essential": false,
      "detail": "First hold customer prices and volumes constant while changing tax treatment. Then test price pass-through, demand response and the timing of credits and payments."
     },
     {
      "id": "F7.8",
      "title": "Check profit and distribution taxes",
      "kind": "Detail",
      "essential": false,
      "detail": "Verify presumed tax bases, applicable thresholds, taxable adjustments, loss utilization and withholding under the relevant regime. Separate corporate tax expenses from owner distributions and taxes withheld for recipients."
     },
     {
      "id": "F7.5",
      "title": "Separate tax expense from settlement",
      "kind": "Detail",
      "essential": true,
      "detail": "Reconcile closing tax payable to opening payable plus current assessments, less payments and other documented adjustments. Track recoverable credits and payment dates separately."
     },
     {
      "id": "F7.9",
      "title": "Reconcile the effective tax burden",
      "kind": "Validate",
      "essential": true,
      "detail": "Compare taxes to their relevant bases and verify a representative month against an independent calculation. Inspect bracket changes, losses, credits and effective dates before accepting a sudden movement."
     }
    ]
   },
   {
    "title": "Working capital and liquidity",
    "output": "A collection and payment schedule linked to the balance sheet, with a defined minimum cash reserve.",
    "tasks": [
     {
      "id": "F8.1",
      "title": "Request settlement terms by channel",
      "kind": "Ask",
      "essential": false,
      "detail": "Obtain payment mix, collection dates, settlement lags, transaction fees and the cost of early settlement. Include installments, bank transfers, cards and recurring payments."
     },
     {
      "id": "F8.2",
      "title": "Schedule accounts receivable",
      "kind": "Build",
      "essential": true,
      "detail": "Map each billing cohort to collections, processor fees, write-offs and outstanding invoices. Reconcile opening receivables plus new billings to settlements, adjustments and closing receivables."
     },
     {
      "id": "F8.3",
      "title": "Model losses, reversals and refunds",
      "kind": "Build",
      "essential": false,
      "detail": "Separate expected credit losses, chargebacks, cancellations and refunds from price discounts. Identify whether each item reverses revenue, creates an expense or affects only timing."
     },
     {
      "id": "F8.4",
      "title": "Schedule payments by expense",
      "kind": "Build",
      "essential": true,
      "detail": "Apply agreed pay dates to wages, contractors, rent, suppliers and taxes. Include opening liabilities and show which costs are paid in advance or in arrears."
     },
     {
      "id": "F8.5",
      "title": "Track prepayments and deposits",
      "kind": "Detail",
      "essential": false,
      "detail": "Recognize advance receipts as obligations until service is delivered. Record refundable lease deposits as cash outflows and test whether and when they can be recovered."
     },
     {
      "id": "F8.6",
      "title": "Model stock where relevant",
      "kind": "Build",
      "essential": false,
      "detail": "Use expected daily consumption at cost, target days of cover, minimum purchases and shrinkage. Reconcile opening stock plus purchases less usage and losses to closing stock."
     },
     {
      "id": "F8.7",
      "title": "Set a minimum cash policy",
      "kind": "Adapt",
      "essential": true,
      "detail": "Express the reserve as a fixed amount or months of specified costs. Include it in the funding test and show the first date the balance falls below the policy."
     },
     {
      "id": "F8.8",
      "title": "Check implied collection and payment periods",
      "kind": "Validate",
      "essential": false,
      "detail": "Divide average receivables, payables or inventory by credit sales, credit purchases or cost of sales respectively, then multiply by days in the period. Extending collection terms by 30 days should change cash timing and leave EBITDA unchanged if fees and losses stay fixed."
     }
    ]
   },
   {
    "title": "Capital spending and financing",
    "output": "Asset and debt schedules that reconcile funding sources, spending and ending balances by period.",
    "tasks": [
     {
      "id": "F9.1",
      "title": "Request a capital spending plan",
      "kind": "Ask",
      "essential": true,
      "detail": "List construction, equipment, furniture, software and other material purchases. Capture quotes, timing, payment terms and whether each item qualifies for capitalization."
     },
     {
      "id": "F9.2",
      "title": "Budget pre-opening expenditure",
      "kind": "Build",
      "essential": true,
      "detail": "Include rent during construction, staff training, launch advertising, permits and professional fees. Distinguish amounts already paid, commitments still due and unapproved estimates."
     },
     {
      "id": "F9.3",
      "title": "Roll forward fixed assets",
      "kind": "Build",
      "essential": false,
      "detail": "For each asset class, reconcile opening carrying value plus additions less depreciation, impairments and the carrying value of disposals to closing value. Record when each asset becomes available for use, useful life and residual value."
     },
     {
      "id": "F9.4",
      "title": "Plan for replacement spending",
      "kind": "Detail",
      "essential": false,
      "detail": "Estimate replacement dates and costs from actual wear, maintenance history and asset lives. Distinguish spending needed to sustain output from spending that adds capacity."
     },
     {
      "id": "F9.5",
      "title": "Build a schedule for each borrowing",
      "kind": "Build",
      "essential": true,
      "detail": "Record drawdowns, grace periods, interest rates, principal payments, fees, guarantees and applicable taxes. Reconcile opening debt plus borrowing and capitalized charges less principal repaid to closing debt."
     },
     {
      "id": "F9.6",
      "title": "Calculate interest without circular references",
      "kind": "Detail",
      "essential": false,
      "detail": "Use contractual accrual dates and relevant outstanding balances. If opening debt approximates the interest base, test the approximation in a month with a large drawdown or repayment."
     },
     {
      "id": "F9.7",
      "title": "Separate owner funding and payouts",
      "kind": "Build",
      "essential": false,
      "detail": "Record the date and terms of equity contributions and shareholder loans separately. Apply payout limits, financing covenants and the minimum cash requirement before projecting distributions."
     },
     {
      "id": "F9.8",
      "title": "Reconcile sources and uses",
      "kind": "Validate",
      "essential": true,
      "detail": "Tie opening funds, confirmed equity, debt and net operating cash to start-up costs, capital spending, other uses and ending cash. Avoid counting working capital twice and show any unfunded balance explicitly."
     }
    ]
   },
   {
    "title": "Integrated financial statements",
    "output": "Linked financial statements, an EBITDA-to-cash reconciliation and the peak funding gap on the decision summary.",
    "tasks": [
     {
      "id": "F10.1",
      "title": "Link the income statement",
      "kind": "Build",
      "essential": true,
      "detail": "Pull gross sales, deductions, operating costs, EBITDA, depreciation and amortization, finance results, income taxes and net income from their schedules. Keep operational assumptions out of statement totals."
     },
     {
      "id": "F10.2",
      "title": "Build the cash flow statement",
      "kind": "Build",
      "essential": true,
      "detail": "Separate operating, investing and financing movements and show relevant exchange-rate effects. Carry each closing cash balance forward as the next opening balance."
     },
     {
      "id": "F10.3",
      "title": "Build the balance sheet",
      "kind": "Build",
      "essential": false,
      "detail": "Link cash, receivables, inventories, fixed assets, payables, deferred revenue, taxes, wages, debt and equity to their schedules. Carry earnings, distributions and owner contributions through equity."
     },
     {
      "id": "F10.4",
      "title": "Verify the accounting equation",
      "kind": "Validate",
      "essential": true,
      "detail": "Check that assets less liabilities and equity equal zero within a documented rounding tolerance in every period and scenario. Trace any mismatch to its source schedule."
     },
     {
      "id": "F10.5",
      "title": "Reconcile cash independently",
      "kind": "Validate",
      "essential": true,
      "detail": "Match ending cash on the cash flow statement to balance sheet cash. Recompute the change from operating, investing, financing and any relevant exchange-rate effects."
     },
     {
      "id": "F10.6",
      "title": "Bridge EBITDA to earnings and cash",
      "kind": "Build",
      "essential": true,
      "detail": "Reconcile EBITDA to net income through depreciation, amortization, financing, other items and applicable income taxes. Adjust earnings for noncash items and operating working capital, then add investing and financing cash flows."
     },
     {
      "id": "F10.7",
      "title": "Measure peak funding needs",
      "kind": "Build",
      "essential": true,
      "detail": "For each date, subtract cash before new funding from the required reserve. The funding requirement is the greater of zero and the largest shortfall, reported with its date and any commitments already included."
     },
     {
      "id": "F10.8",
      "title": "Build the decision summary",
      "kind": "Build",
      "essential": false,
      "detail": "Show the active scenario, reporting period, model health, key indicators and recommended action. For a capacity-driven business, show utilization by activity next to dynamic break-even thresholds and the month of greatest cash pressure."
     }
    ]
   },
   {
    "title": "Scenarios and break-even tests",
    "output": "A set of reproducible operating thresholds and sensitivities that recalculate after input changes.",
    "tasks": [
     {
      "id": "F11.1",
      "title": "Define separate break-even questions",
      "kind": "Build",
      "essential": true,
      "detail": "Test positive EBITDA, no additional funding, positive net income and positive monthly cash generation independently. A cash balance above the reserve can coexist with a monthly cash outflow."
     },
     {
      "id": "F11.2",
      "title": "Write the pass criteria",
      "kind": "Build",
      "essential": false,
      "detail": "Specify the scenario, date range, initial cash, reserve and whether the condition must hold every month. For example, test equal, constant utilization in every classroom from January 2031 through August 2033 with earlier funding needs covered."
     },
     {
      "id": "F11.3",
      "title": "Sweep the full feasible range",
      "kind": "Build",
      "essential": true,
      "detail": "Recalculate each period for a grid of candidate values, such as 0% to 100% utilization in 0.1 percentage point steps. Return the first passing value from the linked grid and retain the full results for review."
     },
     {
      "id": "F11.4",
      "title": "Test the threshold boundary",
      "kind": "Validate",
      "essential": true,
      "detail": "Verify that the threshold passes and the immediately preceding feasible step fails, unless the minimum already passes. Check higher values for fresh failures when a new staffing or tax threshold is crossed."
     },
     {
      "id": "F11.5",
      "title": "Flag infeasible targets",
      "kind": "Detail",
      "essential": false,
      "detail": "If no value up to full capacity passes, report that the current structure cannot meet the target. Distinguish infeasibility from missing inputs or a failed calculation."
     },
     {
      "id": "F11.6",
      "title": "Keep nonlinear effects in the test",
      "kind": "Detail",
      "essential": false,
      "detail": "Recalculate whole contracts, capacity additions, staffing steps, effective taxes and settlement lags for every trial. A continuous contribution-margin calculation is only a cross-check where these rules matter."
     },
     {
      "id": "F11.7",
      "title": "Map combinations of operating levels",
      "kind": "Detail",
      "essential": false,
      "detail": "When products mature at different speeds, vary each utilization rate independently. Show which combinations meet the decision criteria and respect shared staffing or facilities."
     },
     {
      "id": "F11.8",
      "title": "Rank the main sensitivities",
      "kind": "Build",
      "essential": false,
      "detail": "Vary price, utilization, wages and rent one at a time and record the effect on EBITDA and minimum cash. Cross the two largest drivers in a grid, then test a coherent downside scenario."
     },
     {
      "id": "F11.9",
      "title": "Explain why the thresholds differ",
      "kind": "Detail",
      "essential": false,
      "detail": "Depreciation, interest and taxes separate EBITDA from earnings. Prior cash surpluses may cover a weak month, reducing the utilization needed to avoid new contributions."
     },
     {
      "id": "F11.10",
      "title": "Measure the margin of safety",
      "kind": "Validate",
      "essential": false,
      "detail": "For a common utilization basis, report planned utilization minus the threshold in percentage points. Divide that gap by planned utilization for a relative margin of safety when the denominator is positive."
     }
    ]
   },
   {
    "title": "Budget, forecast and monthly close",
    "output": "An approved baseline, a repeatable monthly close and a forecast update with documented actions and owners.",
    "tasks": [
     {
      "id": "F12.1",
      "title": "Freeze the approved budget",
      "kind": "Build",
      "essential": true,
      "detail": "Save an immutable, dated baseline with the agreed assumptions and sign-off. Preserve it during later forecast revisions."
     },
     {
      "id": "F12.6",
      "title": "Set materiality thresholds",
      "kind": "Detail",
      "essential": false,
      "detail": "Define reporting thresholds by account in currency and percentage terms. For each material variance, report its cause, duration, remaining impact, action, owner and due date."
     },
     {
      "id": "F12.7",
      "title": "Reconcile the monthly close",
      "kind": "Validate",
      "essential": true,
      "detail": "Reconcile bank, billing, payroll and tax records, post accruals and check cutoffs. Obtain approval for the actuals before updating the forecast. Keep the previous forecast intact."
     },
     {
      "id": "F12.2",
      "title": "Keep actuals and forecasts separate",
      "kind": "Build",
      "essential": true,
      "detail": "Load closed periods into an actuals area and use the cutoff date to select actuals or forecasts for reporting. Retain the previous forecast so its accuracy can be measured."
     },
     {
      "id": "F12.4",
      "title": "Explain price, volume and mix",
      "kind": "Build",
      "essential": false,
      "detail": "Start with budget revenue, then substitute actual total units, actual product shares and actual prices in that order. The three successive changes must reconcile to the total variance, with new or discontinued products explained separately."
     },
     {
      "id": "F12.8",
      "title": "Measure forecast error and bias",
      "kind": "Validate",
      "essential": false,
      "detail": "Compare forecasts at the same lead time using absolute error and signed forecast minus actual. For a portfolio, divide total absolute error by total absolute actuals where meaningful and use currency errors when the denominator is zero."
     },
     {
      "id": "F12.3",
      "title": "Roll the forecast forward",
      "kind": "Build",
      "essential": false,
      "detail": "After each close, revise the key drivers and extend the rolling horizon to the agreed length, often at least 12 months. Save the forecast as it stood before the new actuals arrived."
     },
     {
      "id": "F12.5",
      "title": "Compare three baselines",
      "kind": "Build",
      "essential": false,
      "detail": "Compare actuals with budget for performance, actuals with the last frozen forecast for accuracy, and the new forecast with the old one for changes in outlook. Show monthly and year-to-date results."
     },
     {
      "id": "F12.9",
      "title": "Stress-test before release",
      "kind": "Validate",
      "essential": true,
      "detail": "Test no sales, full capacity, double list prices, a delayed opening and slower collections. Write the expected result before each test, compare with the model and restore the baseline."
     },
     {
      "id": "F12.10",
      "title": "Audit hard-coded values and formulas",
      "kind": "Validate",
      "essential": false,
      "detail": "Scan calculation ranges for constants and compare formulas at the first month, year boundary and last month. Ask an independent reviewer to rebuild a material revenue or cash calculation."
     },
     {
      "id": "F12.11",
      "title": "Hand over the model and its limits",
      "kind": "Build",
      "essential": false,
      "detail": "Update the cover, source register, assumptions, change log and unresolved issues. Ask the next user to change one input, explain the impact and restore the original scenario."
     }
    ]
   }
  ],
  "reminders": [
   "Start with the decision and the outputs that will change it.",
   "Keep one working model, dated snapshots and a clear change log.",
   "Enter each assumption once with its source, date, unit and rationale.",
   "Calculate usable capacity before forecasting sales. Show unmet demand separately.",
   "Label growth unambiguously. A move from 25% to 30% is 5 percentage points or 20% relative growth.",
   "Round indivisible units and recalculate actual utilization.",
   "Keep contracted staffing costs in place when demand falls and the schedule is unchanged.",
   "Separate list prices, contract resets, plan discounts and scenario overrides.",
   "Maintain one effective-dated tax table and separate accruals from settlements.",
   "Ask separate questions about operating profit before depreciation and amortization, net income and cash.",
   "Recalculate break-even thresholds across feasible values and verify the preceding step.",
   "Build controls from the start and surface the master result on the cover and summary."
  ],
  "request": "Please confirm the decision, owner, deadline, forecast horizon and questions the summary needs to answer. Send editable records for the full reporting period, including definitions, units and extraction dates. Remove unnecessary personal identifiers.\n\nCompany and contracts — Please include registration and activity records, planned opening and first billing dates, current tax elections and effective dates, and material lease, staffing and supplier agreements with renewal and termination terms.\n\nSales and operations — Please send prices, plans, usage frequency, discounts, capacity by resource, schedules, blocked periods and monthly sales, active contracts, renewals and cancellations by product. Include payment mix, chargebacks, fees, settlement terms and early collection costs.\n\nCosts — Please provide staffing by role, engagement type, rate, hours and benefits, as well as fixed costs, variable costs, marketing and known items awaiting quotes.\n\nInvestment and funding — Please send quotes, payment schedules, pre-opening costs paid or due, debt terms, guarantees, owner contributions or loans and the minimum cash reserve.\n\nHistorical results — For an operating business, please provide monthly trial balances, financial statements, bank reconciliations, open receivables and payables, sales exports, the approved budget and the last forecast. Ideally include 24–36 months where available. For a new venture, flag estimates separately from signed commitments.",
  "changes": [
   [
    "Set utilization to zero",
    "Unit-based sales disappear. Scheduled labor and fixed costs remain.",
    "If there is no other revenue or variable cost, EBITDA equals the negative of committed operating costs."
   ],
   [
    "Set utilization to 100%",
    "Fulfilled demand reaches the highest feasible whole-unit volume.",
    "Verify that no resource exceeds sellable capacity and explain any unused slots."
   ],
   [
    "Double list prices",
    "If all sales reprice immediately and units and percentage discounts stay fixed, revenue doubles.",
    "Recalculate tiered fees and taxes independently and check price-protected contracts."
   ],
   [
    "Change only the base discount",
    "Only base-case realized prices and dependent results change.",
    "Switch scenarios and verify that other cases and list prices are unchanged."
   ],
   [
    "Put all sales into one plan",
    "Capacity use reflects the selected plan’s frequency.",
    "Multiply whole contracts by monthly usage and recalculate utilization."
   ],
   [
    "Change one hourly rate",
    "Only the affected labor cost and dependent totals change at fixed hours.",
    "Divide affected cost by paid staff-hours to recover the rate."
   ],
   [
    "Extend the operating schedule",
    "New capacity and related labor charges follow the agreed schedule.",
    "Compare added slots with added staff-hours and check minimum commitments."
   ],
   [
    "Change a dated tax rate",
    "Only covered tax periods and related settlements change.",
    "Compare the prior, effective and payment periods."
   ],
   [
    "Delay receipts by 30 days",
    "Cash falls and receivables rise until settlement.",
    "Check that EBITDA stays unchanged with constant fees, prices and losses."
   ],
   [
    "Increase capital spending",
    "Investment outflows and funding needs can change. Depreciation follows the in-service date.",
    "Check that a capitalized purchase alone leaves EBITDA unchanged."
   ],
   [
    "Increase the borrowing rate",
    "Interest expense and cash service change while EBITDA remains unchanged.",
    "Recalculate interest on the contractual balance for the accrual period."
   ],
   [
    "Delay opening one month",
    "Sales start later and some pre-opening expenses continue.",
    "Check each contract start date, cash trough and lost selling periods within the fixed horizon."
   ],
   [
    "Move the actuals cutoff",
    "Closed months display actuals and future months retain the forecast.",
    "Annual flows equal actuals to date plus the remaining forecast. Verify the approved budget is intact."
   ],
   [
    "Switch scenarios",
    "Inputs, scenario labels and all dependent reports change together.",
    "Confirm that structural checks pass and switching back restores the original outputs."
   ]
  ],
  "examples": [
   {
    "title": "Fictional school · Convert available slots into plans",
    "text": "A classroom offers 250 hours × 8 seats × (1 − 10% reserved) = 1,800 sellable monthly lesson slots. At 30% utilization, 540 slots divided by (3 weekly lessons × 52/12) give 41.54 plans. Rounding up to 42 plans produces 30.3% effective utilization."
   },
   {
    "title": "Fictional school · Separate pricing from staffing",
    "text": "R$275.50 × (1 − 4%) = R$264.48 in the base case, with list prices untouched. With 250 timetabled hours, three teachers and one teaching assistant on duty cost 250 × 4 × R$30 = R$30,000 monthly. At zero sales, the same contracted hours still cost R$30,000."
   },
   {
    "title": "Fictional school · Four utilization thresholds",
    "text": "A scenario tested equal, constant occupancy in every classroom from January 2031 through August 2033 in 0.1 percentage point steps, with earlier funding needs covered. The reported minima were 51.3% for positive monthly EBITDA, 50.4% for no fresh funding, 54.8% for positive monthly net income and 53.2% for positive monthly cash generation. At 55%, all three primary targets passed on a whole-percentage basis. These figures are invented to show how to report the result. Rerun the test for the current assumptions."
   },
   {
    "title": "Illustration · Break even on contribution margin",
    "text": "With R$48,000 monthly fixed costs, a R$380 price and variable costs of 15%, each plan contributes R$323. Exact break-even is 48,000 ÷ 323 ≈ 148.61 plans. With 400 available plans, 149 sales represent 37.25% utilization. EBITDA is −R$196 at 148 sales and +R$127 at 149."
   },
   {
    "title": "Illustration · Reconcile the sales variance",
    "text": "Budget sales of 100 A at R$400 and 50 B at R$250 total R$52,500. Actual sales of 90 A at R$410 and 80 B at R$240 total R$56,100. At the budget mix and average price, 20 additional units add R$7,000. The actual mix at budget prices reduces sales by R$3,500. Repricing actual units adds R$100. The three effects sum to the R$3,600 variance."
   },
   {
    "title": "Illustration · Explain earnings and cash",
    "text": "Assume no taxes or other movements. R$20,000 of EBITDA less R$6,000 of depreciation and R$3,000 of interest leaves R$11,000 of net income. Add back R$6,000 of depreciation and subtract R$4,000 of additional operating working capital, R$5,000 of capital spending and R$7,000 of principal repayments. Cash increases by R$1,000."
   }
  ]
 }
};

const REF={
sources:[
["CFI","FP&A modeling best practices","Structure the model around business decisions, assumptions and review.","https://corporatefinanceinstitute.com/resources/fpa/fp-a-modeling-best-practices/"],
["CFI","Forecasting practices","Quantify the drivers, challenge inputs and evaluate forecast accuracy.","https://corporatefinanceinstitute.com/resources/team-development/best-forecasting-practices-for-finance-teams/"],
["CFA Institute","Company analysis and forecasting","Compare bottom-up estimates with market size, investment and financing capacity.","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/company-analysis-forecasting"],
["CFA Institute","Free cash flow valuation","Pair firm and shareholder cash flows with the right discount rates and terminal conventions.","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation"],
["CFA Institute","Private company valuation","Test owner compensation, control rights and marketability adjustments.","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/private-company-valuation"],
["CFA Institute","Market multiples","Align enterprise or equity value with the appropriate denominator and period.","https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-based-valuation-price-enterprise-value-multiples"],
["ICAEW","Financial Modelling Code","Separate input errors, formula checks and business warnings. Plan for review.","https://www.icaew.com/-/media/corporate/files/technical/technology/excel/financial-modelling-code.ashx"],
["FAST","The FAST Standard","Keep calculations short, structured and easy to trace.","https://fast-standard.org/the-fast-standard/"],
["NYU Stern","Country risk premiums","Check the date and geographic exposure before selecting an equity risk premium.","https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ctryprem.html"],
["NYU Stern","Industry data","Match the region, business mix, accounting basis and sample year.","https://pages.stern.nyu.edu/adamodar/New_Home_Page/datacurrent.html"],
["Banco Central do Brasil","Focus survey","Use the forecast vintage that was available on the model date.","https://www.bcb.gov.br/controleinflacao/relatoriofocus"],
["Banco Central do Brasil","Policy rate history","Use for historical monetary policy context. Model debt against actual financing terms.","https://www.bcb.gov.br/controleinflacao/historicotaxasjuros"],
["ANBIMA","Brazilian yield curves","Match tenor, indexation and date. Identify any sovereign risk embedded in the curve.","https://www.anbima.com.br/informacoes/est-termo/CZ.asp"],
["CVM","Annual company filings","Check the reporting entity, currency scale and restatements.","https://dados.cvm.gov.br/dataset/cia_aberta-doc-dfp"],
["CVM","Interim company filings","Separate the quarter from year-to-date data before calculating trailing figures.","https://dados.cvm.gov.br/dataset/cia_aberta-doc-itr"],
["Receita Federal","Simples Nacional Q&A","Check the current edition, activity, eligible payroll and effective dates with the accountant.","https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/PerguntaoSN.pdf"],
["NYU Stern","Growth and reinvestment","Test the capital required to sustain stable growth.","https://pages.stern.nyu.edu/adamodar/New_Home_Page/valquestions/growth.htm"],
["IBGE","IPCA index","Use the index for the actual contractual adjustment window.","https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9256-indice-nacional-de-precos-ao-consumidor-amplo.html"],
["Receita Federal","Brazilian tax transition","Recheck elections, implementation dates and treatment of IBS and CBS before relying on a scenario.","https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/simples-nacional-2027-entenda-os-novos-prazos-e-faca-sua-escolha-com-consciencia-e-tranquilidade/"]
],
market:[
["Operating drivers","Signed contracts, schedules, sales ledger","Use observed price, retention, utilization and mix by channel. Test physical limits before importing peer margins.",0],
["Inflation & FX","Focus · as of the forecast date","Log vintage, forecast year, unit, average vs. year-end and reset date. A survey is an expectation, not a realized index.",10],
["Contract resets","IBGE · published IPCA","Use the specified index, window, delay and anniversary. Check the month before and after the reset.",17],
["Borrowing","Bank offer & BCB","Capture fees, term, collateral and effective rate. Convert annual effective rates with (1+r)^(1/12) − 1 for monthly flows.",11],
["Discount curve","ANBIMA · valuation date","Choose a curve matching duration, currency and nominal or real terms. Document the default-risk adjustment.",12],
["Country risk","NYU Stern · 5 Jan 2026 example","Brazil: 3.24% country premium within a 7.47% total equity premium. The implied mature-market component is 4.23%. Refresh the vintage and never add the country premium twice.",8],
["Peer beta & returns","NYU Stern · industry sample","Select comparable operations. Align leverage and leases, then relever the unlevered beta using a justified capital structure.",9],
["Peer multiples","CVM · last public filings","Use consistent periods, segments and enterprise-to-equity adjustments. Show exclusions and the spread of observations.",13],
["Brazilian taxes","Receita Federal · tax period","Establish actual regime, activity, history, credits and eligibility. Confirm whether interest produces any usable tax benefit.",15],
["Tax transition","Receita Federal · effective date","Maintain a dated rule table. Compare price held fixed with tax passed through, including receipt and payment timing.",18]
],
tools:[
["Workbook control","Give every editable assumption one home. Use dates rather than month names. Freeze the approved baseline and keep an auditable change log."],
["Time & units","Reconcile monthly flows to annual totals, use period-end balance sheet amounts and weight utilization by available capacity. State BRL vs. BRL thousands and % vs. percentage points."],
["Formula review","Compare the first, middle, last and rollover columns. Check broken links, hidden rows, circular references, hardcoded rates and formulas that turn all errors into zeros."],
["Excel & Sheets","Confirm separators, function availability, number formats, links, visible filters and recalc settings on the actual delivery platform. NPV usually starts at period one. Add the time-zero outlay separately or use dated cash flows consistently."],
["Approval","Separate model errors from economic alerts. Assign an owner and deadline to unresolved items, rerun boundary tests and ask another person to rebuild one period from the original documents."]
],
extras:[
["Capacity & pricing","A feasible schedule, realized price and operating breakpoints.",["Rebuild saleable capacity by resource","Subtract unavailable slots once. Apply plan frequency and verify integer demand during peak hours."],["Stress simultaneous demand","Count a bundle once in revenue and against every resource it consumes."],["Test the zero-volume month","Keep guaranteed hours and fixed retainers. Reconcile the resulting cash requirement."]],
["Recurring revenue","A cohort bridge from active customers to earned revenue.",["Reconcile customers","Opening + new + reactivated − lost = closing. Separate plan migration from acquisition."],["Build a revenue bridge","Separate new, expansion, contraction and churn. Match recognition to the service period."],["Check prepaid plans","Roll forward deferred revenue and compare earned revenue with cash receipts."]],
["Capital raise","A funding calendar and post-money ownership table.",["Identify the cash shortfall","Compare the minimum cash balance to the reserve in every period."],["Separate primary and secondary proceeds","Model the investor payment received by the company independently of payments to selling owners."],["Rebuild diluted ownership","Apply rights, options and preferences. Reconcile proceeds, outstanding shares and ownership to 100%."]],
["Expansion case","Incremental cash flows and a decision threshold.",["Define the counterfactual","Project the business without the expansion on the same timeline."],["Build incremental cash flows","Include ramp-up, displaced sales, working capital, new hires and replacement spending."],["Check value and liquidity","Compare discounted incremental cash with the worst pre-financing shortfall."]],
["Lease treatment","A consistent lease policy across cash flow, financing and peers.",["Inventory lease terms","Record break clauses, indexation, payments, renewal and remaining life."],["Choose one valuation convention","Keep rent in operating expenses or model it as financing with matching adjustments."],["Reconcile comparables","Check EBITDA, debt, reinvestment and cash flow for double counting."]],
["Independent review","A signed review record and a list of remaining risks.",["Rebuild one period","Reproduce revenue, costs, tax and cash from original evidence without model formulas."],["Challenge the decision","Identify the smallest justified change that would reverse the recommendation."],["Close critical checks","Record the reviewer, correction and retest for each failure."]]
]};


// The same choices drive the project form, Markdown contract and agent prompt.
