// Model Studio's reusable financial modules. Guide references use printed page numbers.
// Links describe the build order. The workbook can present the same sections in another order.
const modelPacks=[
 {id:'three',group:'fpa',title:modelText('Three-statement model','Modelo de três demonstrações'),description:modelText('Link the statements to project profitability, liquidity and solvency.','DRE, DFC e balanço patrimonial com verificações de consistência.'),keys:['MIs','MCf','MBs']},
 {id:'budget',group:'legacy',title:modelText('Budgeting','Orçamento'),description:modelText('Allocate annual or multi-year targets and spending by department.','Distribua metas anuais ou plurianuais e gastos por departamento.'),
  keys:['MTime','MDrivers','MInputs','MRevenue','MStaff','MCosts','MDep','MBudget','MDash']},
 {id:'forecast',group:'legacy',title:modelText('Rolling forecast','Previsão contínua'),description:modelText('Roll actuals forward with new revenue, staffing and pipeline assumptions.','Atualize as projeções de receita, equipe e funil com os dados realizados.'),
  keys:['MTime','MDrivers','MInputs','MActuals','MPipeline','MStaff','MRevenue','MCosts','MForecast','MRevision','MDash']},
 {id:'drivers',group:'legacy',title:modelText('Driver-based model','Modelo por direcionadores'),description:modelText('Trace price, churn, conversion and staffing through to financial outputs.','Relacione preço, cancelamentos, conversão e capacidade aos resultados financeiros.'),
  keys:['MTime','MDrivers','MInputs','MPipeline','MStaff','MOperating','MRevenue','MCosts','MDash']},
 {id:'liquidity',group:'legacy',title:modelText('Cash flow & working capital','Fluxo de caixa e capital de giro'),description:modelText('Track collections, inventory, supplier payments and funding gaps.','Acompanhe recebimentos, estoques, pagamentos e necessidades de financiamento.'),
  keys:['MTime','MInputs','MActuals','MWC','MReceipts','MPayments','MCashPlan','MCapitalNeed','MDash']},
 {id:'scenarioLegacy',group:'legacy',title:modelText('Scenario & sensitivity','Cenários e sensibilidade'),description:modelText('Compare base, upside and downside cases and isolate individual assumptions.','Compare cenários base, otimista e pessimista e isole premissas individuais.'),
  keys:['MTime','MInputs','MDrivers','MScenario','MSensitivity','MDash']},
 {id:'variance',group:'legacy',title:modelText('Variance analysis','Análise de desvios'),description:modelText('Explain actual performance against a locked budget or earlier forecast.','Explique desvios entre o realizado e o orçamento ou a previsão anterior.'),
  keys:['MTime','MInputs','MActuals','MVariance','MDash']},
 {id:'capital',group:'legacy',title:modelText('Capital budgeting / DCF','Orçamento de capital / FCD'),description:modelText('Evaluate a project with payback, NPV, IRR and ROI.','Avalie projetos por payback, VPL, TIR e ROI.'),
  keys:['MTime','MInputs','MDrivers','MInvestment','MProjectReturn','MSensitivity','MDash']},
 {id:'trend',group:'legacy',title:modelText('Trend analysis','Análise de tendências'),description:modelText('Five ratio families, period averages and trend charts.','Cinco grupos de indicadores, médias e gráficos de tendência.'),keys:['MProfit','MUtil','MLeverage','MLiquidity','MGrowth','MTrend']},
 ...fpaPacks,
 ...valuationPacks,
 {id:'dcf',group:'val',title:modelText('DCF','FCD'),description:modelText('Link editable assumptions, supporting schedules and all three statements to free cash flow, discounted value, equity value and scenario comparisons.','Vincule premissas editáveis, quadros de apoio e as três demonstrações ao fluxo de caixa livre, ao valor presente, ao valor do patrimônio e à comparação de cenários.'),
  keys:['MCover','MTime','MDrivers','MData','MInputs','MRevenue','MCosts','MDep','MAssets','MDebt','MTax','MWC','MIs','MEquity','MCf','MBs','MFcf','MScenario','MDiscount','MTerminal','dcf','MValue','MSensitivity','MDash','MFormat']},
 {id:'lbo',group:'val',title:modelText('LBO','LBO'),description:modelText('Model buyout funding, debt repayment, exit and sponsor returns.','Modele uma aquisição alavancada, amortização, saída e retorno do investidor.'),
  keys:['MTime','MInputs','MDrivers','MEntry','MFunding','MRevenue','MCosts','MDep','MAssets','MWC','MDebt','MTax','MIs','MSweep','MExit','MReturns','MDash']},
 {id:'credit',group:'val',title:modelText('Credit analysis','Análise de crédito'),description:modelText('Review borrower liquidity, leverage, debt service and downside headroom.','Avalie liquidez, alavancagem, serviço da dívida e folga em cenários adversos.'),
  keys:['MTime','MInputs','MDrivers','MIs','MCf','MBs','MDebt','MProfit','MLeverage','MLiquidity','MService','MScenario','MCovenant','MCredit','MDash']},
 {id:'merger',group:'val',title:modelText('M&A','Fusões e aquisições'),description:modelText('Combine buyer and target and check EPS accretion or dilution.','Combine adquirente e alvo e avalie o efeito no lucro por ação.'),
  keys:['MTime','MInputs','MDrivers','MEntry','MFunding','MStandalone','MPurchase','MSynergy','MCombined','MEps','MDash']},
 {id:'intro',group:'examples',title:modelText('Intro workbook','Modelo introdutório'),description:modelText('The three statements with drivers, operating and financing schedules, and charts.','Demonstrações, premissas, cálculos operacionais, financiamento e gráficos.'),keys:['MCover','MTime','MDrivers','MInputs','MRevenue','MCosts','MWC','MDep','MAssets','MDebt','MTax','MIs','MEquity','MCf','MBs','MDash']},
 {id:'cash',group:'examples',wf:'val',title:modelText('Cash flow & DCF','Fluxo de caixa e DCF'),description:modelText('The 13 building blocks in Figure 06 of the CFI guide.','Os 13 blocos da figura 06 do guia CFI.'),keys:['MCover','MDrivers','MInputs','MRevenue','MCosts','MIs','MWC','MDep','MAssets','MTax','MFcf','dcf','MDash']},
 {id:'retail',group:'examples',title:modelText('Small retailer','Pequeno varejista'),description:modelText('Linked statements, capital returns, operating ratios and two DuPont views.','Demonstrações integradas, retornos, indicadores e duas análises DuPont.'),keys:['MCover','MIs','MCf','MBs','MCapital','MProfit','MUtil','MLeverage','MLiquidity','MGrowth','MDupont3','MDupont5']}
];

