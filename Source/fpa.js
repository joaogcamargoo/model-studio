// Each picker entry resolves to one canonical preset, including the shared Valuation DCF.
const fpaSections={
 core:['three','budgetForecast','dcf','scenarios','zbb'],
 projects:['aop','pricing','capacity','allocation','automation','liquidity']
};
function fpaPack(id,en,pt,description,descricao,keys){
 return {id,group:'fpa',title:modelText(en,pt),description:modelText(description,descricao),keys:keys.split(' ')};
}
const fpaPacks=[
 fpaPack('budgetForecast','Budgeting & Forecasting','Orçamento e projeções',
  'Compare monthly and quarterly actuals with the approved budget, explain variances and roll the forecast forward.',
  'Compare o realizado mensal e trimestral com o orçamento aprovado, explique desvios e atualize a previsão contínua.',
  'MTime MData MInputs MDrivers MActuals MStaff MRevenue MCosts MDep MBudget MForecast MVariance MRevision MPlanCycle MDash'),
 fpaPack('scenarios','Scenario & Sensitivity Analysis','Análise de cenários e sensibilidade',
  'Compare base, upside and downside operating results and isolate the effect of individual drivers.',
  'Compare os resultados nos cenários base, otimista e pessimista e isole o efeito de cada variável.',
  'MTime MDrivers MInputs MScenario MOperating MRevenue MCosts MCaseImpact MSensitivity MDash'),
 fpaPack('zbb','Zero-Based Budgeting (ZBB)','Orçamento base zero (OBZ)',
  'Justify each expense from business needs, rank spending requests and phase only approved funding.',
  'Justifique cada despesa pela necessidade do negócio, priorize solicitações e distribua apenas os gastos aprovados.',
  'MTime MData MInputs MDrivers MZeroBase MSpendPlan MDash'),
 fpaPack('aop','Annual Operating Plan (AOP)','Plano operacional anual (AOP)',
  'Roll departmental budgets into a fiscal-year operating plan and reconcile it to company targets.',
  'Consolide orçamentos departamentais no plano do exercício e concilie os resultados com as metas da empresa.',
  'MTime MData MInputs MDrivers MStaff MRevenue MCosts MDep MBudget MAop MDash'),
 fpaPack('pricing','Pricing & Margin Optimization','Otimização de preços e margens',
  'Compare price options using unit economics, cost of goods sold and margin by customer or segment.',
  'Compare preços com base na economia unitária, no custo das vendas e na margem por cliente ou segmento.',
  'MTime MData MInputs MDrivers MOperating MRevenue MCosts MPricing MSensitivity MDash'),
 fpaPack('capacity','Headcount & Capacity Planning','Planejamento de equipe e capacidade',
  'Connect hiring dates, pay and benefits to the productivity ramp, demand and available capacity.',
  'Relacione datas de contratação, salários e benefícios à evolução da produtividade, à demanda e à capacidade disponível.',
  'MTime MData MInputs MDrivers MStaff MWorkforce MDash'),
 fpaPack('allocation','Capital Allocation & ROI Analysis','Alocação de capital e análise de ROI',
  'Compare CapEx, launch or expansion proposals using incremental cash flows, payback, IRR and available capital.',
  'Compare investimentos, lançamentos e expansões por fluxos incrementais, prazo de retorno, TIR e capital disponível.',
  'MTime MData MInputs MDrivers MInvestment MProjectReturn MAllocation MSensitivity MDash'),
 fpaPack('automation','FP&A Tool Implementation & Automation','Implantação de ferramentas e automação de FP&A',
  'Map spreadsheets to EPM or BI, specify refresh controls and reconcile a parallel reporting run before cutover.',
  'Mapeie planilhas para EPM ou BI, defina controles de atualização e concilie relatórios em paralelo antes da transição.',
  'MTime MData MInputs MActuals MMapping MRefresh MParallel MDash')
];

