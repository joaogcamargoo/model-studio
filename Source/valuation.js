// An approach owns its scoping work. Optional methods remain independent choices.
// DCF and LBO use the same multi-block models as the standalone shortcuts.
const valuationApproaches={
 income:['dcf','MDdm','MCapIncome','MRoyalty','MExcess','MEva'],
 market:['MTrading','MPrecedent'],
 assetBased:['MNav','MReplace','MLiquidate'],
 deals:['lbo','MOption']
};
// These are the essential calculation chains, not the presentation blocks of
// the larger presets. The final node supplies the comparison.
const valuationChains={
 dcf:['MFcf','MDiscount','MTerminal','Bdcf','MValue'],
 lbo:['MEntry','MDebt','MFunding','MSweep','MExit','MReturns']
};
const valuationResult=key=>valuationChains[key]?.at(-1)||key;
const hasValuationBlocks=stages=>stages.some(s=>Object.hasOwn(valuationTrail,s.id));
function selectedValuationMethod(p,ids,key){
 if(ids.has(valuationResult(key)))return true;
 if(key==='dcf'&&ids.has('Bdcf'))return true;
 return !!valuationChains[key]&&p.owners?.presets.includes(key);
}
function valuationPack(id,basis,en,pt,description,descricao){
 return {id,group:'val',title:modelText(en,pt),description:modelText(description,descricao),
  keys:['MTime','MData','MInputs','MDrivers',basis,'MDash'],basis};
}
const valuationPacks=[
 valuationPack('income','MIncomeBasis','Income approach','Abordagem da renda',
  'Define the income stream, claim and risk. Choose how to convert future benefits to present value.',
  'Defina os benefícios, os direitos e o risco. Escolha como trazer os fluxos futuros a valor presente.'),
 valuationPack('market','MMarketBasis','Market approach','Abordagem de mercado',
  'Set comparability criteria and a consistent date, metric and ownership basis before choosing market evidence.',
  'Defina os critérios de comparação, a data, a métrica e a participação antes de escolher as evidências de mercado.'),
 valuationPack('assetBased','MAssetBasis','Asset-based approach','Abordagem patrimonial',
  'Reconcile the asset and liability register and choose the premise for valuing the holdings.',
  'Concilie o inventário de ativos e passivos e escolha a premissa de avaliação do patrimônio.'),
 valuationPack('deals','MDealBasis','Deals & options','Transações e opções',
  'Define who owns the claim, the contractual rights, decision dates and constraints on the investment.',
  'Identifique o titular, os direitos contratuais, as datas de decisão e as restrições ao investimento.')
];
const valuationTrail={},valuationLinks=[];
function registerValuationBlocks(){
 function link(from,to,title,detail){
  modelingRows.find(row=>row.block.id===to).block.inputs.push(from);
  valuationLinks.push([from,to,title,detail]);
 }
 function add(id,icon,en,pt,aliases,output,trail,evidence,tasks){
  const pack=valuationPacks.find(p=>p.basis===id);
  const title=modelText(en,pt);
  moduleRow(id,pack?'setup':'analysis',icon,title,output,'','Valuation · '+title,aliases,tasks);
  valuationTrail[id]=trail;
  link('MData',id,'Source the evidence for '+en,evidence);
  if(pack){
   link('MTime',id,'Align dates for '+pack.title,'Reconcile the valuation date, information cutoff and effective dates. Flag later evidence, stale observations and unmatched units.');
   link('MInputs',id,'Map inputs for '+pack.title,'Identify one owner and range for each input. Reconcile the perimeter, ownership percentage, currency, scale and conversion date before using it.');
   link('MDrivers',id,'Test the assumptions for '+pack.title,'Identify the material assumptions with supported ranges. Distinguish observed data from judgments and link each active assumption only once.');
  }else if(id!=='MField'){
   link('MInputs',id,'Trace the inputs for '+en,'Trace a material input to the active assumption and original unit. Verify the sign and any date, scale or currency conversion before applying the method.');
  }
  link(id,'MDash','Reconcile the dashboard for '+en,pack?
   'Disclose the subject, premise, valuation date, selected methods and unresolved evidence. If only scope is defined, label it as pending and withhold a value.':
   'Tie each displayed result to its source cells and scenario. Show the date, currency, unit, claim and open limitations. Suppress unsupported figures.');
 }
 add('MIncomeBasis','clock','Income and risk basis','Base de renda e risco','income renda intrinsic intrínseco',
  'A defined income stream and discount basis for the specified asset, business or ownership interest.',
  'Reported performance → supported normalization → expected benefits by date and claim → matching risk and timing assumptions.',
  'Reconcile the earnings base to dated statements or asset records. Source the risk assumptions independently of the desired value.',[
   ['Ask','Define the benefits and beneficiary','Confirm the subject, rights, information cutoff, forecast horizon, useful life and requested value basis. Ask which method to use if none was selected.'],
   ['Build','Bridge to a supportable income base','Reconcile history to recurring benefits. Show nonrecurring items, taxes, reinvestment and timing. Map each selected stream to its beneficiary and a risk measure with consistent currency, inflation and tax basis.'],
   ['Validate','Test the economic life','Separate realized from prospective amounts. Justify any continuing benefit, growth and required investment. Stop where rights expire or the forecast ceases to be supportable.']
  ]);
 add('MMarketBasis','compare','Market evidence criteria','Critérios de mercado','market comparability relative mercado',
  'A dated comparison universe and normalized target metrics on a consistent ownership basis.',
  'Selection universe → inclusion and rejection log → aligned reference dates and accounting measures → subject metric.',
  'Keep source dates and identifiers for the target and each observation. Record the observable price, currency, accounting source and evidence cutoff.',[
   ['Ask','Set the comparison perimeter','Confirm the subject, ownership interest, valuation date, industry, geography, business mix and supported historical or forward period. Ask which market observations are authorized.'],
   ['Build','Normalize the target and observations','Document inclusion and exclusion criteria before selecting the range. Adjust for differences in size, growth, profitability, leverage, leases, accounting policies and unusual items.'],
   ['Validate','Check comparability','Match numerator and denominator claims, units, dates and fiscal windows. Flag stale, missing or nonmeaningful measures. Retain a rejection log and withhold a range if the sample is inadequate.']
  ]);
 add('MAssetBasis','layers','Asset and liability register','Inventário de ativos e passivos','assets ownership patrimonial',
  'An ownership register with carrying amounts, restrictions, obligations and a stated premise of value.',
  'Signed balance sheet → ownership and title checks → identified assets, liens, unrecorded rights and obligations.',
  'Tie carrying amounts to the dated balance sheet and notes. Identify gaps in registers, appraisals, ownership evidence and contingent obligations.',[
   ['Ask','Confirm the premise and unit of account','Identify the property or interest, whether assets operate together or separately, ownership shares, transfer restrictions and the assumed sale or use conditions.'],
   ['Build','Reconcile the starting inventory','By unique ID show gross cost, accumulated depreciation, net book value, currency, encumbrances and associated obligations. Separately list unrecorded rights and exposures.'],
   ['Validate','Reconcile rights and obligations','Tie ledger totals to available statements. Explain exclusions and unmatched items. Distinguish an individual asset value from the residual interest in a whole business.']
  ]);
 add('MDealBasis','fork','Rights and investment terms','Direitos e termos do investimento','deal option sponsor rights contrato',
  'A map of decision rights, dates, cash commitments, financing restrictions and economic beneficiaries.',
  'Contract and funding evidence → decision dates → enforceable rights, required cash and payoff priorities.',
  'Cite the governing document and date for each right, payment, constraint and exercise condition. Separate proposed terms from binding commitments.',[
   ['Ask','Define the decision','Confirm the holder, underlying asset or business, rights acquired, investment horizon, conditions and required return or payoff. Ask for missing contractual terms.'],
   ['Build','Map eligible outcomes','Identify the decisions available at each date and the resulting payments, priorities and ownership changes. Distinguish committed amounts from contingent choices.'],
   ['Validate','Verify feasibility','Check dates, expiry, funding availability, covenants and enforceable rights before treating a modeled outcome as attainable. Separate buyer-specific prices from standalone business value.']
  ]);

 add('MDdm','money','Dividend discount model (DDM)','Desconto de dividendos (DDM)','Gordon growth dividendos multistage',
  'Equity value per share from expected dividends under a supported stable or multi-stage payout policy.',
  'Earnings and payout → dividends per share by date → discounted dividends and terminal price → equity per share.',
  'Verify dividend dates, payout policy, preferred rights and splits against distribution records. Separate exceptional payments from recurring capacity.',[
   ['Ask','Confirm the payout path','Identify the share class, last recurring dividend D0, future earnings, payout assumptions, cost of equity and sustainable growth. Confirm that dividends reflect distribution capacity.'],
   ['Build','Discount distributions to equity','For constant growth derive D1 = D0 × (1 + g) and P0 = D1 / (Ke − g). For multiple stages discount each dividend and the terminal price D(n+1) / (Ke − g) from year n. Use consistent dates and per-share units.'],
   ['Validate','Test payout and convergence','Require Ke > g in the stable period and reconcile growth to retention and expected returns. Exclude special distributions from perpetual growth. Include the first continuing dividend once and avoid a second net-debt deduction.']
  ]);
 add('MCapIncome','percent','Capitalization of earnings or cash flow','Capitalização de lucros ou fluxos','capitalized income cap rate taxa de capitalização',
  'A single-period value from maintainable forward income and a matched capitalization rate.',
  'Reported benefit → normalized forward benefit → matched capitalization rate → implied multiple and value.',
  'Source the normalization adjustments, recurring investment needs and rate observations. Reconcile the historical period used to support the forward amount.',[
   ['Ask','Establish stability','Identify the capital claim, normalized measure and evidence for a stable run rate. If the business is changing materially, flag the method as unsuitable and ask for an alternative.'],
   ['Build','Capitalize a consistent measure','Show each adjustment from reported to expected next-period benefit. Divide it by a supported positive cap rate. Use r − g only for a sustainable growing perpetuity with consistent reinvestment, tax, period and risk.'],
   ['Validate','Reconcile the implied multiple','Rebuild the reciprocal rate and implied normalized benefit. Avoid counting growth in both numerator and multiple. Flag nonpositive benefits or rates, and test a supported normalization and rate range.']
  ]);
 add('MRoyalty','book','Relief from royalty','Economia de royalties','IP royalty license marca patente',
  'The value of a specified intangible from the present value of avoided license payments.',
  'Eligible sales or usage → arm’s-length royalty → after-tax license savings over the economic life → asset value.',
  'Document comparable licenses, covered rights, rate base, territory, term and relevant tax treatment. Keep unsupported rates open.',[
   ['Ask','Identify the license equivalent','Define the intangible, enforceable rights, economic life, attributable revenue or units and comparable license terms. Confirm who bears maintenance costs.'],
   ['Build','Calculate avoided royalties','Apply a supported rate to its contractual base by period, net incremental owner costs and apply the applicable tax effects. Discount the savings at the asset-specific rate. Show a tax amortization benefit separately only when supported.'],
   ['Validate','Test the benefit boundary','Verify exclusivity, geography, obsolescence and renewal support. Trace one period from eligible base to discounted savings. Avoid duplicate tax benefits or royalties beyond the supported life.']
  ]);
 add('MExcess','layers','Multi-period excess earnings (MPEEM)','Lucros excedentes em múltiplos períodos','MEEM MPEEM intangible customer relationships clientes',
  'The value of the primary intangible after charging for supporting assets used to generate earnings.',
  'Attributable earnings after tax → contributory asset charges → residual earnings by date → discounted intangible value.',
  'Support remaining customers or rights, attrition, attributable costs, contributory asset fair values and required rates. Distinguish existing cohorts from future additions.',[
   ['Ask','Define the primary intangible','Identify a single primary asset per income stream, its remaining life and the assets needed to earn that income. Request attrition and renewal evidence.'],
   ['Build','Isolate excess earnings','Forecast earnings after tax attributable to the remaining asset. Subtract consistent charges for working capital, fixed assets, workforce and other contributing rights as applicable. Allow for return on and, where required, return of capital once. Discount the residual at the asset-specific rate.'],
   ['Validate','Tie the residual back to earnings','Reconcile residual plus charges to attributable earnings each period. Check for returns already reflected in expenses, supported end dates and any separately justified tax benefit.']
  ]);
 add('MEva','trend','Economic profit (EVA)','Lucro econômico (EVA)','economic value added invested capital lucro econômico',
  'Operating enterprise value from opening invested capital and the present value of future economic profit.',
  'Adjusted operating profit after tax − opening invested capital × WACC → EVA → present value plus initial invested capital.',
  'Tie operating tax, opening capital, asset adjustments and reinvestment to dated accounts. Reconcile changes to profit and capital on the same accounting basis.',[
   ['Ask','Set the capital boundary','Confirm which operating assets and liabilities support the forecast, the treatment of leases and capitalized spending, the cost of capital and the period of excess returns.'],
   ['Build','Charge for operating capital','For each period compute EVA = NOPAT − WACC × opening invested capital using a period-matched charge. Roll capital through net investment. Add the present value of explicit and any supported continuing EVA to initial invested capital.'],
   ['Validate','Test the capital charge','If returns equal the cost of capital throughout, value should equal initial invested capital. Reconcile continuing returns to reinvestment and competition. Do not add the entire terminal business value to the EVA stream.']
  ]);
 add('MTrading','bars','Comparable companies (trading comps)','Empresas comparáveis (múltiplos)','trading comps guideline public company peers múltiplos EV EBITDA P/E P/B P/S P/CF',
  'A peer multiple distribution and implied enterprise or equity range using comparable public companies.',
  'Share price × shares → market capitalization → enterprise bridge if needed → peer multiples × matched target metric → range.',
  'Record each ticker, price date, share count, debt and cash adjustments and published or consensus metric vintage. Preserve rejected companies and reasons.',[
   ['Ask','Select peers and metrics','Identify public peers with comparable economics, the quote date and the target period. Explain the chosen metrics and denominators before ranking observations.'],
   ['Build','Apply peer multiples','Rebuild each capital structure. Reuse any selected peer table once. Pair EV with operating metrics such as EBITDA and equity with attributable earnings, sales, book equity or defined cash flow for P/E, P/S, P/B or P/CF. Show observations, exclusions, dispersion and supported low, central and high multiples. Apply each to the matching target metric.'],
   ['Validate','Rebuild the range','Flag zero or unsuitable negative denominators and stale estimates. Recompute the peer statistics and one target valuation. Bridge enterprise to equity only when needed and reconcile diluted units before reporting a price.']
  ]);
 add('MPrecedent','compare','Precedent transactions','Transações precedentes','guideline transaction takeover comparable deals controle aquisições',
  'An observed transaction multiple range with explicit control, terms and date adjustments.',
  'Consideration for stake → supported whole-company price → transaction EV and comparable pre-deal metric → implied target range.',
  'Verify announcement dates, acquired stakes, transaction status, consideration, contingent payments and pre-announcement financials from deal records.',[
   ['Ask','Screen the transactions','Define the observation window, control acquired, industry, geography and deal conditions. Document unavailable terms, incomplete deals and rejected observations.'],
   ['Build','Rebuild transaction pricing','Reconcile cash, shares, assumed obligations, earn-outs and rollover without duplication. Normalize stakes to a common ownership basis only when supported. Match transaction EV to pre-deal operating metrics or equity price to equity metrics. Apply a reasoned range to the target.'],
   ['Validate','Separate control and synergy effects','Explain unusual financing, market changes, buyer synergies and control terms. Test a range without outliers. Do not assume a premium or add one where the observed price already includes control.']
  ]);

 add('MNav','balance','Book value and adjusted NAV','Valor contábil e patrimonial ajustado','net asset value adjusted assets patrimônio líquido',
  'A bridge from book equity to adjusted net asset value for the specified ownership interest.',
  'Book assets less liabilities → signed fair-value adjustments → unrecorded rights, claims and taxes → adjusted NAV.',
  'Verify carrying amounts and dated appraisals by asset and obligation. Trace guarantees, off-balance-sheet items and tax bases to notes or contracts.',[
   ['Ask','Set the ownership and valuation basis','Identify the balance sheet date, legal entities, ownership fractions, valuation premise and the priority claims applicable to the requested interest.'],
   ['Build','Revalue the balance sheet','Reconcile book equity first. Revalue assets and liabilities line by line, include supported unrecorded items, eliminate overlaps and show tax effects. Deduct senior and minority claims only if absent from the starting amount.'],
   ['Validate','Prove the NAV bridge','Adjusted assets less adjusted liabilities must reconcile to book equity plus net adjustments on the same basis. Verify ownership percentages, restrictions and diluted units where relevant. Keep unsupported adjustments open.']
  ]);
 add('MReplace','layers','Replacement or reproduction cost','Custo de reposição ou reprodução','rebuild reproduction obsolescence custo de substituição',
  'A current cost estimate for equivalent service capacity or a specified replica, net of obsolescence.',
  'Quantities × current unit costs → installed cost → physical, functional and external losses → depreciated cost.',
  'Identify dated quotes, capacity specifications, installation costs and condition evidence. Verify local prices and the components covered in each quote.',[
   ['Ask','Choose the cost premise','Confirm whether equivalent utility or an exact replica is required. Identify capacity, location, age, condition, remaining service potential and valuation date.'],
   ['Build','Estimate current installed cost','Price a modern equivalent for replacement or the specified replica for reproduction. Include supported labor, installation, indirect costs and time to service. Deduct physical deterioration, functional obsolescence and external economic losses separately.'],
   ['Validate','Check remaining utility','Reconcile quantities to usable capacity and compare against available market evidence. Avoid charging for inefficiencies already removed by a modern design. Identify assets and liabilities outside the estimate.']
  ]);
 add('MLiquidate','down','Liquidation value','Valor de liquidação','wind down forced sale distress liquidação venda forçada',
  'A dated recovery waterfall with proceeds, costs, creditor shortfalls and residual equity by wind-down scenario.',
  'Recoverable proceeds by date − realization and closure costs → priority waterfall → recoveries, shortfalls and residual.',
  'Source recovery evidence, collection delays, disposal costs, liens and priority terms. Confirm claim ranks before allocating recoveries.',[
   ['Ask','Define the sale conditions','Agree the orderly or forced sale premise, marketing period, timing of receipts, wind-down commitments, claim priorities and restrictions on available proceeds.'],
   ['Build','Allocate net proceeds','Estimate recoveries by asset and date. Deduct selling, operating, closure and tax outflows once. Apply the supported claim waterfall, show shortfalls and residual equity and discount dated proceeds consistently when material.'],
   ['Validate','Reconcile the waterfall','Tie cash available to payments, reserves and residuals. Cap each recovery at the claim and available proceeds. Stress time and recovery rates. Keep unpaid claims visible even when equity receives zero.']
  ]);
 add('MOption','fork','Contingent claims and real options','Direitos contingentes e opções reais','Black Scholes lattice binomial warrants expansion patent staged investment opção',
  'A supported value for an exercise right or staged decision with explicit payoff, timing and model limits.',
  'Underlying value and exercise terms → conditional payoffs → option value → incremental value beyond the base case.',
  'Source the underlying, exercise terms, term structure, distributions or carrying costs and volatility proxy. Document uncertainty in nontraded inputs.',[
   ['Ask','Establish a genuine right','Identify the holder, specific underlying, exercise cost, expiry and available decisions. Verify exclusivity, exercise rules, dilution and which flexibility is already reflected in the base case.'],
   ['Build','Value the contingent payoff','Show payoff by state, including the right to decline. For a European call with supported Black-Scholes assumptions show d1, d2 and the discounted asset and strike terms separately. For a suitable lattice work backward from terminal payoffs, discount risk-neutral expected continuation and compare with immediate exercise only when permitted. Show timing, rates, volatility, yields and probabilities explicitly.'],
   ['Validate','Check bounds and applicability','Test expiry payoff, monotonicity, feasible probabilities and exercise constraints. Reconcile with a no-flexibility case. For unhedgeable real risks disclose calibration limits and seek approval for the treatment. Keep unsupported inputs open.']
  ]);
 add('MField','bars','Football field comparison','Comparação de faixas de valor','football field triangulation range gráfico intervalos',
  'A linked range chart and reconciliation of comparable values, with excluded results and unresolved differences identified.',
  'Method outputs → subject and claim bridges → normalized low, central and high values → range chart and rationale.',
  'Trace each endpoint to the original result, evidence date and scenario. Source any FX rates, ownership changes, net debt or dilution used in conversion.',[
   ['Ask','Choose a common comparison basis','Agree the subject, unit of account, effective date, ownership and control basis, currency, scale, scenario and target claim. Require at least two comparable, evidenced valuation ranges before drawing a conclusion.'],
   ['Build','Plot comparable ranges','Link each method’s supported low, central and high estimates. Show the bridge for each conversion. Plot a horizontal bar from low to high with a separate central marker on one labeled scale. Distinguish observed prices, sponsor ceilings and wind-down cases. List excluded or unresolved methods with reasons.'],
   ['Validate','Reconcile before concluding','Verify low ≤ central ≤ high and trace endpoints back to the selected calculations. Keep single observations as points. Never blend individual assets, option increments or returns with whole-company values. Explain dispersion, overlaps and any justified weighting. Never sum competing values or silently average them.']
  ]);

 // Edges only materialize when both blocks are selected. Map bundles through
 // their existing outputs so optional methods never create a second DCF or LBO.
 const comparisons={
  dcf:'Reconcile discounted cash flows to enterprise or direct equity value. Carry the bridge, supported discount and growth range and diluted shares once.',
  MDdm:'Match share class, distribution rights and date. Convert per-share values only with a supported share count. Equity already reflects leverage.',
  MCapIncome:'Carry the normalized benefit, claim and supported capitalization rates. Distinguish a whole business from income attributable to owners.',
  MRoyalty:'Compare only matching rights over the same territory and life. Never add avoided fees to value that already reflects ownership.',
  MExcess:'Require the same primary asset and surviving cohort. Keep excess earnings distinct from the value of the whole business.',
  MEva:'Use the operating enterprise value including opening invested capital, not annual economic profit. Reconcile nonoperating items once.',
  MTrading:'Use normalized peer percentiles or supported bounds. Label the ownership basis and show the target metric and any equity bridge.',
  MPrecedent:'Label dates, control, ownership, terms and exceptional synergies. Retain transaction values separately until adjustments are supported.',
  MNav:'Use adjusted net assets attributable to the specified owners. Avoid deducting liabilities already included in NAV.',
  MReplace:'Use the same assets and service potential. Exclude from a business range unless all omitted assets and obligations have an evidenced bridge.',
  MLiquidate:'Label timing and sale premise. Show forced-sale recoveries as a distinct scenario, never an automatic floor for going-concern value.',
  lbo:'Show the feasible entry price range at the required sponsor return separately. Never plot IRR, MOIC or exit value as today’s price.',
  MOption:'Use a comparable right or reconcile the incremental right to a complete flexible-case value. Keep standalone option premiums out of business ranges.'
 };
 for(const pack of valuationPacks){
  for(const key of valuationApproaches[pack.id]){
   const result=valuationResult(key);
   const title=modelingRows.find(r=>r.block.id===result).block.title;
   link(pack.basis,result,'Match the scope to '+title,'Reconcile the subject, effective date and rights to the selected approach. '+comparisons[key]);
   link(result,'MField','Map the range for '+title,comparisons[key]);
  }
 }
 for(const [input,id,title,detail] of [
  ['MEquity','MDdm','Reconcile dividend capacity','Tie distributions to the equity roll-forward and share movements. Explain payment lags, buybacks and differences from declared dividends.'],
  ['MDiscount','MDdm','Match the equity rate','Use cost of equity for dividends. If the model also calculates WACC, isolate the equity component and its compounding frequency.'],
  ['MIs','MCapIncome','Reconcile normalized earnings','Bridge the selected statement line to the recurring forward measure. Show tax, financing and reinvestment differences before applying the cap rate.'],
  ['MRevenue','MRoyalty','Trace attributable revenue','Reconcile licensed units or eligible sales to the revenue schedule by product and territory. Exclude rights outside the agreement.'],
  ['MRevenue','MExcess','Reconcile the surviving cohort','Tie revenue retained by existing assets to the common forecast. Exclude post-valuation additions outside the valued asset.'],
  ['MIs','MEva','Rebuild operating earnings','Tie EBIT and operating taxes to NOPAT. Exclude financing charges and reclassify adjustments consistently with invested capital.'],
  ['MCapital','MEva','Use one invested capital schedule','Link adjusted operating profit after tax and the opening operating capital balance to the capital charge. Tie each closing balance to the next opening and explain any timing adjustments.'],
  ['MDiscount','MEva','Tie the cost of capital','Use the operating WACC for the same risk and period in the capital charge and discount factors. Document any term structure.'],
  ['MIs','MTrading','Rebuild the subject multiple','Match the selected target period to the normalized statement measure. Reconcile nonrecurring items and avoid mixing forecasts with trailing observations.'],
  ['MEntry','MPrecedent','Benchmark entry terms independently','Compare entry consideration on like terms. Keep the subject transaction outside its own reference sample.'],
  ['MBs','MAssetBasis','Tie the balance sheet to the register','Reconcile each asset and liability to one register line on the same date. Explain differences before applying revaluations.'],
  ['MBs','MNav','Reconcile book equity','Rebuild starting book equity from the same consolidated statement, then bridge book to fair amounts without duplicating subsidiary balances.'],
  ['MAssets','MReplace','Reconcile productive capacity','Trace asset IDs and capacity to the fixed asset schedule. Separate book depreciation from economic obsolescence.'],
  ['MDebt','MLiquidate','Rank outstanding debt','Reconcile the settlement amount, accrued interest, collateral and seniority to the debt register. Apply sale proceeds to each claim once.'],
  ['MInvestment','MOption','Isolate staged investment','Match exercise cost and project cash flows to the same decision date. Remove commitments already incurred and identify the option-free baseline.'],
  ['MScenario','MField','Trace the range to cases','Identify which bounds are scenarios and which are observed dispersions. Match the selected base case to each central estimate and flag inconsistent assumptions.']
 ])link(input,id,title,detail);
}
function registerValuationChecks(){
 for(const [from,to,title,detail] of valuationLinks){
  const source=from==='MData';
  const key=source?'DATAVAL'+to:'VAL'+from+'TO'+to;
  const id=whenTogether(key.toUpperCase(),from+' '+to,title,detail);
  if(source)checkIntroduced.set(id,4);
 }
 for(const row of [
  ['VALBID','MDealBasis MEntry MFunding MSweep MExit MReturns','Solve the maximum feasible entry price','Backsolve the maximum entry price consistent with the sponsor hurdle and financing constraints. Recalculate equity, debt capacity, interest, fees and minimum cash for each trial. Verify sources equal uses, test one higher bid and identify the binding constraint. Flag infeasible cases.'],
  ['VALPRICE','MReturns MEntry MField','Verify the buyer’s ceiling','Derive the maximum affordable entry price under each supported financing and exit case using the required sponsor return. Withhold the price if the funding, exit or return evidence is missing.'],
  ['VALPAYOUT','MDdm MValue','Compare equity claims','Bridge the same-date per-share values through payout, retained investment, buybacks and dilution. Explain differences between payout capacity and distributions. Do not add the estimates.'],
  ['VALSTABLE','MCapIncome Bdcf','Test the steady-state approximation','Compare normalized first-period benefit, growth, reinvestment and capital claim to the explicit forecast. Reconcile any difference caused by transition years or risk.'],
  ['VALEVA','MEva MFcf MDiscount Bdcf','Reconcile economic profit and cash flow','Use the same operating capital, reinvestment, taxes, WACC and terminal assumptions. Bridge FCFF enterprise value to initial invested capital plus discounted EVA. Investigate any residual.'],
  ['VALIP','MRoyalty MExcess','Avoid double counting rights','When a licensed asset supports the primary intangible, reconcile its charge to the royalty assumptions and remove any duplicated expense. Keep alternative valuations of one right separate.'],
  ['VALCONTROL','MTrading MPrecedent','Explain market range differences','Separate period and mix effects from control, synergies and transaction terms. Reconcile EV and equity on a common basis before interpreting any premium or discount.'],
  ['VALIMPLIED','MTrading MValue','Compare implied trading multiples','Use the same valuation date, ownership basis, fiscal period and accounting adjustments for the target and public peers. Rebuild an implied multiple from the target value and the matching metric. Explain any gap to the observed range.'],
  ['VALTERMS','MPrecedent MValue','Bridge standalone value to transaction terms','Reconcile the standalone value and the observed transaction range to the same claim. Identify any control, timing, synergy or earn-out adjustments already reflected in the assumptions before comparing prices.'],
  ['VALCOVERAGE','MDdm MTrading','Match share class and valuation date','Bring the payout value and comparable equity range to the same share class, dividend entitlement date, currency and dilution basis. Flag unsupported conversions before reporting a premium or discount.'],
  ['VALASSETCLAIM','MNav MValue','Compare net assets with equity value','Match the reporting perimeter and date. Reconcile cash, debt, nonoperating assets and other claims on both bridges once. Explain any residual between adjusted net assets and the value of ongoing operations.'],
  ['VALFUNDING','MOption MReturns MField','Distinguish an exercise right from a sponsor bid','Keep an option premium separate from the price a buyer could pay. If the bid includes exercise flexibility, show the base bid and the incremental effect once. Require another comparable range before drawing a conclusion.'],
  ['VALCOST','MReplace MNav','Replace a carrying amount once','Map each adjusted cost estimate to the corresponding asset ID, replace only the supported carrying amount and reconcile the fair-value delta.'],
  ['VALSALE','MLiquidate MNav','Bridge adjusted assets to recoveries','Reconcile the change in premise through discounts, timing, taxes, closure costs and priorities. Deduct each obligation only once.'],
  ['VALFLEX','MOption Bdcf','Test incremental flexibility','Reconcile the underlying present value to a forecast without exercise flexibility. Remove embedded expansion or abandonment decisions before adding any incremental right.'],
  ['VALTRIANGULATE','MTrading MPrecedent MValue MField','Reconcile three sources of business value','Compare operating forecasts, implied multiples and ownership assumptions on one date. Explain which observations support the range, isolate control and synergy effects and disclose the reason for any weighting.']
 ])whenTogether(...row);
}