// The English brief is the portable content shared with the installed artifact.
// Each row supplies a deliverable and individually editable, stable checklist items.
const modelingRows=[];
function moduleRow(id,group,icon,title,output,links,ref,aliases,items){
 const inputs=links.split(' ').filter(Boolean);
 const tasks=items.map(([kind,label,detail],i)=>({id:id+'.'+(i+1),kind,title:label,detail,essential:kind!=='Detail',note:'',status:' '}));
 modelingRows.push({key:id==='Bdcf'?'dcf':id,group,icon,ref,aliases,block:{id,title,output,inputs,tasks}});
}
moduleRow('MCover','setup','book','Cover','A dated cover with the reporting entity, decision, contents and check status.','','Present the decision and check status first · CFI pp. 19–22','capa index contents',[
 ['Ask','Define the audience and decision','Record who will use the model, the question to answer, the reporting boundary, the as-of date and the version. List only requested outputs.'],
 ['Build','Organize the printed model','Put the cover first. In the contents, lead with selected results, then key assumptions, then supporting detail. Include page references, the owner and any approved limitations.'],
 ['Validate','Expose failed checks','Summarize the active checks on the cover. Display unresolved inputs and failures separately. A missing test must never produce an all-clear status.']
]);
moduleRow('MTime','setup','clock','Timeline & units','A common time axis, reporting scale and actual-to-forecast boundary.','','One time axis with aligned, stacked period columns · CFI pp. 31–42, 83–87 · Intro Model 5–7','periodicity dates forecast períodos unidades layout vertical stacked',[
 ['Adapt','Set the time axis once','Use the simplest frequency that answers the question. Separate historical and forecast periods and derive days from the agreed dates.'],
 ['Build','Align stacked sections','Stack schedules vertically with the same period in the same column unless the specified layout requires a different axis. Keep dates contiguous. Freeze labels and headers. Mark currency and scale once per section and label any exceptions.'],
 ['Validate','Test boundaries and aggregation','Check the last actual, first forecast and final period. Keep monthly or quarterly intervals contiguous. Use a separate annual summary when required, summing flows and taking ending balances for stocks. Check copied formulas for offset errors.']
]);
moduleRow('MDrivers','setup','sliders','Drivers','Material, uncertain assumptions with a visible active case.','','Separate material, uncertain drivers from routine inputs · CFI pp. 11–14 · Intro Model 10–27','drivers direcionadores cenários scenarios assumptions',[
 ['Ask','Identify what moves the decision','Trace the requested result back to the few variables that both materially affect it and plausibly vary. Record source, units, owner and basis for each range.'],
 ['Build','Select a case in one place','Where scenarios are needed, store supported low, base and high values and feed a single selected row for each driver. If one switch controls several drivers, display the active case wherever results are shown.'],
 ['Validate','Test every assumption','For each independent assumption, identify its editable input, expected effect and dependent outputs. When authorized to build, change each input individually in a copy. Verify automatic recalculation, log the results and restore the baseline before the next test.']
]);
registerDataBlock();
moduleRow('MInputs','setup','data','Inputs','Source-backed actuals, opening balances and other assumptions entered once.','MData','One source per assumption, entered once · CFI pp. 14–15, 60–63, 83–87','premissas dados historical historicals actuals assumptions',[
 ['Ask','Map source evidence','Record the source file, tab or page, date, unit, scale and sign for each required item. Separate reported history from estimates, confirmed zeroes and missing values. Request unresolved inputs.'],
 ['Build','Maintain one source per value','Expose every modeling assumption as an editable input. Keep reported history and calculated results separate. Link all dependent formulas to one active value per assumption, period and case. Use blue for typed values and black for formulas and links, respecting an existing workbook legend.'],
 ['Validate','Reconcile the starting point','Tie actuals and opening balances to the supplied evidence. Identify any reclassifications and currency conversions. Retain the original file and log every difference with its unit and period.']
]);
moduleRow('MRevenue','schedules','trend','Revenue','Revenue by period with a traceable bridge from the operating assumptions.','MDrivers MInputs MOperating','Revenue schedule from inputs to calculations to total · CFI pp. 10, 43–44, 69 · Intro Model 10, 35','receita vendas sales turnover preço volume',[
 ['Build','Choose the supported sales basis','Place demand, pricing or growth inputs above the calculation. For a growth projection use prior revenue × (1 + sales growth). For an operating build use units sold × net price by segment. Use one governing method.'],
 ['Build','Roll up the revenue schedule','Show intermediate price, volume, mix or growth effects where material. Sum the segments once, net of documented discounts and returns. Place the total at the foot of the schedule.'],
 ['Validate','Test the revenue bridge','Reconcile the base period to reported sales and explain the change to the first forecast. Check units, capacity constraints, duplicate volume and the treatment of partial periods.']
]);
moduleRow('MCosts','schedules','bars','Costs','Cost of goods sold, gross profit and operating cost totals by period.','MRevenue MDrivers MInputs MStaff MOperating','Cost components shown before their totals · CFI pp. 10, 43–44 · Intro Model 11–14, 36–41','custos despesas gastos cost of sales COGS opex SG&A',[
 ['Build','Separate production costs and overhead','Use the agreed cost basis. For a margin forecast derive the magnitude of COGS from sales × (1 − gross margin). For unit economics use quantity × cost per unit. Identify the expense base for each remaining category.'],
 ['Build','Show cost components and totals','Group fixed and variable expenses, document the sign convention and show each calculation before the subtotal. Keep noncash costs distinct from cash operating costs.'],
 ['Validate','Rebuild gross profit','Check that sales less the positive cost of sales equals gross profit. Reconcile the implied margin and explain any change in fixed or variable cost behavior.']
]);
moduleRow('MDep','schedules','clock','Depreciation','An auditable charge by period for assets in service.','MRevenue MDrivers MInputs','Depreciation by period from a documented method · CFI pp. 64–68 · Intro Model 15, 147–152','depreciação waterfall vintage D&A',[
 ['Adapt','Select a depreciation method','Follow the documented basis. Where the approved basis is a depreciation rate on sales, link the rate and corresponding period sales. For a vintage-based model use opening assets and new investment by in-service date, useful life and residual value. Do not combine the two methods for the same assets.'],
 ['Build','Show the charge by period','For a waterfall place investment vintages down rows and reporting periods across columns. Begin each row at its service date, stop at retirement or the depreciable limit and sum each period.'],
 ['Validate','Check the asset life','Test the first and last expense periods, reconcile old and new asset charges to the total and flag any charge beyond the depreciable base.']
]);
moduleRow('MAssets','schedules','layers','Assets & capital expenditure','Opening PP&E, additions, disposals, depreciation and closing net PP&E.','MInputs MDrivers MRevenue MDep','Roll net PP&E forward from opening to closing balance · CFI pp. 64–68 · Intro Model 145–153','assets ativos imobilizado pp&e PPE capital expenditure capex corkscrew roll-forward',[
 ['Build','Establish the investment basis','Use either a supported capex plan or a target closing asset balance. When turnover is the driver, divide revenue by capital asset turnover for target PP&E and solve for required additions. Flag a missing or zero turnover assumption.'],
 ['Build','Roll net PP&E forward','Carry the prior close into the opening row. Add capitalized expenditure, subtract the book value of disposals and depreciation, then show any other evidenced changes separately.'],
 ['Validate','Reconcile additions and closing assets','Compare the calculated close to the target or source register. Separate noncash additions from cash purchases. Investigate a negative implied investment before treating it as a disposal.']
]);
moduleRow('MDebt','schedules','percent','Debt & interest','Debt balances, net borrowing and interest by instrument.','MInputs MDrivers','Roll debt forward, state the interest convention and handle circularity · CFI pp. 64–69, 72–74 · Intro Model 161–169','capital structure dívida juros revolver financing',[
 ['Build','Roll each instrument forward','Start with the previous close, add draws, subtract repayments and isolate noncash movements. Link the ending balance or reconcile it to the target. Separate cash principal flows from interest.'],
 ['Build','State the interest convention','Apply the contractual rate and period fraction to the agreed balance basis. Document whether the facility uses beginning or average debt. Show the inputs and resulting charge separately for each facility.'],
 ['Validate','Test circularity and facility limits','Trace any interest loop caused by cash-dependent borrowing. If present, document the approved break or solution, test recovery and check the funding limit. Do not silently enable iteration or force a balancing draw.']
]);
moduleRow('MTax','schedules','percent','Income tax','A bridge from pretax income to expense, payable and cash taxes.','MRevenue MCosts MDep MDebt MDrivers MInputs','Bridge tax expense to tax payable and cash tax · CFI pp. 10, 43–44 · Intro Model 17, 24, 48, 136','taxes income taxes imposto de renda impostos',[
 ['Build','Establish the tax basis','Reference pretax earnings before the tax line, identify applicable adjustments and use the approved rate. Separate current and deferred expense when supported. Document the treatment of losses.'],
 ['Build','Bridge accrual to settlement','Roll current tax payable from opening obligation plus current tax accrued less payments, with other movements itemized. Use the supplied payable percentage only when the source model specifies it.'],
 ['Validate','Explain the difference','Reconcile the closing liability and identify which portion of the expense is noncash. Do not deduct the same payment and liability movement twice.']
]);
moduleRow('MWC','schedules','swap','Working capital','Operating balances and the signed cash effect of each period’s movement.','MRevenue MCosts MTax MDrivers MInputs','Drive operating balances from day counts and show their cash effect · CFI pp. 43–44, 61–63 · Intro Model 122–143','capital de giro AR AP DSO DIO DPO inventory receivables payables NWC',[
 ['Build','Map operating balances to drivers','Use days in the period. Apply receivable days to sales and inventory and payable days to positive cost of sales, dividing each product by period days. State whether balances are closing or average.'],
 ['Build','Translate movements into cash','An increase in an operating asset consumes cash and an increase in an operating liability releases cash. List each effect separately and sum them below. Keep financing and cash outside operating working capital.'],
 ['Validate','Tie opening and closing movements','Reconcile each change to consecutive balances after excluding noncash movements. If income tax payable is included, show it separately and count the cash effect once.']
]);
moduleRow('MIs','statements','bars','Income Statement','Revenue through gross profit, operating profit, pretax income, tax and net income.','MRevenue MCosts MDep MDebt MTax MActuals MBudget MForecast','Connect the statements: link income lines to their schedules · CFI pp. 69–71 · Intro Model 31–51','DRE demonstração de resultado profit loss P&L IS three statement 3-statement',[
 ['Build','Link revenues and operating expenses','Link each reported line directly to its source. Subtract cost of sales from revenue for gross profit. Follow the reporting signs and deduct each applicable operating cost, including depreciation, once to reach EBIT. Keep complex calculations in their source schedules. If a source is outside scope, request its total and evidence.'],
 ['Build','Bridge EBIT to net income','Show interest and other nonoperating items separately, subtotal earnings before taxes and deduct the tax expense. If common dividends are shown, keep them below net income.'],
 ['Validate','Reconcile earnings by period','Tie the reported base period to its source. Check gross profit, EBIT, pretax profit and net income independently. Record unresolved differences by period.']
]);
moduleRow('MEquity','schedules','balance','Equity & retained earnings','Separate share capital and retained earnings roll-forwards.','MInputs MDrivers MIs','Roll share capital and retained earnings forward · CFI pp. 64–69 · Intro Model 171–183','patrimônio líquido dividendos capital structure retained earnings dividends',[
 ['Build','Track capital transactions','Carry forward opening contributed capital. Show issuance, repurchases and noncash transactions by class before closing capital. Distinguish proceeds from accounting changes.'],
 ['Build','Roll retained earnings forward','Start from the prior close. Add current earnings, deduct declared dividends and show supported direct adjustments separately. Apply the approved payout basis and distinguish declarations from payments.'],
 ['Validate','Check the equity bridge','Reconcile movements to the closing balances. Confirm that owner distributions reduce equity once and that each next opening equals the previous close.']
]);
moduleRow('MCf','statements','swap','Cash Flow Statement','Cash from operations, investing and financing, with a beginning-to-ending cash bridge.','MIs MWC MAssets MDebt MEquity MDep','Connect the statements: net income to operating cash, opening to closing cash · CFI pp. 69–71 · Intro Model 88–114','DFC demonstração dos fluxos de caixa CFS CFO CFI CFF three statement 3-statement',[
 ['Build','Reconcile earnings to operating cash','Start the indirect method with net income. Reverse noncash charges once. Deduct increases in operating assets and add increases in operating liabilities. Explain any differences caused by reclassifications or noncash movements.'],
 ['Build','Classify investing and financing cash','Separate asset purchases and disposal proceeds from borrowings, principal payments, share transactions and dividends paid. Show a subtotal for each activity. Exclude noncash transactions.'],
 ['Validate','Roll opening cash to closing cash','Opening cash plus operating, investing and financing flows plus any separately evidenced exchange effect must equal closing cash. Carry the close forward.']
]);
moduleRow('MBs','statements','balance','Balance Sheet','Assets, liabilities and equity, with an independent balance check for every period.','MCf MIs MWC MAssets MDebt MEquity MTax','Connect the statements: closing balances that balance in every period · CFI pp. 69–71 · Intro Model 55–84','BP balanço patrimonial financial position BS three statement 3-statement',[
 ['Build','Link period-end assets','Use the same reporting date and units for cash, receivables, inventories, net PP&E and any other supported assets. Show current and total assets separately. Use end-of-period balances.'],
 ['Build','Link liabilities and equity','Separate operating payables, taxes payable, interest-bearing debt and other obligations. Link contributed capital and retained earnings to their closing amounts. Show total liabilities, total equity and their combined total.'],
 ['Validate','Prove the balance sheet balances','For every historical and forecast period, compute total assets minus total liabilities minus equity. Require zero within stated precision. Flag the first break and trace its source. Never plug cash, debt or equity.']
]);
moduleRow('MFcf','schedules','money','Free cash flow','A bridge from operating performance to cash available to the chosen capital providers.','MIs MTax MWC MAssets MDep MForecast','Choose the claim on cash and show reinvestment · CFI p. 10, fig. 06','FCFF FCFE fluxo de caixa livre unlevered',[
 ['Adapt','Choose the claim on cash','State whether the requested measure belongs to the firm or equity holders. Document the tax basis, financing treatment, units and timing of each flow.'],
 ['Build','Make reinvestment visible','For firm cash flow, begin with after-tax operating profit. Add noncash operating charges and deduct cash investment and the increase in operating working capital. For an equity measure, start with net income, adjust for noncash charges and reinvestment, and include net borrowing.'],
 ['Validate','Audit the cash bridge','Reconcile the source and sign of each adjustment. Identify financing, nonrecurring items and any tax payable already included elsewhere so no movement is counted twice.']
]);
moduleRow('Bdcf','schedules','target','DCF valuation','Discounted forecast cash flows, terminal contribution and the value of the selected claim.','MFcf MDiscount MTerminal','Discount forecast and terminal value separately · CFI p. 10, fig. 06','dcf discounted cash flow valuation fluxo de caixa descontado',[
 ['Build','Separate forecast and terminal value','Place dated cash flows, discount factors and present values on separate rows. Document the terminal method, normalize the first continuing period and bring the terminal value back from the correct date.'],
 ['Validate','Reconcile the valuation','Tie forecast and terminal present values to the reported result. Confirm that growth stays below the discount rate for a perpetuity. Show assumptions for any conversion between enterprise and equity value.']
]);
moduleRow('MCapital','analysis','balance','Invested capital & NOPAT','After-tax operating profit, invested capital and an independent net asset reconciliation.','MIs MBs','Reconcile invested capital from two directions · Small Retailer · Financial Statements 112–135','capital empregado net operating profit net assets roic',[
 ['Build','Reconcile capital from two directions','Apply the supported operating tax rate to EBIT. For an operating business, calculate interest-bearing liabilities less cash plus equity, then independently total current assets less cash plus long-term assets less non-interest-bearing current liabilities.'],
 ['Validate','Explain the capital difference','Tie invested capital to operating net assets on the same perimeter. Explain any excluded nonoperating balances and verify that only interest-bearing liabilities enter debt.']
]);
moduleRow('MProfit','analysis','percent','Profitability & returns','Return measures and margins on a consistent earnings, capital and period basis.','MIs MBs MCapital','Returns and margins on consistent earnings and capital bases · Trend · Profitability 8–21 / Retailer · Ratio Calculations 3–64','profitability ROE ROA ROIC margins rentabilidade margens',[
 ['Build','Define each return and margin','Link the matching earnings and revenue series for gross, EBITDA, EBIT and net margins. Divide net income by the stated equity base for ROE. Use return on assets, net assets or invested capital only when supported by the brief.'],
 ['Validate','Check denominators and margin movement','Label average versus closing balances and keep the same convention across periods. Reconcile the expense ratios to the margin bridge. Flag an unavailable or zero denominator instead of returning an artificial zero.']
]);
moduleRow('MUtil','analysis','clock','Asset utilization','Turnover, days measures and the cash conversion cycle.','MIs MBs MWC','Match activity to the balance it turns over · Trend · Utilization 8–24 / Retailer · Ratio Calculations 68–103','turnover eficiência prazos ciclo de caixa DSO DIO DPO',[
 ['Build','Match activity to balance exposure','Relate sales to assets, cash and receivables. Use the positive cost of goods sold for inventory and payables in these templates. Document period days and whether the denominator uses closing or average balances.'],
 ['Validate','Reconcile the conversion cycle','Check receivable days plus inventory days less payable days. Rebuild one days ratio from its turnover using the same time basis. Report the movement in days.']
]);
moduleRow('MLeverage','analysis','layers','Leverage','Capital structure and debt coverage measures with explicit definitions.','MIs MBs MDebt','Define interest-bearing debt explicitly · Trend · Leverage 8–12 / Retailer · Ratio Calculations 106–123','leverage gearing dívida alavancagem',[
 ['Build','Define interest-bearing debt','Separate interest-bearing principal from total liabilities. Divide debt by equity and by matched-period EBITDA. For net leverage, identify the available cash deducted.'],
 ['Validate','Explain unusual multiples','Tie the debt perimeter to the source. Flag nil or negative earnings and nonpositive equity where multiples lose meaning. Keep book and market measures separate.']
]);
moduleRow('MLiquidity','analysis','data','Liquidity','Current and quick ratios with a clear definition of short-term resources.','MBs','Define the short-term resources behind current and quick ratios · Trend · Leverage 33–42 / Retailer · Ratio Calculations 127–139','liquidez liquidity current quick',[
 ['Build','Measure current coverage','Compare current assets with current liabilities. Under the simple quick ratio definition, remove inventory from the numerator for the quick ratio. Document other restrictions or exclusions before changing that definition.'],
 ['Validate','Test the numerator and timing','Check that the difference between current and quick ratios agrees to excluded assets divided by current liabilities. Flag a zero denominator and inconsistent measurement dates.']
]);
moduleRow('MGrowth','analysis','trend','Growth','Comparable period growth in revenue, EBITDA, earnings and assets.','MIs MBs','Compare like-for-like periods · Trend · Growth 8–18 / Retailer · Ratio Calculations 142–168','growth crescimento year over year yoy',[
 ['Build','Use like-for-like periods','For each supplied measure divide the change by the prior comparable period. Leave the first observation without a prior base open. Identify any change in reporting scope, period length or currency.'],
 ['Validate','Review exceptional bases','Flag a zero, missing or sign-changing base. Show the absolute movement when percentage growth misleads. Check that each comparison references the intended prior period.']
]);
moduleRow('MDupont3','analysis','fork','Three-step DuPont','A three-factor explanation of return on equity.','MProfit MUtil MLeverage','Explain return on equity with three factors · Retailer · Ratio Calculations 172–187 · 3 Step DuPont Pyramid','dupont pyramid ROE 3 step decomposição',[
 ['Build','Show the three ROE factors','Link net margin, asset turnover and assets divided by equity. Display each driver and its source separately before multiplying the three.'],
 ['Validate','Recompose return on equity','Compare the product with net income divided by equity on the same balance basis. Show the residual and flag any unexplained difference beyond the agreed tolerance.']
]);
moduleRow('MDupont5','analysis','fork','Five-step DuPont','An ROE bridge separating tax, interest, operations, turnover and financing.','MProfit MUtil MLeverage','Explain return on equity with five factors · Retailer · Ratio Calculations 190–211 · 5 Step DuPont Pyramid','dupont pyramid ROE 5 step decomposição',[
 ['Build','Expand the profit contribution','Multiply net income / pretax earnings, pretax earnings / EBIT, EBIT / sales, sales / assets and assets / equity. Keep the underlying periods aligned and identify undefined factors.'],
 ['Validate','Trace each source of the change','Compare the product with reported ROE. Show each factor on the pyramid and identify whether tax, financing or operating drivers explain the change.']
]);
moduleRow('MTrend','analysis','trend','Trend charts','Period series and average reference lines with comparable chart scales.','MProfit MUtil MLeverage MLiquidity MGrowth','Chart each series against its period average · Trend Analysis · four analysis tabs','historical trend average benchmarks tendência média gráficos',[
 ['Build','Build the trend and its benchmark','For each chosen series show the observations in chronological order and a labeled arithmetic average of valid periods. Link the repeated benchmark to one cell.'],
 ['Validate','Audit the chart range','Check that the first and last available period are plotted. Keep totals and average columns outside the time series. Exclude missing observations from the average, retain true zeroes and label the units.']
]);
moduleRow('MDash','setup','bars','Dashboard','A decision page of linked results, active assumptions and exceptions.','MIs MCf MBs MFcf Bdcf MTrend MDupont3 MDupont5 MBudget MForecast MRevision MCashPlan MReturns MEps MOperating MCapitalNeed MScenario MSensitivity MVariance MProjectReturn MValue MCredit','Sketch the decision page first and link it to final outputs · CFI pp. 5–10, 19–26 · Intro Model 187–225','output summary charts graphs painel gráficos',[
 ['Ask','Sketch the decision page first','Define the question, key measures, time horizon and comparison before building. Work back from each requested exhibit to its output, calculation and inputs. Request missing evidence without adding unselected modules.'],
 ['Build','Link the selected exhibits','Use direct references to final outputs. Show units, dates, the actual-to-forecast boundary and any active case. Keep detailed logic out of charts and make the decision page readable before the supporting detail.'],
 ['Validate','Check the presentation','Tie one plotted point per series to its source and check axis units, ranges, scenario labels, warnings and print area. Show gaps where the source is unavailable.']
]);
moduleRow('MFormat','setup','list','Workbook layout & review','A navigable, printable model with consistent conventions and visible exceptions.','MTime','Plan the printed pages and keep formulas easy to trace · CFI pp. 16–37, 45–63, 75–95','layout formatting print page breaks labels navigation protection formatação',[
 ['Adapt','Plan the printed pages','Prioritize selected results and assumptions. Stack related schedules in one sheet and align period columns. Set page breaks between modules, fit the width and check legibility at print size.'],
 ['Build','Make formulas easy to trace','Keep precedents visible near the calculation. Group detail rows, freeze headers, use a consistent label hierarchy, show currency and scale, and distinguish typed values in blue from formulas in black. Use a consistent convention for negative values and zeroes.'],
 ['Validate','Review the delivered workbook','Inspect horizontal formula consistency, unresolved errors, broken links and first and last periods. Confirm that grouping, navigation and any approved protection leave intended inputs accessible. Do not introduce macros without explicit authorization.']
]);
registerPlanningBlocks();
registerTransactionBlocks();
registerAnalysisBlocks();
registerFpaBlocks();
registerValuationBlocks();
const modelIndex=new Map(modelingRows.map(row=>[row.block.id,row]));
const modelRules=[];
function whenTogether(key,ids,title,detail){
 const blocks=ids.split(' '),id='R.CFI'+key;
 modelRules.push({id,blocks,needs:[],when:{},to:[blocks.at(-1)],title,detail});
 return id;
}
whenTogether('PROFIT','MIs MCf','Tie net income to operating cash flow','Carry the same period’s net income into the first line of the indirect cash flow. Require a zero difference before noncash adjustments.');
whenTogether('EARNINGS','MIs MBs','Reconcile retained earnings','Opening retained earnings plus net income less declared dividends plus documented direct adjustments must equal closing retained earnings. Trace any residual.');
whenTogether('CASH','MCf MBs','Tie closing cash to the balance sheet','Link closing cash and equivalents to the same-date balance sheet and the next period’s opening cash. Require both differences to be zero on the same cash perimeter.');
whenTogether('LINK','MIs MCf MBs','Prove the integrated three-statement model','Design from the requested outputs back to inputs. For a new build stack Income Statement → Cash Flow Statement → Balance Sheet in aligned period columns. Preserve existing sheet order in a template. Trace one cash sale through net income, operating cash and retained earnings. Identify the timing and any tax or cost effects. Trace changes in projected profitability to liquidity and solvency. Require all three reconciliations and the accounting equation to hold in every period. Report the first failing period, source cells and residual. Restore the base case after authorized testing. CFI pp. 69–71, fig. 59.');
whenTogether('SOURCE','MDrivers MInputs','Keep one assumption owner','Reconcile overlapping assumptions to a single editable cell. A driver switch must feed every dependent use from its active value. Other inputs stay fixed during a case change.');
whenTogether('PERIOD','MTime MDrivers','Align actuals and assumptions','Use historical values to calibrate assumptions. Check days per period and formulas at the forecast boundary. Preserve the source units.');
whenTogether('GROSS','MRevenue MCosts','Reconcile the gross profit bridge','Use the same net sales and volume basis. Recompute the margin from revenue and cost of sales and match the selected cost driver. Explain any mix effect.');
whenTogether('SALES','MRevenue MIs','Trace the sales total','Link the revenue schedule total to reported revenue for each period. Test that a revised net price flows through once.');
whenTogether('EXPENSE','MCosts MIs','Trace the expense totals','Tie cost of sales and operating expenses to the corresponding statement lines. Confirm that a change of sign occurs once at most.');
whenTogether('FIXED','MDep MAssets','Tie the asset roll-forward','Reconcile each period’s charge to the reduction in carrying value. Verify the next opening equals the previous close.');
whenTogether('DACHARGE','MDep MIs','Reconcile depreciation expense','Link the scheduled charge once to operating profit.');
whenTogether('DAFLOW','MDep MCf','Check the noncash add-back','Reverse the charge once in operating cash flow.');
whenTogether('CAPEX','MAssets MCf','Reconcile cash investment','Tie cash asset purchases to investing outflows. Exclude noncash additions and separate disposal proceeds from book value.');
whenTogether('PPEND','MAssets MBs','Tie closing net assets','Match the closing PP&E roll-forward to the balance sheet each period.');
whenTogether('WORKCASH','MWC MCf','Reconcile working capital cash','Reconcile the sum of signed working capital movements to the operating cash adjustment. Avoid adding both the total and its components.');
whenTogether('WORKEND','MWC MBs','Tie operating balances','Match each closing receivable, inventory and payable to the balance sheet.');
whenTogether('TAXPAID','MTax MWC','Use one tax payable balance','Tie income tax payable to the same closing obligation. Isolate the cash effect from trade payables and keep deferred tax out of the current liability movement.');
whenTogether('TAXEXP','MTax MIs','Check the tax expense link','Use pretax earnings before the tax deduction. Link the resulting expense once. Reconcile any effective rate difference to the approved tax assumptions.');
whenTogether('INT','MDebt MIs','Trace interest into earnings','Tie the signed interest expense to the debt calculation and show any interest income separately.');
whenTogether('PRINCIPAL','MDebt MCf','Bridge debt cash movements','Reconcile borrowing proceeds less cash principal repayments to financing flows. Exclude noncash movements.');
whenTogether('LIABILITY','MDebt MBs','Tie outstanding principal','Match the closing amount per instrument to current and long-term balances once.');
whenTogether('CYCLE','MDebt MCf MBs','Test the cash and revolver loop','If average cash or revolver balances drive interest, trace the path back through cash generation. Record the circularity policy and demonstrate a working breaker or noncircular alternative. Verify base-case recovery. CFI pp. 72–74.');
whenTogether('OWNER','MEquity MBs','Tie the two equity balances','Check contributed capital and retained earnings separately before total equity.');
whenTogether('PAYOUT','MEquity MCf','Reconcile payments to owners','Match cash issuance, repurchases and paid dividends to financing cash flows. Bridge declared and paid dividends using changes in any outstanding dividend payable.');
whenTogether('CHARTIS','MIs MDash','Check the earnings exhibits','Link only the requested measures and margins. Tie EBITDA to EBIT plus depreciation and amortization included in EBIT.');
whenTogether('CHARTCF','MCf MDash','Check the cash flow exhibit','Tie operating, investing and financing series to the corresponding subtotals. Confirm that the displayed components reconcile to the cash movement.');
whenTogether('FCF','MFcf Bdcf','Match the discounted flow and discount rate','Use firm cash flow with the weighted average cost of capital or equity cash flow with the cost of equity. Align nominal or real terms, currency, timing and the value date.');
whenTogether('DCFVIEW','Bdcf MDash','Reconcile the displayed value','Check that the displayed claim, valuation date, scale and active case match the valuation output. Explain any enterprise-to-equity adjustments.');
whenTogether('COVER','MCover MDash','Review the presentation order','Print the cover and decision page before other selected detail. Confirm that the dates, units and status of outstanding checks agree.');
whenTogether('DUPONT','MDupont3 MDupont5','Compare both DuPont decompositions','The three- and five-factor products must reconcile to the same ROE using identical dates and balance conventions.');
whenTogether('CAPITAL','MCapital MProfit','Tie the operating return','Use the supported after-tax operating profit and consistent invested capital basis in the return ratio.');
for(const [id,key,label,detail] of [
 ['MProfit','PROF','profitability','ROE and gross, EBITDA, EBIT and net margins'],
 ['MUtil','UTIL','utilization','turnover, days and the cash conversion cycle'],
 ['MLeverage','LEV','leverage','debt to equity and debt to EBITDA'],
 ['MLiquidity','LIQ','liquidity','current and quick ratios'],
 ['MGrowth','GROW','growth','revenue, EBITDA, earnings and total asset growth']
])whenTogether('TREND'+key,id+' MTrend','Tie the '+label+' trend','Reconcile the series for '+detail+' to the chart inputs. Test the first comparable period, last observation and average reference line.');


