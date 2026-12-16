// Model presets reuse the same building blocks, links and checks as an individual selection.
// CFI's Guidelines define the structure. These topic guides supply the model examples.
const modelGuides=[
 ['Operating budget','Orçamento operacional','fpa/operating-budget'],
 ['Rolling forecast','Previsão contínua','accounting/rolling-forecast'],
 ['Cash budget','Orçamento de caixa','fpa/cash-budget'],
 ['Cash flow projections','Projeções de caixa','financial-modeling/forecasting-cash-flow'],
 ['Cash flow measures','Medidas de fluxo de caixa','valuation/cash-flow-guide-ebitda-cf-fcf-fcff'],
 ['Projecting income taxes','Projeção de tributos','financial-modeling/projecting-income-statement-line-items'],
 ['DuPont analysis','Análise DuPont','accounting/dupont-analysis'],
 ['Activity ratios','Indicadores de atividade','accounting/activity-ratios'],
 ['Scenario and sensitivity analysis','Cenários e sensibilidade','fpa/managing-uncertainty-with-sensitivity-analysis'],
 ['Capital budgeting','Orçamento de capital','fpa/capital-budgeting-best-practices'],
 ['Capital planning metrics','Indicadores de investimento','valuation/capital-planning-metrics-guide'],
 ['Discounted cash flow','Fluxo de caixa descontado','valuation/dcf-formula-guide'],
 ['Credit analysis ratios','Indicadores de crédito','commercial-lending/credit-analysis-ratios'],
 ['Debt service coverage','Cobertura da dívida','commercial-lending/debt-service-coverage-ratio'],
 ['LBO model','Modelo de LBO','financial-modeling/lbo-model'],
 ['Debt schedule','Quadro da dívida','financial-modeling/debt-schedule'],
 ['Merger model','Modelo de fusões e aquisições','financial-modeling/build-merger-model']
].map(([en,pt,path])=>({title:modelText(en,pt),url:'https://corporatefinanceinstitute.com/resources/'+path+'/'}));

