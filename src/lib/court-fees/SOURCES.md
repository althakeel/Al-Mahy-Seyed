# UAE fee calculator review

Baseline 205c36b on feature/dubai-court-fee-calculator. The [rendered reference](https://claude.ai/artifact/3ZPzV1o3muUZmvYX8YxepV) blocked direct access. The user supplied an observational export dated 2026-12-28. See [coverage](COVERAGE.csv) and [open questions](MISSING-OPTIONS.md).

## What the totals mean

The popup quotes one selected procedure. It assumes eligibility for the chosen forum and procedure. Monetary amounts are entered in the displayed currency without conversion. The curve tracks the current payment and excludes future charges. Unknown security remains null. A quoted judicial fee with unknown security is only a partial estimate. No generic deposit refund rule applies.

The popup withholds unresolved Dubai totals. Article 15 uses a deemed AED 200,001. Article 6 rounds fractional fees upward. Commercial filing and the debtor’s conditional charge on the final award use separate inputs. Appeals based on fees paid and review petitions require the actual prior fee.

## Official source register

Each new schedule uses the court URL unless a request supplies a more specific URL. Item numbers, formulas, amount bases, stages and conditional notes are in `schedules.ts`. Null effective dates mean the exact commencement date was unconfirmed. Service listings provide a fee for the named service only. No historical rate selection or automated legal update check is implemented.

| Coverage | Source and limits |
| --- | --- |
| Dubai onshore | [Law 21/2015](https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Law%20No.%20%2821%29%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.html), including Article 37 on civil security, and [Law 2/2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%282%29%20of%202019%20Amending%20Law%20No.%20%2821%29%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.pdf), Articles 14 and 35. Ordinary non-monetary enforcement uses the actual first-instance fee. Article 37(c–d) addresses cassation. Ordinary appeal release conditions need confirmation. |
| Dubai conciliation | [Law 9/2025](https://dlp.dubai.gov.ae/Legislation%20Reference/2025/Law%20No.%20%289%29%20of%202025%20Regulating%20Conciliation%20in%20Dubai.pdf) amends Article 30 of Law 18/2021. AED 250 registration replaces the legacy half-fee test. Approval with executory formula attracts no further conciliation fee. A failed conciliation followed by referral attracts separate court charges. Commencement is on official publication under Article 2. |
| Dubai rental | [RDC first instance](https://rdc.gov.ae/en/eservices/register-first-instance-lawsuit-rental/). Base judicial fee only. Process service, knowledge, innovation, agency and partner charges excluded. |
| Ajman, Fujairah, Umm Al Quwain | [Resolution 59/2024](https://uaelegislation.gov.ae/ar/constitution/modifications/1737/download) replaces the annex to Law 13/2016 and takes effect the day after publication. Item 4 is a specified-value dispute. Item 27 is the residual valued category. Confirm classification, especially with special legislation. Item 39 states forfeiture on rejection. Item 122 specifies Federal Supreme Court security. Confirm any additional security and release conditions independently. |
| Worker claims | [Decree-Law 33/2021, Article 55](https://uaelegislation.gov.ae/en/legislations/1541/download) and federal item 28. Limited to eligible private-sector workers and heirs. [MOHRE complaint registration](https://www.mohre.gov.ae/en/services/register-labor-complaints-private-sector-employees-2022) is a separate free service. |
| DIFC | [Official guide](https://www.difccourts.ae/services/fees-guide) and its [linked fee schedule](https://www.difccourts.ae/media/vnbpwgf1/schedule_of_fees_2023.pdf), Articles I–IV. The SCT transfer credits the prior fee under I.F. Part 45 opening and later execution applications are separate. Verify SCT admission criteria, discretionary fees, mixed claims and special transfers. |
| ADGM | [Official listings](https://www.adgm.com/adgm-courts/forms-fees-and-guides) and [schedule effective 17 October 2025](https://assets.adgm.com/download/assets/20251017%2BADGM%2BCourts%2BSchedule%2Bof%2BFees%2B%28with%2BReal%2BProperty%29.pdf/d91ab460a98811f0a535fa95e9b5c3f8). Selected single-relief filings, applications, appeals and enforcement. Confirm mixed relief, amended claims, hearing extras and remission separately. |
| Sharjah | Official service listings for [execution](https://sjd.ae/en/services/MTRmNTU5NGEtMDk1OC00Y2MxLWI2MTUtNjQ1YTUxMTRiNDA2X19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfXzI5MWZhODU3LTdjNmUtNDZkYi1iNmUxLTRhYmQxYjM5OGJmOA), [personal status](https://sjd.ae/en/services/NGUzMWJmNzctNjU5NC00ZGQxLWI2NGYtODk0ZWNjOTA5NDNkX19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfXzQ4M2Y4ZmViLWE3M2EtNDJlMy04YTVjLWEzNTk2NjRhMTBlNA), [legal notice](https://sjd.ae/en/services/NmZmN2I0YzktZDY1My00MTk0LWJkYzUtMTE4NDk3ZjA4M2MyX19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfX2M3Y2VmZjBjLWI1OGUtNGU0Yy04YTczLTE1MjMxMDk5Yjg3NA), [bail](https://sjd.ae/en/services/OTRjMGU2MDktN2VmOS00ZDIyLWE4ZDYtM2I4MjRhMTBiNTRiX19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfX2ViOGMzOGFiLTk5ZjktNGIxYi04N2JjLTZkZjc1ZGZkNmQ5MA) and [rehabilitation](https://sjd.ae/en/services/YWE5NTMxNGItOTZiYi00ZjE3LThhNjItNmU2NjlhMzI1YWIwX19lOWE1ZTFiYy1iYTdjLTQyODEtODYzOS0zNGNmYThmODNjYTNfX2EwOTI5MjZmLTE5Y2MtNDdiZS05ODVmLTk5YTY2NzhmYmRmNw). Bail application fee excludes the security itself. |
| Ras Al Khaimah | [Petition service](https://courts.rak.ae/ar/%D8%A7%D9%84%D8%A3%D9%85%D8%B1-%D8%B9%D9%84%D9%89-%D8%B9%D8%B1%D9%8A%D8%B6%D8%A9/) lists distinct family and other travel ban fees. |

## Outstanding legal review

### Local primary sources

- [Abu Dhabi Law 13/2017](https://www.abudhabi.gov.ae/-/media/sites/adgov/gazettes/2017/ar/2017-e7-1-ar.ashx) covers valuation, upward rounding, exemptions, refunds, appeals, execution and requests. Articles 24–27 distinguish exemptions, full and half refunds and the claim period. The calculator does not deduct possible refunds. Article 29 balances require the final award and the initial fee. Confirm commencement under Article 67 and subsequent amendments for the filing date.
- [Sharjah Law 8/2025](https://legaldpt.shj.ae/core/StaticFiles/Resources/Legislation/273d33c4-854a-4e75-8f69-2185f66e9d46.pdf) and [Decision 62/2025](https://legaldpt.shj.ae/core/StaticFiles/Resources/Legislation/e65a237f-6808-4ccd-b637-7410a9a54077.pdf) govern the local schedules. Check January 2026 transition eligibility separately from the decision date. Article 24 and Table 7 give different appeal security figures depending on classification. Confirm ordinary appeal security separately. The criminal appeal rules distinguish the public prosecution and the outcome.
- [RAK Law 16/2023](https://www.rakmediaoffice.ae/wp-content/uploads/2023/11/%D8%A7%D9%84%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%B1%D9%82%D9%85-16-%D9%84%D8%B3%D9%86%D8%A9-2023-%D8%A8%D8%B4%D8%A7%D9%94%D9%86-%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%85-%D8%A7%D9%84%D9%82%D8%B6%D8%A7%D9%8A%D9%94%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%95%D9%85%D8%A7%D8%B1%D8%A9-%D8%B1%D8%A7%D9%94%D8%B3-%D8%A7%D9%84%D8%AE%D9%8A%D9%85%D8%A9-1.pdf) is the basis for civil and family schedules from 16 November 2023. Prefer the statutory table over conflicting service listings. [Law 3/2024](https://www.rak.ae/wps/portal/rak/legislative-committee/legislation-search/%21ut/p/z1/04_Sj9CPykssy0xPLMnMz0vMAfIjo8ziLTzczYzcDYx8_d2MjQ0CDcMsHf3NLN2Dzcz0w8EKTAwNjYwsTQx9LQwsLA0cvYINw8KcnQw9vI31o3BLu7gaE9BvYQLWT9B-AxzA0YCw_ih8TgT7AK8CkBPBCvC5Aa8rPM30gxOL9AtyQ0MjDDI9dR0VFQEv0_SK/p0/IZ7_8HG62G02MOF330Q1V9AO69GSM4%3DCZ6_8HG62G02MOF330Q1V9AO69GS66%3DMElegislationNo%212024-2-3%3Daction%21defaultpage%3D%3D/) replaced the criminal annex. The replacement amounts could not be authenticated. Article 25 governs security and Article 30 addresses refund timing.
- [Ajman February 2026 gazette](https://ajmanlegal.gov.ae/assets/download/460974ef/%D8%A7%D9%84%D8%AC%D8%B1%D9%8A%D8%AF%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B3%D9%85%D9%8A%D8%A9%20%D9%84%D8%B4%D9%87%D8%B1%20%D9%81%D8%A8%D8%B1%D8%A7%D9%8A%D8%B1%20%D9%84%D8%B9%D8%A7%D9%85%202026.pdf.aspx) contains rental Decision 2/2026, applicable from 1 March. Article 5 addresses repeal and transitional controls. Table 1 covers fees. Table 2 fines are outside the estimate. Item 50 has an unclear rate and the verified security alone cannot establish a total.
- [Dubai Law 7/2020](https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20%287%29%20of%202020%20Amending%20Law%20No.%20%2821%29%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.pdf) covers maintenance exemptions and non-refundable criminal appeal deposits under Article 38. Confirm special proceedings, including labour execution, before quoting a total.
- [Federal Law 13/2016 and replacement table](https://uaelegislation.gov.ae/ar/legislations/1188/download) Article 5 requires whole-dirham rounding. Items 24, 28, 69 and 124 cover rent payment, worker claims, auction purchases excluding estate realty and ordinary appeals. At AED 500,000.01 the first-instance federal formula yields AED 20,001. At AED 100,000.01 the worker formula yields AED 2,001.

Source checks apply to the cited provisions. Confirm later amendments, commencement, jurisdiction, exceptions, security and practice with the authority before use. The original 586 selections are included in the expanded schedule regression run.

## Local checks in PowerShell

```powershell
npx.cmd tsc --noEmit
npx.cmd tsc src/lib/court-fees/calculator.test.ts src/lib/court-fees/schedules.test.ts src/lib/court-fees/local-schedules.test.ts src/lib/court-fees/reference.test.ts --outDir "$env:TEMP\almahy-fee-tests" --module commonjs --target es2020 --skipLibCheck
node "$env:TEMP\almahy-fee-tests\calculator.test.js"
node "$env:TEMP\almahy-fee-tests\schedules.test.js"
node "$env:TEMP\almahy-fee-tests\local-schedules.test.js"
node "$env:TEMP\almahy-fee-tests\reference.test.js"
npx.cmd eslint src/lib/court-fees src/components/court-fee-calculator
npm.cmd run lint
npm.cmd run build
npm.cmd run dev
```

Open the calculator on /en and /ar at desktop and mobile widths. Confirm Dubai AED 100,000 civil returns AED 6,000, Ajman item 4 AED 500,000 returns AED 20,000, and DIFC I.F USD 100,000 with USD 500 paid shows USD 4,500 remaining. Changing jurisdictions or procedures should clear results and confirmation. Check a zero family guidance fee, a fixed travel ban and an ADGM employment claim. Close using Escape or the header button.