registerPlanningChecks();
registerAnalysisChecks();
// Keep revisions out of portable rule definitions so older templates still match.
const checkIntroduced=new Map();
for(const id of registerCombinationChecks())checkIntroduced.set(id,2);
for(const id of registerInteractionChecks())checkIntroduced.set(id,3);
const currentLibraryVersion=9;
registerDataChecks();
registerSourceLinks();
registerFpaChecks();
registerValuationChecks();
registerSourceContext();
registerSetupChecks();
registerSetupInteractions();
registerSetupCombinations();
registerReferenceChecks();
registerReferenceInteractions();

// Keep the reusable statement text independent of course-specific cell addresses.
// Address examples are attached only to designs based on the corresponding workbook.
const modelMaps={
 intro:{
 MTime:'Intro · Model!D5:F5 holds three historical years and G5:K5 five forecasts. Keep the USD thousands scale and the day count on row 7.',
 MDrivers:'Intro · Map Model!10:17 and 20:27 to the original assumptions. Identify the method actually used before adopting any alternative shown at the right.',
 MRevenue:'Intro · Apply the growth driver in row 10 to prior-period sales.',
 MCosts:'Intro · Apply gross margin in row 11, distribution and research rates in rows 12 and 14 and the fixed marketing and administration cost on row 13.',
 MDep:'Intro · Use the sales-based assumption on row 15. Trace the charge through rows 147 and 152 using the expense sign.',
 MTax:'Intro · Use the tax rate on row 17 and the payable assumption on row 24. Keep tax expense and payment timing separate.',
 MIs:'Intro · Keep Model!31:51 in place. The key subtotals are rows 37, 43, 46 and 49. Preserve depreciation on row 42, interest on 45, taxes on 48 and dividends on 51.',
 MCf:'Intro · Keep Model!88:114 in place. Begin with net income on row 93. Preserve the three subtotals on rows 100, 104 and 110. Keep the add-back on 94, operating movements on 96–99, cash investment on 103 and financing on 107–109. Carry closing cash on row 114 into the next period’s row 112.',
 MBs:'Intro · Keep Model!55:84 in place. Show cash on row 60 and retained earnings on row 79. Compare total assets on row 67 with liabilities plus equity on row 82 in check row 84.',
 MWC:'Intro · Match days and tax payable assumptions on rows 122–130 to balances on 133–136 and their signed cash effects on 139–143.',
 MAssets:'Intro · Reconcile Model!150:153 with the turnover and depreciation bases on rows 145–147.',
 MDebt:'Intro · Retain the long-term debt schedule in Model!161:169 with the average balance basis.',
 MEquity:'Intro · Reconcile contributions in Model!171:174 and earnings and distributions in 176:183.',
 MDash:'Intro · Keep the linked earnings and cash exhibits in Model!187:225. Use rows 192–197 for revenue, EBITDA, net income and margins, and rows 200–203 for cash movements.'
 },
 retail:{
 MIs:'Small Retailer · Financial Statements!F:M contains eight periods in USD millions. Match the income statement on rows 3–30 to the original periods.',
 MCf:'Small Retailer · Preserve operating, investing and financing cash on Financial Statements rows 34–65. Start with net income on row 41 and close with cash on row 65.',
 MBs:'Small Retailer · Use Financial Statements rows 69–107. Keep cash on row 76. Row 107 tests the difference between rows 84 and 104.',
 MCapital:'Small Retailer · Reconcile NOPAT, invested capital and net assets in Financial Statements!112:135.',
 MProfit:'Small Retailer · Ratio Calculations rows 3–64 use F:M for supporting observations and O:V for the eight aligned results. Retain margin checks on rows 31, 38, 46 and 53.',
 MUtil:'Small Retailer · Use Ratio Calculations rows 68–103 and explain the funding gap in days on row 103.',
 MLeverage:'Small Retailer · Use Ratio Calculations rows 106–123. Separate liabilities, debt and net debt.',
 MLiquidity:'Small Retailer · Match Ratio Calculations rows 127–139, including EBITDA / interest expense on row 138.',
 MGrowth:'Small Retailer · Extend the changes in Ratio Calculations rows 142–168 to operating, financial and total leverage when the growth bases are meaningful.',
 MDupont3:'Small Retailer · Trace Ratio Calculations rows 172–187 to the three-step pyramid and compare row 186 to row 8 in check row 187 at the template tolerance of 0.0001.',
 MDupont5:'Small Retailer · Trace Ratio Calculations rows 190–211 to the five-step pyramid and compare row 210 to row 8 in check row 211 at the template tolerance of 0.0001.'
 },
 trend:{
 MProfit:'Trend Analysis · Profitability rows 8–21. Separate ROE, gross, EBITDA, EBIT and net margins.',
 MUtil:'Trend Analysis · Utilization rows 8–24. Include cash days and the conversion cycle on row 23.',
 MLeverage:'Trend Analysis · Leverage rows 8–12. Link the debt-to-equity and debt-to-EBITDA series.',
 MLiquidity:'Trend Analysis · Liquidity is on Leverage rows 33–42. Use rows 38 and 41 for the two coverage series.',
 MGrowth:'Trend Analysis · Growth rows 8–18. Keep the initial year blank and the seven comparable changes in D:J.',
 MTrend:'Trend Analysis · Use C:J as the period range and K for the valid-observation average. Tie each repeated line to that average.'
 }
};
// Each cross-reference belongs to the check that requires both ends of the link.
const modelLinks={
 intro:{
  PROFIT:'Link Model row 93 to row 49 in the same column.',
  CASH:'Tie Model row 60 to row 114.',
  EARNINGS:'Bridge prior Model row 79 to current row 79 using net income on 49 and signed dividends on 51.',
  SALES:'Trace the forecast to Model row 35.',
  EXPENSE:'Tie signed costs to Model rows 36 and 39–41.',
  TAXEXP:'Trace pretax income on Model row 46 to the charge on row 48.',
  DACHARGE:'Link Model row 42 to the expense on row 152.',
  DAFLOW:'Check that Model row 94 reverses the charge on row 152.',
  CAPEX:'Compare cash purchases on Model row 103 with the cash component of row 151 using opposite signs.',
  PPEND:'Tie Model row 65 to row 153.',
  WORKCASH:'Tie Model rows 96–99 to rows 139–142. The sum must match row 143.',
  WORKEND:'Tie Model rows 61, 62, 70 and 71 to rows 133–136 in order.',
  INT:'Trace Model row 45 to total interest on row 169.',
  PRINCIPAL:'Tie Model row 109 to cash additions and repayments on row 163.',
  LIABILITY:'Tie Model row 74 to row 164.',
  OWNER:'Tie Model row 78 to row 174 and row 79 to row 183.',
  PAYOUT:'Compare Model rows 107 and 108 with cash movements on rows 173 and 182.',
  CHARTIS:'Tie Model rows 192 and 196 to rows 35 and 49.',
  CHARTCF:'Reconcile Model rows 200–203 to rows 100, 104, 110 and 113 in order.'
 },
 retail:{
  PROFIT:'Link Financial Statements row 41 to row 30.',
  CASH:'Tie Financial Statements row 76 to row 65.',
  EARNINGS:'Reconcile the movement on Financial Statements row 100 with net income on row 30 and supported distributions.'
 }
};
function mappedCheck(rule,stages){
 if(!rule.id.startsWith('R.CFI'))return rule;
 const parts=[];
 for(const [pack,links] of Object.entries(modelLinks)){
  const text=links[rule.id.slice(5)];
  if(text&&rule.blocks.every(id=>stages.find(s=>s.id===id)?.tasks.some(t=>t.id===id+'.'+pack)))parts.push(text);
 }
 return parts.length?{...rule,baseDetail:rule.detail,detail:[rule.detail,...parts].join(' ')}:rule;
}
function includeMap(block,pack){
 const detail=modelMaps[pack]?.[block.id];
 if(!detail||block.tasks.some(t=>t.id===block.id+'.'+pack))return;
 block.tasks.push({id:block.id+'.'+pack,title:modelText('Preserve the workbook layout','Preserve o layout da planilha'),kind:'Adapt',detail,note:'',status:' ',essential:false});
}
function exactModel(stages){
 const ids=new Set(stages.map(s=>s.id));
 return modelPacks.find(pack=>pack.keys.length===ids.size&&pack.keys.every(k=>ids.has(k==='dcf'?'Bdcf':k)));
}
// Recognize earlier DCF briefs by their original blocks. Only the full preset
// qualifies for its new purpose and the checkmark in the picker.
const originalDcfStages='MTime MDrivers MInputs MRevenue MCosts MDep MAssets MTax MWC MIs MFcf MDiscount MTerminal Bdcf MValue MSensitivity MDash'.split(' ');
function modelLabel(p){
 if(!p.blank)return modeName(p.wf);
 const ids=new Set(p.stages.map(s=>s.id));
 const exact=exactModel(p.stages);
 if(exact)return exact.title;
 // A partial valuation can contain the entire block set of an older FP&A
 // template by coincidence. Keep the selected approaches in the title.
 if(hasValuationBlocks(p.stages)){
  const choices=modelPacks.filter(pack=>p.owners?.presets.includes(pack.id));
  if(choices.length)return choices.map(pack=>pack.title).join(' + ');
  if(p.wf==='val')return modeName('val');
 }
 const matches=modelPacks.filter(pack=>pack.group!=='examples'&&(pack.id!=='three'||p.owners?.presets.includes('three'))&&
  (pack.id==='dcf'?originalDcfStages:pack.keys).every(id=>ids.has(id)));
 const labels=matches.filter(pack=>!matches.some(other=>other!==pack&&pack.keys.every(key=>other.keys.includes(key)))).map(pack=>pack.title);
 if(labels.length)return labels.join(' + ');
 if(modelPacks[0].keys.every(k=>ids.has(k)))return modelPacks[0].title;
 return !ids.size||p.stages.some(s=>modelIndex.has(s.id))?modelText('Financial model','Modelo financeiro'):modeName(p.wf);
}
function modelReference(){
 return [
 [modelText('What is a building block?','O que é um bloco?'),modelText('A block is a reusable part of a financial model with one purpose. A schedule calculates a result, a statement reports it and a dashboard presents the decision. The three-statement preset selects three separate blocks. The 13 blocks in Figure 06 describe one cash flow and DCF example.','Um bloco é uma parte reutilizável do modelo com uma finalidade definida. Um quadro calcula um resultado, uma demonstração o reporta e o painel apoia a decisão. O modelo de três demonstrações seleciona três blocos independentes. Os 13 blocos da figura 06 descrevem um exemplo de fluxo de caixa e DCF.'),'9–10, 69–71'],
 [modelText('Design from the output','Comece pelo resultado'),modelText('Define the decision and sketch its exhibits. Trace each exhibit back to its numbers, each number to a schedule and each calculation to an input. Add only the modules that matter to the decision.','Defina a decisão e os gráficos necessários. Identifique as saídas, os cálculos e as premissas que explicam cada resultado. Inclua apenas os módulos relevantes.'),'6, 8–11'],
 [modelText('Build each schedule once','Calcule cada quadro uma única vez'),modelText('Organize a schedule from inputs to calculations to totals. Stack related sections vertically and align the period columns. Use one source per assumption. Separate material, uncertain drivers from routine inputs.','Organize cada quadro em entradas, cálculos e totais. Empilhe as seções e alinhe os períodos. Defina uma fonte por premissa. Separe os direcionadores relevantes e incertos das demais entradas.'),'11–15, 31–44'],
 [modelText('Connect the statements','Integre as demonstrações'),modelText('For a new model follow net income into operating cash and closing cash into the balance sheet. Keep complex calculations in schedules. The Intro template prints the balance sheet second. Preserve that order when using it.','Leve o lucro líquido ao fluxo de caixa operacional e o caixa final ao balanço. Mantenha os cálculos nos quadros de apoio. Ao usar o modelo Intro, preserve o balanço na segunda posição.'),'64–74'],
 [modelText('Present the decision first','Apresente a decisão primeiro'),modelText('Print the cover and dashboard first, followed by drivers and inputs, then supporting schedules. Keep consistent labels, units, colors and visible alerts. Review the print preview before delivery.','Apresente capa e painel, direcionadores e entradas, depois os quadros de apoio. Padronize rótulos, unidades, cores e alertas. Confira a visualização de impressão.'),'18–26, 55–63, 75–87']
 ];
}
function catalogBlocks(){
 const out=['## Financial modeling blocks','','Based on CFI, Financial Modeling Guidelines (Full Document). Each reference names the principle first. The page numbers after it are for readers who have that PDF, which is not distributed with Model Studio. The glossary defines the schedule terms. Locators after a workbook name point into that example workbook. The workbooks illustrate particular layouts.','','### Model presets',''];
 const section=(title,packs)=>{
  out.push('','#### '+title,'');
  for(const p of packs)out.push('- **'+p.title+'** — '+p.description,'  - '+p.keys.map(k=>modelIndex.get(k==='dcf'?'Bdcf':k).block.title).join(' · '));
 };
 const selected=ids=>ids.map(id=>modelPacks.find(pack=>pack.id===id));
 section(modelText('FP&A · Core models','FP&A · Modelos principais'),selected(fpaSections.core));
 section(modelText('Common FP&A projects','Projetos comuns de FP&A'),selected(fpaSections.projects));
 section(modelText('Valuation approaches','Abordagens de valuation'),valuationPacks);
 for(const pack of valuationPacks){
  const methods=valuationApproaches[pack.id].map(k=>modelIndex.get(k)?.block.title||selected([k])[0].title);
  out.push('- **'+pack.title+'** · '+modelText('Optional methods','Métodos opcionais')+' — '+methods.join(' · '));
 }
 out.push('',modelText('Add the football field separately to compare supported ranges on a common basis.','Adicione o gráfico de faixas separadamente para comparar valores fundamentados na mesma base.'));
 section(modelText('Standalone valuation models','Modelos individuais de valuation'),modelPacks.filter(pack=>pack.group==='val'&&!valuationApproaches[pack.id]));
 section(modelText('Optional template files','Arquivos de modelo opcionais'),modelPacks.filter(pack=>pack.group==='examples'));
 for(const {block:s,ref} of modelingRows){
  out.push('','### '+s.id+' · '+s.title,'',s.output,'',ref,'');
  for(const t of s.tasks)out.push('- **'+t.id+'** '+t.title+' — '+t.detail);
 }
 out.push('','### Checks triggered by selections','');
 for(const r of modelRules)out.push('- **'+r.blocks.map(k=>modelIndex.get(k).block.title).join(' + ')+'** — '+r.title+'. '+r.detail);
 out.push('','### CFI model references','',...modelGuides.map(g=>'- ['+g.title+']('+g.url+')'));
 return out;
}