// Direct links are declared with their individual tie-outs. Selection intersects them
// with the chosen stages, so a standalone block never silently expands the scope.
const fpaLinks=[];
function registerFpaBlocks(){
 function add(id,group,icon,en,pt,output,aliases,links,tasks){
  moduleRow(id,group,icon,modelText(en,pt),output,Object.keys(links).join(' '),'FP&A · '+modelText(en,pt),aliases,tasks);
  for(const [input,[title,detail]] of Object.entries(links))fpaLinks.push([input,id,title,detail]);
 }
 add('MPlanCycle','analysis','compare','Budget and forecast comparison','Comparação entre orçamento e previsão',
  'Monthly, quarterly and year-to-date actual versus budget, plus a current fiscal-year outlook and rolling horizon.',
  'budgeting forecasting actuals budget variance rolling forecast orçamento realizado trimestre', {
   MData:['Identify comparable releases','Check the source entity, account, currency, fiscal calendar, version and close flag before joining actuals, budget and outlook. Report unmatched keys.'],
   MActuals:['Respect the close boundary','Use posted actuals only through the approved close. A missing closed result stays flagged. Never fill it from a forecast or treat an open month as zero.'],
   MBudget:['Protect the comparison baseline','Match each month to the approved budget vintage. Reforecasting must leave its values, version and approval date unchanged.'],
   MVariance:['Rebuild the quarterly variance','Sum the signed monthly effects and residual for closed months and tie them to actual less budget for those same months. Recompute percentages from totals.'],
   MForecast:['Keep the fiscal outlook separate','Tie the fiscal-year outlook to closed actuals plus the remaining open months. Keep appended months outside the year in the rolling view only.'],
   MRevision:['Separate variance from revision','Explain changes against the last forecast separately from misses against the approved budget. Never add the two bridges.']
  },[
   ['Ask','Identify the approved versions','Record the fiscal calendar, account and department keys, last close, locked budget, previous forecast and update cadence. Ask which version governs any conflicting period.'],
   ['Build','Show monthly and quarterly performance','Align actual, budget and current forecast by account and period. Calculate actual less budget, percentage variance on a meaningful nonzero base and favorable or adverse impact. Label partial quarters and compare only matching months.'],
   ['Validate','Repeat the close','For one newly closed month, replace its forecast once and add one month at the far end. Repeating the same close must leave history, horizon and year-to-date results unchanged. Sum flows, use ending balances and recompute rates from their components.']
  ]);
 add('MCaseImpact','analysis','fork','Operating impact by scenario','Impacto operacional por cenário',
  'A side-by-side operating comparison and a bridge from the base case to the upside and downside.',
  'scenario sensitivity price churn inflation cenário preço cancelamento inflação',{
   MData:['Check the case evidence','Match each base driver to its dated source and separate supported ranges from management targets and analyst estimates.'],
   MScenario:['Check the case switch','Switch one case at a time under the permitted test scope. Require the complete driver set for that case and restore the exact base results.'],
   MOperating:['Apply each shock once','Trace opening units, additions and churn to billable units where applicable. Check that a driver already net of attrition is not reduced again.'],
   MRevenue:['Rebuild scenario sales','Reconcile realized unit price times sold volume by segment to each case. Check effective dates and discounts in the first changed period.'],
   MCosts:['Rebuild scenario costs','Apply inflation to eligible unit costs from the effective date. Separate fixed and volume effects. Compare the case subtotal to its cost schedule.']
  },[
   ['Ask','Choose the metric and shocks','Confirm the target result, base values, units, timing and supported ranges for relevant drivers such as price, churn and inflation. Record which changes move together.'],
   ['Build','Compare three complete cases','Use one calculation path for base, upside and downside. Show assumptions, volume, net revenue, cost of sales, gross profit and margin for each period and case. Show changes from base in currency and percentage points.'],
   ['Validate','Explain the movement from base','Bridge price, volume, mix and cost effects to the change in profit. Assign interaction effects once. With no shocks all cases must match. Flag negative quantities and rates outside their valid domains.']
  ]);
 add('MZeroBase','schedules','list','Zero-based spending requests','Solicitações de gastos em base zero',
  'A ranked register of decision packages with cost, owner, business need, alternatives and approval status.',
  'ZBB zero based budgeting OBZ justificativa pacotes de decisão',{
   MData:['Verify supporting documents','Trace minimum service requirements, contractual obligations and rate quotes to dated records. Keep unsupported amounts separate from approvals.'],
   MInputs:['Reprice a spending request','Recompute one request from its supported quantity, rate, frequency and effective dates. Reconcile one-time and recurring components.'],
   MDrivers:['Test service levels','Compare the minimum and proposed service levels using the same driver definitions. Avoid charging both a full package and its incremental upgrade.']
  },[
   ['Ask','Start each request at zero','Identify the business need, responsible owner, minimum service, expected benefit, consequences of no funding and alternatives. Document unavoidable commitments. Prior spend is comparison evidence only.'],
   ['Build','Cost decision packages','Give each request a unique ID, department and account. Build cost from required activities, quantities and rates. Separate committed and discretionary amounts, one-time costs and recurring run rate.'],
   ['Validate','Challenge inherited spending','Reject prior budget plus growth as a justification. Identify duplicate benefits, overlapping requests, exclusive options and unsupported quantities. Record priority, approval and the approved amount separately.']
  ]);
 add('MSpendPlan','analysis','target','Approved spending plan','Plano de gastos aprovado',
  'Approved spend by month, account and owner, unfunded needs and remaining spending authority.',
  'ZBB funding envelope spend priority limite orçamento aprovado',{
   MData:['Verify funding authority','Match the spending ceiling and approval status to the dated authorization. Flag changes after sign-off.'],
   MZeroBase:['Trace approved IDs','Match phased amounts to the approved amount of each package. Exclude rejected, pending and superseded requests from funded totals. Flag partial approvals.'],
   MTime:['Check phasing','Reconcile active months and one-time payments to the fiscal calendar. Prorate only where the agreement requires it.']
  },[
   ['Build','Allocate the approved envelope','Rank requests under the approved criteria. Phase funded amounts by service date, account and owner. Show rejected or deferred needs, constraints and unused authority by period.'],
   ['Validate','Reconcile the funding limit','Approved allocations plus remaining authority must equal the approved ceiling. Show any overrun explicitly. Reconcile the owner, account and period totals to one register.']
  ]);
 add('MAop','analysis','layers','Department consolidation','Consolidação departamental',
  'A signed-off fiscal-year operating plan by department with eliminations and a bridge to company targets.',
  'AOP annual operating plan fiscal year rollup planejamento anual departamento',{
   MData:['Check the submission register','Match approved versions to the list of departments. Identify missing submissions, duplicates and late replacements before consolidation.'],
   MBudget:['Consolidate the same fiscal year','Align the departmental monthly budgets to one period calendar, chart of accounts and currency. Reconcile the sum before and after eliminations.'],
   MStaff:['Reconcile resource ownership','Tie hiring and payroll to a single cost center per allocation. Transfers and shared roles must sum to the underlying payroll charge once.']
  },[
   ['Ask','Set fiscal-year targets','Obtain owners, submission versions, approval deadlines, reporting currency, revenue and profit targets, expense ceilings and allocation bases. Keep draft departments visible.'],
   ['Build','Roll up departmental plans','Map submissions to common lines. Aggregate sales, direct costs, payroll, overhead and depreciation. Eliminate interdepartmental charges in pairs and show corporate adjustments separately.'],
   ['Validate','Explain the gap to target','Tie monthly and quarterly flows to the fiscal-year plan. Reconcile department totals plus adjustments less eliminations to the company. Show target gaps with actions and owners. Do not plug the difference.']
  ]);
 add('MPricing','analysis','percent','Unit economics and segment margin','Economia unitária e margem por segmento',
  'A price waterfall and customer or segment profitability table with price alternatives and required volumes.',
  'pricing price waterfall unit margin optimization contribution COGS cliente preço margem descontos',{
   MData:['Match transactions to customers','Tie invoice lines, returns and rebates to product and customer keys in the same period. Flag unassigned sales and duplicate credits.'],
   MRevenue:['Reconcile realized prices','Rebuild net sales by segment from list value less discounts, returns and rebates. Compare the total with the revenue schedule.'],
   MCosts:['Separate COGS from cost to serve','Reconcile product costs to COGS and trace incremental service costs separately. Prevent an expense included in unit cost from appearing again.'],
   MOperating:['Test the volume response','Compare unchanged-volume and supported volume-response cases under the same mix and capacity. Flag an unsupported elasticity instead of assuming one.']
  },[
   ['Ask','Define comparable sales units','Choose product, customer or segment grain, net price basis, volume, variable unit cost, directly attributable service costs and any agreed allocation basis. Identify price or capacity constraints.'],
   ['Build','Calculate unit and segment margins','Compute realized price as net sales divided by units sold. Show gross profit as net sales less COGS, and contribution as net sales less variable costs including variable cost to serve. Show allocated fixed costs separately.'],
   ['Build','Compare pricing alternatives','For each supported price option show expected volume, contribution per unit and total contribution. Divide baseline contribution by positive proposed unit contribution to find volume needed to preserve profit with fixed costs unchanged.'],
   ['Validate','Reconcile the mix','Recompute overall margin from total profit divided by total net sales. Flag zero denominators, loss-making segments and infeasible volumes. Tie customer and segment totals back to the same population.']
  ]);
 add('MWorkforce','schedules','layers','Productivity ramp and capacity','Produtividade e capacidade',
  'Paid and productive FTEs, fully loaded payroll, available output and unmet demand by team and period.',
  'headcount capacity planning ramp hiring equipe produtividade vagas benefícios',{
   MData:['Check the roster source','Match active positions, start and exit dates, pay bands and workload fractions to the authorized plan. Separate approved hires from open requisitions.'],
   MStaff:['Reconcile pay and productive time','Tie paid FTE and salary, benefits and employer costs to payroll by team. Keep onboarding time paid even when productive output is lower.'],
   MDrivers:['Test the ramp curve','Use the approved productivity profile by tenure. A later start must shift the ramp as well as payroll. Challenge utilization above its documented limit.'],
   MTime:['Check effective dates','Test a mid-period hire, first full period and departure. Exclude pre-start and post-exit hours and apply the agreed working calendar.']
  },[
   ['Ask','Define demand and staffing units','Obtain role, location, hiring and exit dates, compensation, benefits, work calendar, expected demand and output per productive hour. Clarify vacancies, leave and ramp assumptions.'],
   ['Build','Convert paid time to capacity','Calculate paid hours by cohort. Deduct unavailable hours once and apply tenure-based productivity and utilization to the remaining hours. Multiply productive hours by output per hour.'],
   ['Validate','Size the capacity gap','Show capacity less demand, unused capacity, unmet units and incremental hires needed at the stated ramp. Check that fulfilled units cannot exceed demand or capacity. Flag zero productive hours before dividing.']
  ]);
 add('MAllocation','analysis','balance','Capital allocation decisions','Decisões de alocação de capital',
  'A comparison of projects, selected portfolio, capital committed by period and remaining funding capacity.',
  'ROI capital allocation CapEx launch expansion expansão lançamento investimento',{
   MData:['Verify investment proposals','Trace the cost, timing, funding limits and approval status of each project to its proposal and owner. Flag conflicting versions.'],
   MInvestment:['Remove shared costs once','Reconcile standalone incremental flows to the portfolio, separating shared capital, cannibalization and dependencies. Include each shared item once.'],
   MProjectReturn:['Compare returns consistently','Match decision dates, currency and rate conventions. Recompute portfolio NPV from the supported cash flows. Do not average IRRs or add payback periods.']
  },[
   ['Ask','Define the decision set','Identify each CapEx, launch or expansion proposal, the no-investment alternative, time horizon, hurdle rate, capital limits by period and mutually exclusive choices.'],
   ['Build','Compare investment options','Show initial and follow-on outlays, incremental cash flows, NPV, IRR, payback and ROI with the denominator and horizon stated. Display blocked, deferred and selected projects separately.'],
   ['Validate','Test the funded set','Reconcile selected commitments and available capital by period. Exclude incompatible choices and flag dependencies or funding gaps. Compare alternatives on incremental value and risk under the stated constraints.']
  ]);
 add('MMapping','setup','data','Spreadsheet to EPM or BI mapping','Mapeamento de planilhas para EPM ou BI',
  'A versioned source-to-target dictionary covering dimensions, measures, transformations and exceptions.',
  'mapping implementation EPM BI spreadsheet migration integração mapeamento dimensões',{
   MData:['Prove source coverage','Reconcile source row counts and signed amounts to mapped records plus exceptions. Detect duplicate business keys, invalid joins and dropped rows.'],
   MInputs:['Separate configuration from balances','Trace reporting parameters, units and sign conventions to the source definitions. Keep editable assumptions distinct from imported facts.'],
   MTime:['Map fiscal boundaries','Match source dates and time zones to destination fiscal periods. Test an item on each side of a close and a year boundary.']
  },[
   ['Ask','Define the migration boundary','Inventory authorized spreadsheets, owners, reports, source versions and the intended EPM or BI destination. Confirm business keys, record grain, calendar, access boundaries and acceptance criteria.'],
   ['Build','Map fields and business logic','Map sheet, range, column and formula to target dimensions, accounts, measures and transformations. Specify currency, signs, aggregation rules, hierarchy rollups, allocation weights and treatment of missing values.'],
   ['Validate','Prove mapping completeness','Trace one record in both directions. Flag unmapped or multiply mapped accounts and allocations that do not sum to 100%. Document only the implementation plan and offline evidence. Do not connect to or change live systems.']
  ]);
 add('MRefresh','schedules','clock','Data refresh controls','Controles de atualização de dados',
  'A refresh plan with source versions, control totals, freshness checks, exception handling and recovery steps.',
  'data refresh automation stale replay duplicate atualização carga automação',{
   MData:['Reproduce the input batch','Identify the approved snapshot, filters, row count, control totals and cutoff. Trace late records separately from the original batch.'],
   MMapping:['Validate the transformation version','Record which mapping was used for each batch. Reject an unknown schema or changed dimension key before downstream reporting.'],
   MActuals:['Protect closed periods','Reconcile the latest approved close before refreshing open periods. Route corrections to locked periods for explicit approval.']
  },[
   ['Ask','Set the refresh contract','Document frequency, timezone, data owners, cutoff, expected latency, dependencies, failure notification and the last known good version. Specify required read permissions without collecting credentials.'],
   ['Build','Define reproducible refresh steps','Specify extraction, staging, validation and publication order. Record batch ID, watermark, inserts, updates, rejects and amounts before and after each step. Keep prior approved results available.'],
   ['Validate','Test a replay and an interruption','Specify or test on authorized offline copies a duplicate batch, late correction, partial failure and retry. A repeated load must not duplicate records. Mark stale results and withhold incomplete reports.']
  ]);
 add('MParallel','analysis','compare','Parallel run and reporting automation','Execução paralela e automação de relatórios',
  'A legacy versus target report reconciliation, exception log and reporting handoff with approval and rollback criteria.',
  'reporting automation parallel run cutover reconciliation EPM BI comparação conciliação relatórios',{
   MData:['Identify independent comparison evidence','Use separately identifiable legacy and target reports for the same frozen input, version and cutoff. Mark the parallel run untested if either side is unavailable.'],
   MMapping:['Trace a report difference','Drill a mismatched measure from totals through account, entity and transformation to the original range. Record the first point of divergence.'],
   MRefresh:['Block stale publication','Require comparison results to identify the successful refresh batch. A failed or stale run must suppress distribution and retain the last approved report.']
  },[
   ['Ask','Agree the parallel run','Confirm reports, measures, test periods, owners, recipients, approved absolute and relative tolerances and sign-off criteria before comparing versions.'],
   ['Build','Reconcile outputs in parallel','Line up the spreadsheet and target outputs on the same inputs. Show expected, observed, signed difference and relative difference by entity, account, period and KPI. Recompute ratios and isolate missing or zero bases.'],
   ['Validate','Gate the reporting handoff','Investigate offsetting differences even when totals agree. Log exceptions, owners, corrections and retests. Specify a reporting schedule, approval, distribution controls and rollback. Never publish reports or perform a live cutover from this brief.']
  ]);
 const connect=(from,to,title,detail)=>{
  modelingRows.find(r=>r.block.id===to).block.inputs.push(from);
  fpaLinks.push([from,to,title,detail]);
 };
 connect('MCaseImpact','MSensitivity','Reproduce the base point','A one-driver grid at the selected base value must equal the corresponding case output. Keep all other drivers fixed and label the case used.');
 connect('MPricing','MSensitivity','Check price and volume thresholds','Recompute the break-even point independently from unit contribution. Compare a supported volume on each side and flag unattainable demand.');
 connect('MZeroBase','MBudget','Prevent spending duplication','When funding an approved package, replace its corresponding budget line or identify the incremental amount. Reconcile the package ID once across cost centers.');
 connect('MWorkforce','MOperating','Limit activity to staffed capacity','Reconcile constrained volume to productive hours and output per hour. Keep lost demand separate from actual sales.');
 for(const [id,title,detail] of [
  ['MPlanCycle','Label the comparison period','Display the last closed month, fiscal year, locked budget and dated outlook. Reproduce a quarterly variance from the underlying months.'],
  ['MCaseImpact','Verify scenario comparisons','Trace each result and delta to its own named case. The displayed base must match after restoring the selector.'],
  ['MSpendPlan','Match the approved spending total','Tie funded, deferred and unallocated amounts to the decision register. Display approval status beside the requested amounts.'],
  ['MAop','Verify fiscal-year targets','Tie the company, department and target-gap views to the same approved year and elimination basis.'],
  ['MPricing','Check margin rankings','Tie the displayed customer ranking to the selected margin definition, volume, period and cost allocation basis.'],
  ['MWorkforce','Check the staffing decision','Show paid and productive FTE separately. Tie the date and size of the first shortfall to the capacity schedule.'],
  ['MAllocation','Expose the capital constraint','Match proposed and committed capital, unfunded proposals and remaining limits to the same selection and dates.'],
  ['MParallel','Verify the report status','Match the batch identifier, data timestamp, unresolved differences and approval state to the evidence. Never show an untested comparison as passed.']
 ])connect(id,'MDash',title,detail);
}
function registerFpaChecks(){
 for(const [from,to,title,detail] of fpaLinks){
  const source=from==='MData';
  const key=(source?'DATAFP'+to.slice(1):'FP'+from.slice(1)+'TO'+to.slice(1)).toUpperCase();
  const id=whenTogether(key,from+' '+to,title,detail);
  if(source)checkIntroduced.set(id,4);
 }
 for(const row of [
  ['FPACTUALIS','MActuals MIs','Tie the income statement to the approved close','Map each closed account to one signed P&L line per entity, period, currency and scale. Reconcile revenue, expenses and net income to approved actuals. Ask for missing mappings and keep unresolved differences open.'],
  ['FPVERSIONS','MActuals MBudget MForecast MIs','Map the three versions to one income statement','Record the source range, account, target row, close date, version ID, fiscal period, currency, units and FX conversion. Use closed actuals through cutoff and the latest approved forecast only for open periods. Keep the approved budget and previous forecast as separate, immutable comparisons. Link the same operating drivers once. No overlapping months, missing keys or duplicated schedules.'],
  ['FPSTATEMENTS','MActuals MBudget MForecast MIs MCf MBs','Reconcile the outlook across all three statements','For the same fiscal horizon, actuals less budget through close plus forecast less budget for open months must equal outlook less budget. Tie net income to indirect cash flow and retained earnings after dividends and adjustments. Tie closing cash to the balance sheet and next opening. Assets less liabilities and equity must be zero each period. Trace the first break without plugs.'],
  ['FPFOREFCF','MForecast MFcf','Bridge the dated forecast to free cash flow','Map the approved forecast version, operating profit, operating cash taxes, noncash charges, cash CapEx and changes in operating working capital to the same periods, currency and units. Use the linked schedules once. Never use raw operating cash flow as free cash flow. Ask for unresolved inputs or mappings and leave the affected work open.'],
  ['FPFOREDCF','MForecast MFcf MDiscount Bdcf','Discount the approved forecast on a consistent basis','For enterprise value use FCFF/WACC. Start with EBIT less operating cash taxes, add back D&A deducted in EBIT, then deduct cash CapEx and the increase in operating working capital. Reconcile other noncash items once. Exclude interest, debt flows and cash already realized at the valuation date. Align the first discount fraction, currency, inflation basis and last explicit period. Discount terminal value once. If an equity basis is explicitly required, reconcile FCFE separately and use cost of equity. Never mix the bases.'],
  ['FPCLOSE','MActuals MBudget MForecast MPlanCycle','Rebuild a mixed quarter','Join closed actuals and only the open forecast months. Tie the total to the quarterly outlook, then compare with the full locked quarter. Keep actual-to-date variance separate.'],
  ['FPCASES','MCaseImpact MScenario MSensitivity','Separate joint and isolated shocks','Compare a multi-driver case with each shock applied alone from the same base. Explain the interaction residual and restore all drivers.'],
  ['FPZBB','MZeroBase MSpendPlan MBudget','Tie the approved package rollup','Reconcile the funded subset to the operating budget by ID, owner and month. Unfunded requests must never inflate operating expenses.'],
  ['FPAOP','MSpendPlan MBudget MAop','Carry approvals into the group plan','Match each funded request to one department submission and verify eliminations before comparing to the company ceiling.'],
  ['FPPRICE','MPricing MRevenue MCosts','Reconcile the price decision','At a common volume, tie the change in net sales less the change in variable costs to incremental contribution. Explain fixed-cost differences separately.'],
  ['FPSTAFF','MStaff MWorkforce MCosts','Reconcile the cost of hiring','Test a delayed start. Trace paid cost to the correct expense line and productive capacity to the revised cohort. Do not expense the same role twice.'],
  ['FPCAPITAL','MAllocation MInvestment MProjectReturn MSensitivity','Stress a constrained portfolio','Reprice the chosen projects at the supported downside assumptions. Flag a changed ranking or funding breach without silently changing the approved selection.'],
  ['FPAUTO','MMapping MRefresh MParallel','Verify a report end to end','On a frozen offline batch trace a changed mapping through a repeated refresh and reconciliation. Require one corrected record, unchanged unaffected balances and approval before release.']
 ])whenTogether(...row);
}
