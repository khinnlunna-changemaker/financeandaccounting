/* ALL SITE CONTENT IS IN THIS FILE. Edit, save, commit.
   status: s = checked against a secondary (professional firm) source; g = general explanation; p = placeholder
   date: when you last checked it. src: keys from SOURCES. */
const CHECKED="21 Dec 2026";
const SOURCES={
 gdt:["General Department of Taxation","https://www.tax.gov.kh/en"],
 mlvt:["Ministry of Labour and Vocational Training","https://www.mlvt.gov.kh"],
 nssf:["National Social Security Fund","https://www.nssf.gov.kh"],
 ifrs:["IFRS Foundation: standards","https://www.ifrs.org/issued-standards/"],
 fasb:["FASB (US GAAP)","https://www.fasb.org"],
 kwage:["KPMG: 2027 minimum wage","https://kpmg.com/kh/en/insights/2026/11/New-Minimum-Wage-for-2027.html"],
 knssf:["KPMG: NSSF wage thresholds","https://kpmg.com/kh/en/insights/2026/11/new-minimum-and-ceiling-contributory-wages-under-social-security.html"],
 ktax:["KPMG: 2026 compliance reminders","https://kpmg.com/kh/en/insights/2025/12/technical-update-2026.html"],
 tos:["Acclime: Cambodia payroll guide","https://cambodia.acclime.com/guides/payroll-hr-requirements/"],
 cal:["DFDL: Cambodia tax calendar","https://www.dfdl.com/locations/cambodia/tax-calendar/"]};