// A block defines what is delivered. The calculation scope governs how far to take it.
const modelingInstructions={
 plan:'For each selected block, specify source cells, formula logic and acceptance criteria. Treat Build and Validate items as a plan.',
 verify:'Trace each requested output to its observed input cells. For each selected check, record the source, comparison, residual and first period affected. Keep the original unchanged.',
 targeted:'Follow the output action for the selected modules only. Trace each result to its input cells and document unresolved exceptions by period and owner.',
 build:'Build only the requested modules in a separate copy. Trace the results to input cells and report each unresolved exception, its period and its owner.',
 design:'Define the decision and sketch the requested results first. Work backward from each output through the supporting calculations to the required inputs. Identify missing evidence without adding unselected blocks. CFI Financial Modeling Guidelines, pp. 9–10.',
 schedules:'Keep major calculations in schedules. Group source links at the top, show intermediate calculations in the middle and link totals from the bottom. Use simple formulas with visible precedents.',
 statements:'Link reported lines to their sources. Keep only transparent subtotals and checks on the statements. Align actuals and forecasts across periods and show units and scale.',
 stacked:'For a new workbook, stack related schedules vertically on the same sheet with dates across contiguous columns. Use one period frequency per section. Preserve required template conventions.',
 single:'Use one authoritative source per input. Distinguish missing data from zero. Record the source, period and evidence for each completed check in its Note line.'
};
function selectedInstructions(p){
 const groups=new Set(p.stages.map(s=>modelIndex.get(s.id)?.group).filter(Boolean));
 if(!groups.size)return [];
 const g=modelingInstructions;
 return [p.calculations==='Calculate and build'?(hasAction(p)?g.targeted:g.build):p.calculations==='Verify only'?g.verify:g.plan,g.design,
  groups.has('schedules')&&g.schedules,groups.has('statements')&&g.statements,
  p.stages.length>1&&!isUpdate(p)&&['Undecided','Horizontal'].includes(p.orientation)&&g.stacked,g.single].filter(Boolean);
}
function presetProject(id){
 const pack=modelPacks.find(pack=>pack.id===id);
 if(!pack)throw Error('Unknown model preset');
 return setBlocks(blankProject(pack.wf||(pack.group==='val'?'val':'fpa'),pack.title),pack.keys,[id]);
}
function suggestModel(name,sheets){
 const n=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ');
 const tabs=sheets.map(s=>s.trim().toLowerCase());
 if(/intro to 3 statement modeling/.test(n))return 'intro';
 if(/small retailer financial analysis/.test(n)||['3 step dupont pyramid','5 step dupont pyramid'].every(s=>tabs.includes(s)))return 'retail';
 if(/trend analysis/.test(n)||['profitability','utilization','leverage','growth'].every(s=>tabs.includes(s)))return 'trend';
 const hint=[n,...tabs.map(s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' '))].join(' ');
 const specific=[
  ['zbb',/\b(zbb|zero based budget(?:ing)?|obz|orcamento (?:de )?base zero)\b/],
  ['aop',/\b(aop|annual operating plan|plano operacional anual)\b/],
  ['pricing',/\b(pricing (?:and )?margin|margin optimization|otimizacao de precos)\b/],
  ['capacity',/\b(headcount (?:and )?capacity|capacity planning|planejamento de equipe e capacidade)\b/],
  ['allocation',/\b(capital allocation|alocacao de capital)\b/],
  ['automation',/\b(fp a (?:tool implementation|automation)|automacao de fp a|epm implementation)\b/],
  ['budgetForecast',/\b(budget(?:ing)? (?:and )?forecast(?:ing)?|orcamento e projecoes)\b/],
  ['credit',/\b(credit analysis|credit risk|analise de credito|debt service coverage)\b/],
  ['capital',/\b(capital budgeting|project dcf|orcamento de capital)\b/],
  ['drivers',/\b(driver based|modelo por direcionadores)\b/],
  ['variance',/\b(variance analysis|budget vs actuals?|analise de desvios)\b/],
  ['scenarios',/\b(scenario analysis|scenario sensitivity|cenarios e sensibilidade)\b/],
  ['dcf',/\b(dcf|discounted cash flow|fluxo de caixa descontado)\b/],
  ['liquidity',/\b(cash flow working capital|fluxo de caixa e capital de giro)\b/]
 ];
 const named=specific.find(([,re])=>re.test(n));
 if(named)return named[0];
 const matches=[...specific,
  ['lbo',/\b(lbo|leveraged buyout|aquisicao alavancada|cash sweep)\b/],
  ['merger',/\b(m a|merger model|accretion dilution|fusoes e aquisicoes)\b/],
  ['liquidity',/\b(cash (flow )?forecast|13 week cash|cash budget|previsao de caixa)\b/],
  ['forecast',/\b(rolling forecast|reforecast|forecast|previsao continua)\b/],
  ['budget',/\b(budget|budgeting|orcamento)\b/]
 ].filter(([,re])=>re.test(hint));
 if(matches.length===1||matches[0]?.[0]==='liquidity')return matches[0][0];
 if(matches.length>1)return '';
 if(/(three|3) statement/.test(n)||['income statement','balance sheet','cash flow statement'].every(s=>tabs.includes(s)))return 'three';
 return '';
}
function portableRules(p){
 if(!p.blank)return p.customRules;
 const used=new Set(p.stages.map(s=>s.id));
 const applicable=modelRules.filter(r=>r.blocks.every(k=>used.has(k))&&!p.customRules.some(a=>a.id===r.id));
 return [...p.customRules,...applicable];
}
function userRules(rules){
 return rules.filter(r=>!modelRules.some(m=>m.id===r.id&&JSON.stringify(m)===JSON.stringify(r)));
}