function registerPlanningBlocks(){
 moduleRow('MStaff','schedules','layers',modelText('Headcount & payroll','Pessoal e folha de pagamento'),'Headcount, paid full-time equivalents and payroll expense by team and month.','MTime MInputs MDrivers','CFI · Operating budget','equipe salários hiring hires bonuses workforce FTE',[
  ['Build','Roll positions forward','Begin with staffed positions. Add starts and transfers in, deduct departures and transfers out, and show the ending headcount. Use effective dates and workload fraction to derive paid time.'],
  ['Build','Cost the staffing plan','Apply pay rates to paid time in consistent units. Separate recurring pay, incentives, benefits and employer taxes. Map each cost to its department and expense category.'],
  ['Validate','Check payroll timing','Reconcile opening payroll to the payroll register. Test a partial month, a vacancy and a transfer. Keep salary accruals separate from payment dates.']
 ]);
 moduleRow('MBudget','schedules','sliders',modelText('Operating budget','Orçamento operacional'),'Monthly revenue, gross profit and operating profit with a fixed annual target and approval record.','MTime MDrivers MInputs MRevenue MStaff MCosts MDep','CFI · Operating budget','budgeting annual plan targets planejamento orçamento orcamento budget baseline',[
  ['Ask','Define the budget boundary','Identify the fiscal year or multi-year horizon, entities, departments, owners and sign-off date. Set spending envelopes by owner and year. Record strategic targets, currency and the approved planning assumptions.'],
  ['Build','Phase the operating plan','Build monthly sales, direct costs and overhead by responsibility center. Apply supported seasonality and contract dates. Show gross profit, EBITDA, depreciation and operating profit. Keep capital purchases outside operating expenses.'],
  ['Validate','Freeze the approved baseline','Reconcile monthly flows to the annual total and department totals to the company after eliminations. Flag any gap to the target. Keep revisions separate from the approved version and identify drafts awaiting sign-off.']
 ]);
 moduleRow('MActuals','setup','data',modelText('Actuals & cutoff','Realizado e data de corte'),'A dated, reconciled history and a clear boundary between closed and open periods.','MTime MData MInputs','CFI · Rolling forecast','actuals close data realizado histórico corte cut off',[
  ['Build','Identify the last closed period','Record the reporting calendar, source version, account mapping and close status. Separate booked actuals, provisional entries and estimates. Flag gaps and duplicates.'],
  ['Validate','Tie the closed base to its source','Match control totals by entity and period. Identify unusual items and record any normalization separately. Keep closed periods fixed when assumptions change.']
 ]);
 moduleRow('MForecast','schedules','trend',modelText('Rolling forecast horizon','Horizonte de previsão contínua'),'A constant number of forward periods and the latest operating outlook.','MTime MActuals MDrivers MPipeline MStaff MRevenue MCosts','CFI · Rolling forecast','rolling forecast reforecast outlook previsão projeção previsão contínua orçamento contínuo',[
  ['Ask','Choose the horizon and refresh cadence','State the forecast start, step, number of forward periods, update frequency and driver owners. Distinguish the forward horizon from the fiscal year.'],
  ['Build','Advance the forecast','At each close, move the elapsed interval to history and append an equal interval at the far end. Project open periods from the latest supported demand, price, margin and cost assumptions. Show the current-year view separately.'],
  ['Validate','Test a one-period roll','Check that the first projected date follows the cutoff, the forward period count stays constant and the new final date is covered. Test changing an open driver and verify history stays fixed.']
 ]);
 moduleRow('MRevision','analysis','compare',modelText('Forecast revisions','Revisões da projeção'),'A reconciliation between two dated outlooks with quantified changes and owners.','MActuals MForecast','CFI · Rolling forecast','revision variance actual forecast error bias variação outlook bridge',[
  ['Build','Compare like periods','Preserve the prior snapshot and align entity, currency and dates. Separate periods now closed from overlapping projections. Show newly appended periods outside the like-for-like comparison.'],
  ['Validate','Explain the revision','Bridge the prior outlook to the new one through realized differences, updated drivers, timing and one-off effects. Identify residuals and owners. Report an unavailable comparison if there is no prior snapshot.']
 ]);
 moduleRow('MReceipts','schedules','money',modelText('Cash receipts','Recebimentos'),'Expected collections by settlement date and source.','MTime MInputs MActuals','CFI · Cash budget','collections entradas recebíveis recebimentos AR settlement',[
  ['Build','Schedule collections','Age outstanding invoices, apply collection expectations and schedule receipts on settlement dates. Add cash sales and other identified receipts. Separate confirmed and estimated amounts.'],
  ['Validate','Check receivable coverage','Match the opening book to the source. Exclude settled invoices and duplicate collections. Retain amounts due beyond the horizon and explain differences from invoiced revenue.']
 ]);
 moduleRow('MPayments','schedules','clock',modelText('Cash payments','Pagamentos'),'A dated payment calendar by obligation and priority.','MTime MInputs MActuals','CFI · Cash budget','disbursements saídas pagamentos suppliers payroll taxes',[
  ['Build','Place payments on settlement dates','Use the payable ledger and commitments for suppliers, payroll, taxes, capital purchases and scheduled debt service. Separate committed payments from discretionary ones.'],
  ['Validate','Remove duplicate obligations','Match invoices to purchase commitments and settlements. Include each cash movement once. Exclude noncash expenses and list obligations beyond the forecast horizon.']
 ]);
 moduleRow('MCashPlan','schedules','money',modelText('Short-term cash forecast','Previsão de caixa de curto prazo'),'Opening cash, net movement, closing liquidity and the first funding shortfall.','MTime MActuals MReceipts MPayments','CFI · Cash budget','direct cash forecast treasury 13 week cash flow caixa tesouraria liquidez',[
  ['Ask','Set the liquidity horizon','Confirm the starting bank date, weekly or daily intervals, usable cash, currency and minimum reserve. Use a 13-week horizon only when appropriate for the request.'],
  ['Build','Roll available cash forward','Start with reconciled unrestricted cash. Add settled receipts and deduct payments. Report the gap to minimum cash before any discretionary financing, then show confirmed facilities and resulting liquidity separately.'],
  ['Validate','Identify the first shortfall','Tie each opening to the previous closing. Report the first breach date, peak deficit and remaining available facility. Keep unsupported funding needs visible.']
 ]);
}