const P=(t,note)=>({t,status:"p",body:`<p>${note||"Add your notes, examples and references here."}</p>`});
const I=(t,status,body,src,extra)=>({t,status,body,src,...extra});
const table=r=>`<div class="scroll"><table>${r.map((x,i)=>`<tr>${x.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join("")}</tr>`).join("")}</table></div>`;
const PAGES={
finance:{title:"Finance Modules",desc:"Practical finance topics for daily work.",items:[
 I("Financial Management","g","<p>Planning and controlling funds: investment, financing and working capital decisions.</p>"),
 I("Budgeting and Forecasting","g","<p>A budget sets targets; a forecast updates the expected result. Variance = actual − budget.</p>"),
 I("Financial Reporting","g","<p>Month-end close: reconcile, post accruals, review, then issue statements.</p>"),
 I("Financial Analysis","g",table([["Ratio","Formula"],["Current ratio","Current assets ÷ current liabilities"],["Gross margin","Gross profit ÷ revenue"],["Debt to equity","Total debt ÷ equity"]])),
 I("Cash Flow Management","g","<p>Cash conversion cycle = inventory days + receivable days − payable days.</p>"),
 I("Financial Planning","g","<p>Link strategy to a multi-year plan and test more than one scenario.</p>"),
 I("Internal Controls","g","<p>Separate authorising, recording and custody of assets. Reconcile and review regularly.</p>"),
 I("Audit and Internal Control","g","<p>Keep an audit file: ledgers, reconciliations, contracts, approvals and tax returns.</p>")]},
standards:{title:"Accounting Standards",desc:"Full IFRS, IFRS for SMEs and US GAAP.",items:[
 I("Comparison at a glance","g",table([["Area","Full IFRS","IFRS for SMEs","US GAAP"],["Inventory LIFO","Not allowed","Not allowed","Allowed"],["Goodwill","Impairment tested","Amortised","Impairment tested (private companies may elect to amortise)"],["Development costs","Capitalise if criteria met","Check the edition you apply","Generally expensed, with exceptions"]]),["ifrs","fasb"]),
 P("Cambodian standards (CIFRS)","Add which framework your entity must apply and the regulator's reference.")]},
ifrs:{title:"Full IFRS",parent:"standards",desc:"For publicly accountable entities.",items:[
 I("Overview and key standards","g","<p>IAS 1 presentation, IAS 2 inventories, IAS 16 PPE, IFRS 9 financial instruments, IFRS 15 revenue, IFRS 16 leases.</p>",["ifrs"]),
 I("IFRS 18 replaces IAS 1","g","<p>Effective for annual periods beginning on or after 1 January 2027, with early application permitted. It restructures the statement of profit or loss.</p>",["ifrs"]),
 I("Example: credit sale (IFRS 15)","g","<p>When control of goods passes (tax ignored):</p>"+table([["Account","Debit","Credit"],["Trade receivable","1,000",""],["Revenue","","1,000"]]),["ifrs"]),
 P("Key requirements and practical explanations")]},
sme:{title:"IFRS for SMEs",parent:"standards",desc:"A single simplified standard for entities without public accountability.",items:[
 I("Third edition","g","<p>Issued February 2025; effective for periods beginning on or after 1 January 2027, with early application permitted. Check local adoption.</p>",["ifrs"]),
 I("Example: accrued expense","g",table([["Account","Debit","Credit"],["Utilities expense","200",""],["Accrued liabilities","","200"]]),["ifrs"]),
 P("Key requirements and practical explanations")]},
gaap:{title:"GAAP (US)",parent:"standards",desc:"US GAAP, organised in the FASB Accounting Standards Codification.",items:[
 I("Overview","g","<p>Key topics include ASC 606 revenue and ASC 842 leases. If you mean another country's GAAP, rename this page.</p>",["fasb"]),
 P("Examples and journal entries")]},
cambodia:{title:"Cambodia Regulations",desc:"Tax filing, calculations, Tax on Salary and Prakas.",items:[]},
monthly:{title:"Monthly Tax",parent:"cambodia",desc:"Declarations, deadlines and documents.",items:[
 I("Filing deadlines","s","<p>E-filing and payment: by the 25th of the following month. Manual filing: generally the 20th. Confirm on the GDT calendar, especially around holidays.</p>",["ktax","gdt"]),
 I("Common monthly taxes","g","<p>Tax on salary, fringe benefit tax, withholding tax, VAT and prepayment of tax on income. Which apply depends on your registration.</p>",["gdt"]),
 I("Supporting documents checklist","g","<ul><li>Sales and purchase invoices</li><li>Payroll register</li><li>Contracts subject to withholding</li><li>Bank statements and payment receipts</li></ul>")]},
calc:{title:"Tax Calculation",parent:"cambodia",desc:"Formulas and worked examples.",items:[
 I("Progressive salary tax formula","s","<p>Tax = taxable salary × band rate − quick deduction. See the bands under Tax on Salary.</p><p>Example: 3,700,000 × 10% − 175,000 = KHR 195,000.</p>",["tos"]),
 P("VAT, withholding tax and tax on income examples","Add each rate only after checking the official text.")]},
salary:{title:"Tax on Salary",parent:"cambodia",desc:"Rates, calculator, benefits and employer duties.",items:[
 I("Resident monthly rates","s",table([["Taxable salary (KHR)","Rate","Quick deduction"],["0 – 1,500,000","0%","0"],["1,500,001 – 2,000,000","5%","75,000"],["2,000,001 – 8,500,000","10%","175,000"],["8,500,001 – 12,500,000","15%","600,000"],["Over 12,500,000","20%","1,225,000"]])+"<p>Non-residents: flat 20%. Residents deduct KHR 150,000 each for a non-working spouse and each qualifying child.</p>",["tos","gdt"]),
 I("Salary tax calculator (resident)","s",`<div class="calc"><label>Monthly taxable salary (KHR)<input id="sal" type="number" min="0" value="4000000"></label><label>Qualifying dependants<input id="dep" type="number" min="0" value="2"></label>Estimated tax: <output id="out"></output></div><p>Estimate only. It does not work out which pay items or contributions are taxable.</p>`,["tos"]),
 I("Taxable benefits","s","<p>Fringe benefit tax is 20% of the value of taxable benefits, such as private housing, private vehicle use or school fees. It is separate from salary tax and borne by the employer.</p>",["tos"]),
 I("Employer responsibilities","g","<p>Calculate, withhold, declare and pay monthly; keep the payroll records.</p>",["gdt"])]},
prakas:{title:"Prakas",parent:"cambodia",desc:"Search by topic or reference number.",items:[
 I("Prakas 234: NSSF contributory wage","s","<p>Topic: Social security. Effective 19 October 2026; applied from the November 2026 contribution period. Floor KHR 600,000, ceiling KHR 1,500,000.</p>",["knssf"]),
 I("Prakas 226/26: minimum wage 2027","s","<p>Topic: Wages. Dated 30 September 2026, effective 1 January 2027. Garment, textile, footwear, travel goods and bags: USD 212 (probation USD 210).</p>",["kwage"]),
 I("Prakas 214/25: minimum wage 2026","s","<p>Topic: Wages. Dated 17 September 2025, effective 1 January 2026. Same sectors: USD 210 (probation USD 208).</p>",["mlvt"])]},
hr:{title:"HR Compliance",desc:"Employment and payroll duties in Cambodia.",items:[
 I("NSSF compliance","s",table([["Scheme","Employer","Employee"],["Occupational risk","0.8%","—"],["Health care","2.6%","—"],["Pension","2%","2%"]])+"<p>Contributory wage: KHR 600,000 to 1,500,000 from November 2026. NSSF uses wage bands, so check its table for exact amounts.</p>",["knssf","nssf"]),
 I("Working hours and overtime","g","<p>Labour Law baseline: 8 hours a day, 48 a week. Overtime is generally paid at 150%, and 200% at night or on the weekly day off. Verify conditions and sector rules.</p>",["mlvt"]),
 I("Leave entitlements","g","<p>Annual leave accrues at 1.5 working days per month of service, rising with seniority. Maternity leave is 90 days; pay conditions apply.</p>",["mlvt"]),
 I("Payroll and salary administration","g","<p>Keep a payroll ledger and payslips, and check the minimum wage for your sector.</p>",["mlvt"]),
 P("Employment contracts","Add fixed and undetermined duration contract rules and templates."),
 P("Employee benefits","Add seniority payment, allowances and company benefits."),
 P("Labour law requirements","Add registration, inspection and foreign worker quota duties."),
 P("HR policies and procedures","Add internal regulations and HR procedures.")]}
};
/* Menu and homepage */
const MENU=[["finance"],["standards",["ifrs","sme","gaap"]],["cambodia",["monthly","calc","salary","prakas"]],["hr"]];
const POPULAR=[["Salary tax calculator","salary"],["Monthly deadlines","monthly"],["NSSF rates","hr"],["Prakas","prakas"],["IFRS for SMEs","sme"]];