// Keep the portable header readable when a custom mix has no exact preset.
function valuationPurpose(p){
 const ids=new Set(p.stages.map(s=>s.id));
 if(!hasValuationBlocks(p.stages))return '';
 const methods=Object.values(valuationApproaches).flat().filter(key=>selectedValuationMethod(p,ids,key));
 if(!methods.length)return '';
 const labels=methods.map(key=>modelIndex.get(key)?.block.title||selectionPacks.get(key).title);
 return modelText('Selected valuation methods','Métodos de valuation selecionados')+' · '+labels.join(' · ');
}

// Count linked method outputs, never supporting schedules, scenarios or individual multiples.
// Comparability of the actual evidence is an explicit workbook check.
const valuationMessages={
 income:modelText('Income approach has no method. Choose one before reporting a value.','A abordagem da renda está sem método. Escolha um antes de informar um valor.'),
 market:modelText('Market approach has no method. Choose one before reporting a value.','A abordagem de mercado está sem método. Escolha um antes de informar um valor.'),
 assetBased:modelText('Asset-based approach has no method. Choose one before reporting a value.','A abordagem patrimonial está sem método. Escolha um antes de informar um valor.'),
 deals:modelText('Deals & options has no method. Choose one before reporting a value.','Transações e opções está sem método. Escolha um antes de informar um valor.'),
 field:modelText('The football field needs at least two linked valuation methods. Confirm that the ranges are comparable before plotting.','O gráfico de faixas exige pelo menos dois métodos vinculados. Confirme se as faixas são comparáveis antes de traçar o gráfico.'),
 dcf:modelText('Restore the discounted cash flows and equity bridge before using the DCF result.','Restaure os fluxos descontados e a ponte para o patrimônio antes de usar o FCD.'),
 lbo:modelText('Restore the entry, financing, cash sweep, exit and sponsor returns before using the LBO price.','Restaure a entrada, o financiamento, a amortização, a saída e o retorno do investidor antes de usar o preço do LBO.')
};
const valuationLine=message=>'- **Action required.** '+message;
function valuationIssues(p,gaps=disconnectedInputs(p)){
 if(!p.blank||!hasValuationBlocks(p.stages))return [];
 const stages=new Map(p.stages.map(s=>[s.id,s]));
 const field=stages.get('MField'),issues=[];
 // Follow only the affected branch. An unrelated missing input on the
 // dashboard must not invalidate other independently connected methods.
 const blocked=new Set(gaps.map(g=>g.to));
 function broken(id,seen=new Set()){
  if(blocked.has(id)||!stages.has(id))return true;
  if(seen.has(id))return false;
  seen.add(id);
  return stages.get(id).inputs.some(input=>broken(input,seen));
 }
 let linked=0;
 for(const {id,basis} of valuationPacks){
  let count=0;
  for(const key of valuationApproaches[id]){
   const result=valuationResult(key);
   if(!selectedValuationMethod(p,stages,key))continue;
   count++;
   const included=field?.inputs.includes(result);
   const chain=valuationChains[key];
   if(chain&&(stages.has(basis)||field||p.owners?.presets.includes(key))&&chain.some(k=>!stages.has(k))){
    issues.push(valuationMessages[key]);continue;
   }
   if(included&&!broken(result))linked++;
  }
  if(stages.has(basis)&&!count)issues.push(valuationMessages[id]);
 }
 if(field&&linked<2)issues.push(valuationMessages.field);
 return issues;
}