function registerTransactionBlocks(){
 moduleRow('MEntry','schedules','target',modelText('Entry valuation','Preço de entrada'),'A dated bridge from deal terms to enterprise value, equity value and consideration.','MInputs MDrivers','CFI · LBO model and Merger model','acquisition takeover leveraged buyout LBO M&A purchase premium entry multiple preço de compra',[
  ['Ask','Set the transaction perimeter','Identify buyer, target, valuation and closing dates, ownership acquired, currency and consideration terms. Clarify cash retained, assumed liabilities, options and rollover ownership.'],
  ['Build','Reconcile the offer','For a multiple-based offer, multiply normalized trailing EBITDA by the entry multiple to derive enterprise value. For a per-share bid, bridge the offered price to fully diluted equity consideration under the deal terms.'],
  ['Validate','Bridge enterprise and equity values','Deduct debt and other senior claims from enterprise value and add eligible cash and nonoperating assets. Show other agreed adjustments, the portion acquired and the resulting price. Explain each sign.']
 ]);
 moduleRow('MFunding','schedules','balance',modelText('Sources & uses','Fontes e usos'),'A closing funds flow with each source, each use and a zero residual.','MInputs MEntry','CFI · LBO model and Merger model','sources uses deal financing entry leverage fees rollover aquisição alocação fundos',[
  ['Build','List uses at closing','Separate consideration, debt refinanced, transaction and financing fees, minimum cash and other closing adjustments. Keep noncash exchanges distinct from the cash settlement.'],
  ['Build','Identify available funding','Show usable cash, debt proceeds by facility, rollover value, shares issued and required new equity as applicable. Distinguish gross face value from cash proceeds. Show required equity separately from committed funds.'],
  ['Validate','Balance the transaction','Require sources less uses to equal zero on a common basis. Record any uncommitted shortfall. Check retained debt, cash, fees and rollover for double counting and match the cash-only settlement independently.']
 ]);
 moduleRow('MSweep','schedules','swap',modelText('Debt repayment & cash sweep','Amortização e uso do caixa excedente'),'A priority waterfall for required payments, excess cash, debt reduction and remaining liquidity.','MDebt MFunding MIs MWC MAssets MDep MTax','CFI · Debt schedule and LBO model','LBO sweep debt paydown revolver leverage covenants debt service amortização dívida',[
  ['Build','Derive cash available for debt repayment','Start with operating earnings before depreciation and amortization. Deduct cash interest, cash taxes, cash investment and increases in operating working capital. Include other supported cash items. Keep principal payments outside this subtotal.'],
  ['Build','Apply the contractual priority','Preserve minimum cash. Identify compulsory amortization, available draws and any unmet funding need. Apply permitted excess cash in priority order using the sweep percentage. Cap each optional payment at the outstanding balance.'],
  ['Validate','Stress debt service','Track liquidity, leverage, coverage and covenant headroom using contractual definitions. Identify the first breach under a specified downside. Document any interest circularity and verify that the baseline can be restored.']
 ]);
 moduleRow('MExit','schedules','target',modelText('Exit valuation','Valor de saída'),'Dated terminal enterprise and equity values with distributable proceeds.','MDrivers MIs MSweep','CFI · LBO model','exit EBITDA multiple terminal equity net debt valor de saída',[
  ['Build','Value the business at exit','Set the sale date, reference period and earnings definition. Multiply supported exit EBITDA by the chosen multiple. Document the evidence for both inputs and disclose any period adjustment.'],
  ['Validate','Bridge to equity proceeds','Deduct outstanding debt, other priority claims and exit costs. Add only eligible cash. Allocate proceeds under ownership and preference terms. Flag a shortfall explicitly and separate the sponsor share.']
 ]);
 moduleRow('MReturns','analysis','percent',modelText('Sponsor returns','Retorno do investidor'),'Sponsor cash flows, multiple of invested capital and annualized return by scenario.','MTime MFunding MExit','CFI · LBO model','LBO MOIC XIRR IRR TIR retorno private equity holding period return',[
  ['Build','Construct the sponsor cash flows','Record initial and follow-on contributions as negatives. Date interim distributions and final sponsor proceeds as positives. Keep management and rollover proceeds separate.'],
  ['Build','Measure the investment return','Divide total sponsor proceeds by total capital contributed for gross MOIC. Use XIRR for irregular dates or correctly annualize the periodic IRR for evenly spaced flows. State whether returns include fees.'],
  ['Validate','Challenge the result','Reconcile each payout and test exit multiple, holding period and operating downside independently. Verify the present-value residual at the reported rate. Flag missing, ambiguous or unsolvable returns instead of forcing a rate.']
 ]);
 moduleRow('MStandalone','schedules','compare',modelText('Standalone companies','Empresas independentes'),'Comparable standalone results, debt and share counts for the buyer and target.','MTime MInputs','CFI · Merger model','M&A acquirer target standalone buyer seller comprador alvo',[
  ['Build','Align the two companies','Map both forecasts to the same calendar, accounting basis, currency and scale. Keep each company’s pre-deal earnings, balance sheet and diluted share count separate.'],
  ['Validate','Reconcile the standalone cases','Tie each opening balance and earnings base to its supporting source. Document stub periods, fiscal year adjustments and recurring items. Exclude transaction effects from both baselines.']
 ]);
 moduleRow('MPurchase','schedules','layers',modelText('Purchase price allocation','Alocação do preço de compra'),'Acquisition-date fair values, goodwill and incremental depreciation or amortization.','MEntry MStandalone','CFI · Merger model','PPA fair value purchase accounting goodwill intangibles ágio ativos',[
  ['Build','Allocate the consideration','Reconcile the transferred consideration, any noncontrolling interest and any prior stake to identifiable net assets at measured fair values. Identify relevant tax effects. Document the residual goodwill or investigate a potential bargain purchase.'],
  ['Validate','Trace subsequent expense','Show incremental depreciation and amortization by asset, remaining life and in-service date. Separate nonrecurring adjustments. Check the opening balance sheet and keep unsupported valuations open.']
 ]);
 moduleRow('MSynergy','schedules','trend',modelText('Synergies & integration','Sinergias e integração'),'A dated schedule of incremental earnings, realization costs and cash effects.','MTime MDrivers MStandalone','CFI · Merger model','M&A cost synergies revenue synergies integration sinergias integração',[
  ['Build','Phase incremental benefits','Document the owner, baseline, start date and ramp of each benefit. Apply contribution margins to incremental sales. Separate recurring savings from one-time costs and potential lost sales.'],
  ['Validate','Challenge overlapping benefits','Remove amounts already included in operating plans. Distinguish cash timing from recognized expense. Test a delay and a case with no synergies.']
 ]);
 moduleRow('MCombined','analysis','layers',modelText('Pro forma combination','Combinação pro forma'),'Combined closing balances and earnings attributable to common shareholders.','MStandalone MFunding MPurchase MSynergy','CFI · Merger model','M&A consolidated pro forma earnings combined merger fusão demonstrações combinadas',[
  ['Build','Bridge to the closing balance sheet','Combine comparable balances and separately show consideration, funding, acquired equity elimination, remeasurement and other supported closing adjustments. Require assets less liabilities and equity to equal zero.'],
  ['Build','Bridge to combined earnings','Add aligned standalone results from the applicable date. Show incremental operating effects, purchase accounting charges, financing expense, lost interest on cash used, taxes and claims ahead of common shareholders.'],
  ['Validate','Explain the adjustments','Keep statutory and full-period illustrative views separate. Reconcile every adjustment to its source and distinguish recurring effects from one-time items.']
 ]);
 moduleRow('MEps','analysis','percent',modelText('Accretion / dilution','Acréscimo ou diluição do LPA'),'Standalone and pro forma diluted earnings per share with an explanation of the change.','MStandalone MCombined','CFI · Merger model','EPS merger accretion dilution LPA diluição M&A',[
  ['Build','Reconcile diluted shares','Start with the buyer’s diluted weighted-average shares. Include new issuance, conversions and retirements under the transaction terms. Weight them consistently with the earnings period.'],
  ['Validate','Compare earnings per share','Divide earnings attributable to common shareholders by matching diluted shares for each view. Report the absolute EPS change and, for a meaningful positive base, pro forma EPS divided by standalone buyer EPS less one. Show the impact with and without incremental benefits when supported.']
 ]);
}

function registerPlanningChecks(){
 const rules=[
  ['STAFFCOST','MStaff MCosts','Trace payroll into expenses','Tie production payroll and overhead payroll separately to the cost totals. Eliminate any duplicate allowance built into unit costs.'],
  ['BUDGETSALES','MRevenue MBudget','Reconcile the sales budget','Tie the phased revenue plan to product or department totals. Explain volume, price and mix differences from the annual target.'],
  ['BUDGETCOST','MCosts MBudget','Check the cost budget','Match direct costs and overhead by month. Reconcile variable costs to activity levels and fixed expenses to commitments.'],
  ['BUDGETDEP','MDep MBudget','Check the EBITDA to EBIT bridge','Match the planned charge to the operating budget in each month. Explain other amortization separately.'],
  ['BUDGETACT','MActuals MBudget','Reconcile actuals against budget','Compare each closed month with the corresponding approved budget. Show actual less budget and classify the impact on profit. Reconcile monthly variances to the year-to-date difference.'],
  ['ROLLCUT','MActuals MForecast','Prevent overlaps at the cutoff','Tie the final closed period to its source and the first open period to the next calendar date. Count each date once in the current-year projection.'],
  ['ROLLSALES','MRevenue MForecast','Carry sales into the outlook','Tie open-period sales and the appended period to their driver-based projections. Confirm that the last observed growth rate is not implicitly compounded twice.'],
  ['ROLLCOST','MCosts MForecast','Carry expenses into the outlook','Link open-period direct costs and overhead once. Test the first open period for repeated accruals or missing commitments.'],
  ['ROLLBRIDGE','MForecast MRevision','Close the revision bridge','Tie each overlapping date to the latest outlook. Require the explained change plus any reported residual to equal the movement from the prior snapshot.'],
  ['BUDGETROLL','MBudget MForecast','Compare forecast with approved budget','Align the current fiscal year to the fixed budget. Keep later rolling periods outside the comparison. Explain the projected gap by driver and verify the budget version stays unchanged.'],
  ['BUDGETYEAR','MActuals MBudget MForecast','Prove the full-year variance','The closed-period actual variance plus the open-period forecast variance must equal the latest full-year estimate less the annual budget. Require a zero reconciliation difference.'],
  ['CASHCUT','MActuals MCashPlan','Agree opening cash to the bank cutoff','Reconcile bank and book differences and exclude restricted funds. Avoid counting cleared receipts or payments in the first forecast interval.'],
  ['CASHIN','MReceipts MCashPlan','Tie cash collections','Match settlement totals by date to inflows and investigate missing or duplicated collection batches.'],
  ['CASHOUT','MPayments MCashPlan','Tie cash disbursements','Reconcile the payments calendar to cash outflows. Check signs and confirm required settlements precede discretionary financing.'],
  ['CASHDIRECT','MCashPlan MCf','Reconcile direct and indirect cash views','Aggregate to the same period, align the cash perimeter and bridge timing differences. Reconcile the two closing cash balances after all financing effects.'],
  ['ENTRYFUNDS','MEntry MFunding','Tie the purchase consideration','Reconcile the portion acquired to cash, issued equity and noncash rollover. Trace any debt refinanced to its own use without including it again in equity consideration.'],
  ['OPENDEBT','MFunding MDebt','Tie closing funding to opening debt','Reconcile closing draws and debt retained to opening principal by instrument. Explain any difference between proceeds and face value.'],
  ['REPAY','MDebt MSweep','Apply the cash sweep once','Tie draws, mandatory principal and optional payments to the debt roll-forward. Recompute interest with the stated timing. Prevent negative debt or a simultaneous draw and sweep on the same facility.'],
  ['SWEEPWC','MWC MSweep','Tie changes in operating capital','Use each signed working capital movement once in the cash available for principal. Exclude any liability movement already reflected in cash taxes.'],
  ['SWEEPASSETS','MAssets MSweep','Check reinvestment before debt service','Deduct only the cash portion of investment and reconcile any disposals to actual proceeds. Exclude noncash depreciation from the cash deduction.'],
  ['EXITDEBT','MSweep MExit','Reconcile exit net debt','Use the remaining debt after the final payment and the cash still available at sale. Verify swept cash is not also added to equity proceeds.'],
  ['EXITMULT','MIs MExit','Check the terminal earnings base','Tie the exit multiple denominator to the same trailing or forward earnings period. Bridge operating profit to EBITDA and identify any normalization.'],
  ['INITIAL','MFunding MReturns','Trace sponsor equity at entry','Match the initial sponsor outflow to equity actually invested. Exclude debt proceeds, seller rollover and contributions from other investors.'],
  ['EXITPROCEEDS','MExit MReturns','Trace sponsor proceeds at exit','Match the final distribution to net sponsor proceeds at the exit date. Exclude proceeds allocated to other holders and any interim amounts already distributed.'],
  ['BUYOUT','MEntry MSweep MExit MReturns','Explain the LBO return','Bridge opening to ending equity using changes in earnings, valuation multiple and net debt. Separately reconcile ownership, fees and interim flows to sponsor proceeds. Recheck MOIC and the dated return under the downside case.'],
  ['ALLOCATE','MEntry MPurchase','Tie consideration to the allocation','Use fair value of consideration transferred on the correct date. Reconcile transaction expenses and financing costs separately from the price paid for the business.'],
  ['PROFORMACOST','MPurchase MCombined','Reconcile acquisition adjustments','Match post-close asset values, goodwill, tax effects and incremental charges to the acquisition schedule. Avoid counting the original target equity twice.'],
  ['PROFORMADEBT','MFunding MCombined','Reconcile merger financing','Tie cash used, borrowing, refinancing and shares issued to their closing entries. Apply the related interest effects from the applicable date.'],
  ['BENEFITS','MSynergy MCombined','Trace realized synergies','Match the earnings bridge to phased benefits net of integration expenses and taxes. Confirm removal of each benefit restores the corresponding unadjusted line.'],
  ['EPS','MCombined MEps','Reconcile pro forma EPS','Reconcile the numerator to combined earnings available to common shareholders and tie the share impact to the same period. Explain any change in the sign of accretion.']
 ];
 for(const [id,source,title,detail] of [
  ['PLAN','MBudget','Check the budget summary','Match annual targets and monthly phasing to the approved operating plan. Identify the approval date and version.'],
  ['OUTLOOK','MForecast','Check the forecast summary','Show the cutoff, remaining fiscal year and forward horizon separately. Match the reported outlook to the active driver set.'],
  ['BANK','MCashPlan','Check the liquidity warning','Show the minimum available cash, first breach date and peak funding gap. Tie them to the complete forecast series.'],
  ['SPONSOR','MReturns','Check the sponsor return summary','Match the ownership basis, exit date, MOIC and annualized return to the selected scenario.'],
  ['MERGER','MEps','Check the merger summary','Show standalone and combined EPS for the same period and tie the direction of the change to its component amounts.']
 ])rules.push([id+'DASH',source+' MDash',title,detail]);
 for(const row of rules)whenTogether(...row);
}
