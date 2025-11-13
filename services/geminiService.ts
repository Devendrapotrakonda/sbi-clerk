
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const DOCUMENT_TEXT = `
BANKING & FINANCIAL AWARENESS
CURRENT RATES
Policy rates 5th Bi monthly Monetary Policy 2024-2025 (FY25) 6th Bi monthly Monetary Policy 2024-2025 (FY25) 1st Bi monthly Monetary Policy of FY 2025-26 (FY26) 2nd Bi monthly Monetary Policy of FY 2025-26 (FY26) 3rd Bi monthly Monetary Policy of FY 2025-26 (FY26) 4th Bi monthly Monetary Policy of FY 2025-26 (FY26)
Repo Rate 6.50% 6.25% 6.00% 5.50% 5.50% 5.50%
Reverse Repo Rate 3.35% 3.35% 3.35% 3.35% 3.35% 3.35%
Marginal Standing Facility (MSF) 6.75% 6.50% 6.25% 5.75% 5.75% 5.75%
Standing Deposit Facility (SDF) Rate 6.25% 6.00% 5.75% 5.25% 5.25% 5.25%
Bank Rate 6.75% 6.50% 6.25% 5.75% 5.75% 5.75%
Cash Reserve Ratio (CRR) 4.00% 4.00% 4.00% 4.00% 4.00% 3.5%
Statutory Liquidity Ratio (SLR) 18% 18.00% 18.00% 18.00% 18.00% 18.00%
Monetary Policy Committee (MPC) will be held 6 times for a financial year as per RBI rules.

SMALL SAVING SCHEMES INTEREST RATE
The Minister of Finance under GOI revised the interest rate for the Four quarters on small saving schemes. It will be revised three months once.
Instruments Rate of interest (from July 2025 to September 2025) Compounding Frequency*
Post Office Savings Account 4.0% Annually
1 Year Time Deposit 6.9% Quarterly
2 Year Time Deposit 7.0% Quarterly
3 Year Time Deposit 7.1% Quarterly
5 Year Time Deposit 7.5% Quarterly
5 Year Recurring Deposit Scheme 6.7% Quarterly
Senior Citizen Savings Scheme 8.2% Quarterly and paid
Monthly Income Account 7.4% Monthly and paid
National Savings Certificate (VIII Issue) 7.7% Annually
Public Provident Fund Scheme 7.1% Annually
Kisan Vikas Patra 7.5% (will mature in 115 months) Annually
Sukanya Samriddhi Account Scheme 8.2% Annually

INDIA’S GROWTH PREDICTION
Organization Year Predictions & Points to be Noted
OCTOBER 2025
Asian Development Bank Financial Year FY26 and FY27 6.5%
In September 2025, the Manila, Philippines based Asian Development Bank (ADB) released its report – “Asian Development Outlook (ADO) Growth Slows As A New Global Trade Environment Takes Shape September 2025”. The report has forecast India’s gross domestic product (GDP) to grow by 6.5% in both Financial Year 2025-26 (FY26) and FY27.

World Bank FY26 and FY27 6.5%
In October 2025, the World Bank (WB) has released its latest bi-annual report ‘South Asia Update October 2025: Jobs, AI, and Trade’. The report has raised India’s Gross Domestic Product (GDP) forecast to 6.5% for Financial Year 2025-26 (FY26) which is 20 basis points (bps) higher compared to its previous estimate of 6.3%. The report highlighted that India is expected to remain the world’s fastest-growing major economy driven by robust consumption, enhanced farm output, and rising rural wages. The report further projected that India would surpass China to become the single largest source of energy demand by 2050.

SEPTEMBER 2025
OECD FY26 6.7%
In September 2025, the Organisation for Economic Cooperation and Development (OECD) has released its latest Economic Outlook, Interim Report titled ‘Finding the Right Balance in Uncertain Times: September 2025’. The report has raised India’s Gross Domestic Product (GDP) growth forecast by 40 basis points (bps) to 6.7% for Financial Year 2025-26 (FY26), from its previous estimate of 6.3%. This upward projection is based on the monetary and fiscal policy easing and robust Goods and Services Tax (GST) reforms.

AUGUST 2025
ICRA Limited FY26 6.7%
In August 2025, India’s Credit Rating Agency ICRA Limited, has projected that India’s Gross Domestic Product (GDP) at 6.7% for 1st Quarter (Q1: April-June) of Financial Year 2025-26(FY26), supported by the higher government spending and robust export performance. This growth projection is higher than Reserve Bank of India (RBI)’s forecast of 6.5%, though lower than 7.4% recorded in Q4FY25.

JULY 2025
ADB FY25 6.5%
In July 2025, the Asian Development Bank (ADB) released its report- “Asian Development Outlook (ADO) July 2025: Slower growth amid tariffs and uncertainty”. The report has lowered India’s Gross Domestic Product (GDP) growth forecast for Financial Year 2025 to 6.5%, from its previous estimate of 6.7%. India’s GDP growth is expected to improve to 6.7% in 2026 lower then previous estimation of 6.8%.

IMF FY26 6.4%
In July 2025, The International Monetary Fund (IMF) released its latest World Economic Outlook (WEO) Update titled ‘Global Economy: Tenuous Resilience amid Persistent Uncertainty, July 2025’. The report has raised India’s Gross Domestic Product (GDP) projection to 6.4% for both Financial Year 2025-26 (FY26) and FY27, up from 6.2% and 6.3%, respectively.

JUNE 2025
NSO FY25 6.5%
In May 2025, the National Statistics Office (NSO) released the Provisional Estimates (PE) of India’s Gross Domestic Product for Financial Year 2024-25 (FY25) and Quarterly Estimates of GDP for 4th Quarter (Q4: January-March) of FY25. As per the NSO latest data, India’s Real GDP is estimated to have slowed to a 4-year low i.e. at 6.5% for full FY25. In contrast, India’s Real GDP grew at 7.4% in Q4FY25, the fastest quarterly growth in the year.

OECD FY26 6.3%
In June 2025, Organisation for Economic Co-operation and Development (OECD) released its Economic Outlook 2025 Issue 1 titled “Tackling Uncertainty, Reviving Growth”. The report projects India’s GDP growth forFinancial Year 2025–26 (FY26), at 6.3%. For FY27, the OECD has revised India’s GDP growth forecast downward by 0.6% points, projecting a growth rate of 6.4%.

RBI IN NEWS
In September 2025, the Reserve Bank of India (RBI) released ‘RBI (Basel III Capital Regulations-PDI in AT 1 Capital) Directions,2025’, raising the limit for perpetual debt that banks can raise overseas.
In September 2025, the RBI announced a new scheme for facilitating accelerated payout to ensure faster settlement of inoperative accounts and unclaimed deposits lying with banks. As of June 2025, the unclaimed deposits stood at over Rs. 67,000 crores.
In September 2025, the RBI has imposed a penalty of Rs 31.8 lakh on Indian Overseas Bank (IoB), for its non-compliance with directions on ‘Priority Sector Lending (PSL)-Targets and classification’.
In October 2025, the RBI granted Self-Regulatory Organisation (SRO) status to the Finance Industry Development Council (FIDC), the representative body for asset and loan financing Non-Banking Financial Companies (NBFCs).
In October 2025, RBI Deputy Governor (DG) T. Rabi Sankar, launched a pilot on the linkage of FX (Forex)-Retail platform of the Clearcorp Dealing Systems (India) Ltd. (Clearcorp) with the Bharat Bill Payment System (Bharat Connect).
In October 2025, the RBI launched the 4th edition of its global hackathon ‘HaRBInger 2025: Innovation for Transformation’. The theme is ‘Secure Banking: Powered by Identity, Integrity, and Inclusivity’.
In October 2025, the RBI published the second edition of the half-yearly Payment Systems Report for June 2025.
In October 2025, the RBI released the provisional result of the 2024-25 round of the annual census on foreign liabilities and Assets (FLA). The USA and Singapore accounted for over one-third of the FDI in India during 2024-25.
The RBI has imposed a monetary penalty of Rs.44.70 lakh on Bandhan Bank Limited in August 2025.
In September 2025, the RBI has imposed monetary fine of Rs 21 lakh on PhonePe Limited for non-compliance with norms related to Prepaid Payment Instruments (PPIs).
In September 2025, the RBI had issued ‘Reserve Bank of India (Regulation of Payment Aggregators) Directions, 2025’.
On September 22, 2025, the RBI has cancelled the Certification of Registration (CoR) of Datta Finance and Trading Private Limited, a Non-Banking Financial Company (NBFC).
In September 2025, the RBI has reaffirmed its dedication to global best practices in the foreign exchange (FX) market by renewing its Statement of Commitment (SoC) to the FX Global Code.
In September 2025, RBI has allowed Standalone Primary Dealers (SPD) to participate in rupee (RS) non-deliverable derivative contracts.
In September 2025, the RBI has released ‘Reserve Bank of India (Authentication Mechanisms for Digital Payment Transactions) Directions, 2025’. These directions will come into force on April 1, 2026.
In September 2025, the RBI issued revised norms for claims settlement of deceased customers’ bank accounts and lockers within the time frame of 15 days.
In August 2025, Sanjay Malhotra, Governor of the RBI announced 3 schemes aimed to boost financial inclusion.
In August 2025, the RBI has relaxed norms for opening Special Rupee Vostro Accounts (SRVAs).
In August 2025, the RBI issued revised co-lending guidelines for banks and Non-Bank Financial Companies (NBFCs), which will come into force from January 01, 2026.
In August 2025, The RBI has imposed a monetary penalty of Rs. 75 lakhs on ICICI Bank Limited.
On August 13 2025, the RBI issued a circular for introduction of ‘Continuous Clearing and Settlement on Realisation in CTS’. The new mechanism will be implemented in two phases. Phase-I will come into effect on October 04, 2025 while Phase-2 is scheduled to commence on January 03, 2026.
In June 2025, the RBI issued final guidelines for the due diligence of Aadhaar Enabled Payment System (AePS) Touchpoint Operators(ATOs), which will come into force from January 01, 2026.
In June 2025, the RBI released the half-yearly publication of the ‘Financial Stability Report, June 2025’. The corporate bond net outstanding rose to Rs.53.6 lakh crore as at end March 2025.
In July 1, 2025, the RBI announced that the interest rate for its Floating Rate Savings Bonds, 2020 Taxable(T) [FRSB 2020 (T)] will remain unchanged at 8.05% for the period July 1-December 1, 2025.
In July 2025, the RBI imposed monetary penalties on HDFC Bank Limited (Rs. 4.88 lakh) and Shriram Finance Limited (Rs. 2.70 lakh).
In July 2025, the RBI issued new directions, allowing voluntary pledge of gold and silver as collateral for agriculture and Micro, Small and Medium Enterprises (MSME) loans. The collateral-free loan limit is Rs.10 Lakhs for MSE and PMEGP, and Rs. 2 lakhs for agricultural and allied activities.
In July 2025, the RBI has announced the inclusion of NSDL Payments Bank Limited in Schedule II of the RBI Act, 1934. It becomes the 5th payment bank in India to get the SB status.
On 23rd July 2025, the RBI officially withdrew the Corrective Action Plan (CAP), which was previously imposed on Religare Finvest Limited (RFL).
In July 2025, the RBI has cancelled the licence of The Karwar Urban Co-operative Bank (UCB) due to inadequate capital.
In July 2025, Xflow, a cross-border payments platform, has received the In-Principle Authorization (IPA) from RBI to operate as an online Payment Aggregator for Cross-Border (PA-CB) transactions.
In July 2025, the RBI published its ‘Digital Payments Index i.e. RBI-DPI’ which has increased to 493.22 in March 2025.
In July 2025, the RBI issued the RBI (Investment in AIF) Directions, 2025, limiting investments by Regulated Entities (REs) to a maximum of 20% of the corpus of any Alternative Investment Fund (AIF) scheme. The new framework will take effect from January 1,2026.
The RBI’s Financial Inclusion Index (FI-Index) rose by 4.3% in Financial Year 2024-25 (FY25) to 67 in March 2025.
The RBI’s Annual Report 2024-25 has been released. The size of the balance sheet increased by 8.21% to Rs. 76.25 lakh crores as on March 31,2025.
In May 2025, the RBI launched ‘Reserve Bank- Climate Risk Information System (RBI-CRIS)’.
In June 2025, bank deposit growth in India slowed to 10.6% Year-on-Year (YoY) in Financial Year 2024–25 (FY25).
In June 2025, Wise, previously known as TransferWise, received in-principle approval from the RBI to operate as a Payment Aggregator – Cross Border (PA-CB) for export transactions.
In June 2025, Walmart-backed Flipkart Private Limited has secured a Non-Banking Finance Company (NBFC) license from RBI.
On June 11, 2025, the RBI has granted Scheduled Bank (SB) status to Pune based Vishweshwar Sahakari Bank Limited (VSBL). It becomes the 50th cooperative bank in India to receive this status.
In June 2025, the RBI has decided to allow Separate Trading of Registered Interest and Principal of Securities (STRIPS) in State Government Securities (SGS).
In June 2025, the RBI introduced the ‘RBI (Project Finance) Directions, 2025’, set to come into effect from 1 October 2025.
In June 2025, the RBI revised the regulatory lending norms for Small Finance Banks (SFBs), reducing the mandated allocation to priority sectors to 60% from 75% earlier, effective 1 April 2025.
In June 2025, the RBI imposed a monetary penalty of Rs 29.6 lakh on Fino Payments Bank Limited.
On 23rd June 2025, the Department of Financial Services (DFS), Ministry of Finance (MoF) held a high-level meeting on scaling up RBI’s latest Digital Lending Infrastructure Unified Lending Interface (ULI).
On June 27, 2025, the RBI released data on ‘India’s Balance of Payments for Q4 (January–March) FY25’, showing a current account surplus of USD 13.5 billion.
On 27 June 2025, Instifi, a fintech venture, has received Certificate of Authorization (COA) from the RBI to operate as a licensed online Payment Aggregator (PA).
On April 29, 2025, the RBI initiated three significant surveys: Inflation Expectations Survey of Households (IESH), Urban Consumer Confidence Survey (UCCS), and Rural Consumer Confidence Survey (RCCS).
In May 2025, the RBI imposed monetary penalties on Deutsche Bank India (Rs 50 lakh) and Yes Bank Limited (Rs 29.60 lakh).
On May 2025, The RBI has issued draft guidelines for banks and non-banking financial companies (NBFCs) to issue gold loans to individuals. The aggregate weight of gold ornaments pledged should not exceed 1 Kilogram (kg).
In May 2025, Zaak ePayment Services Private Limited (Zaakpay), has received the final regulatory approval, Certificate of Authorisation (CoA) from the RBI to operate as an online Payment Aggregator (PA).
In May 2025, the RBI imposed monetary penalties totalling Rs 2.52 crore on five major Indian banks: ICICI Bank, BoB, BoM, IDBI Bank, and Axis Bank.
In May 2025, the RBI released a draft circular titled “Updation/Periodic Updation of KYC – Revised Instructions”.
According to RBI data, outward remittances under its Liberalised Remittance Scheme (LRS) declined by 6.85% Year-on-Year (Y-o-Y) to USD 29.56 billion in Financial Year 2024-25 (FY25).
On May 21, 2025, the RBI officially notified the formation of a six-member Payments Regulatory Board (PRB).
In May 2025, the RBI has relaxed norms for Foreign Portfolio Investors (FPIs) to buy local corporate bonds.
The RBI approved the renaming of North East Small Finance Bank Limited (NESFB) to Slice Small Finance Bank (Slice SFB) on 14th May 2025.
In May 2025, the RBI has recognized the Fixed Income Money Market and Derivatives Association (FIMMDA) as a Self-Regulatory Organization (SRO).
In May 2025, the RBI imposed a total monetary penalty of Rs.2.72 crore on State Bank of India (SBI) (Rs.1.728 Crore) and Jana Small Finance Bank (SFB) Limited (Rs.1 crore).
In May 2025, PayU Payments Private Limited has received Certificate of Authorization (CoA) from the RBI to operate as online Payment Aggregator (PA).
In May 2025, ZikZuk, a fintech startup, has received in-principle authorisation from the RBI to issue Prepaid Payment Instruments (PPI).
In May 2025, the 615th meeting of the Central Board of Directors of RBI approved the transfer of Rs 2.69 trillion as surplus to the Government of India (GoI) for the Financial Year 2024-25 (FY25).

SBI IN NEWS
In August 2025, the State Bank of India (SBI) has launched a special personal loan scheme for Agniveers.
In August 2025, SBI’s Economic Research Department (ERD) released its latest report on Unified Payments Interface (UPI) transactions, which have expanded significantly in 2025.

MoU SIGNED BY BANKS
In September 2025, Axis Bank, in partnership with Free charge launched India’s first Gold-backed Credit line on UPI.
In October 2025, Razorpay in collaboration with YES bank launched India’s first biometric card authentication system.
In October 2025, the NPCI International Payments Limited (NIPL) has signed a Memorandum of Understanding (MoU) with Japan’s Nippon Telegraph and Technology (NTT) DATA to enable UPI acceptance in Japan.
In October 2025, the Asian Development Bank (ADB) has signed a USD 3 billion sovereign Exposure Exchange Agreement (EEA) with the World Bank (WB).
Indian Highways Management Company Limited (IHMCL) signed an agreement with ICICI Bank in August 2025 to implement India’s first comprehensive Multi-Lane Free Flow (MLFF) tolling system.
On September 1, 2025, Indian Railways (IR) and the State Bank of India (SBI) signed an MoU to enhance insurance benefits for railway employees.
On September 4, 2025, the Department for Promotion of Industry and Internal Trade (DPIIT) partnered with ICICI Bank to support startups and with Pfizer Limited to boost India’s healthcare innovation ecosystem.
In September 2025, Punjab National Bank (PNB) signed an MoU with the Government of Rajasthan, with a commitment to invest Rs.21,000 crores.
In September 2025, Jio Financial Services Limited (JFSL) executed its Joint Venture (JV) agreement with Allianz Europe B.V. to establish Allianz Jio Reinsurance Limited (AJRL) in India.
In September 2025, CRED, in partnership with IndusInd Bank launched CRED IndusInd Bank Rupay Credit Card.
On September 26, 2025, Bank of Baroda (BOB) signed an MoU with Tata Power Renewable Energy Limited (TPREL) to provide financial support to MSMEs.
In August 2025, Bank of Baroda (BoB) has signed an MoU with the Food Safety and Standards Authority of India (FSSAI) to launch ‘FSSAI Payment Solution’.
On August 11, 2025, the National Bank for Agriculture and Rural Development (NABARD), Andhra Pradesh Grameena Bank (APGB), and Aqua Exchange Agritech Private Limited signed an MoU to launch a pilot Internet of Things (IoT)-enabled loan model for shrimp farmers.
In August 2025, IndusInd Bank Limited signed an MoU with (NSIC) to enhance credit access for MSMEs.
In August 2025, Unity Small Finance Bank Limited (Unity Bank) partnered with BharatPe to launch India’s first Equated Monthly Instalment (EMI)-driven credit card, the ‘Unity Bank BharatPe Credit Card’.
On July 15, 2025, Sumitomo Mitsui Financial Group (SMFG) and SBI Holding Inc announced a joint venture (JV) to offer wealth management services in Japan.
In July 2025, Jio Financial Services Limited (JFSL) and Alliance Group (Allianz) entered into a binding agreement to form a 50:50 domestic reinsurance Joint Venture (JV).
In July 2025, Worldline has entered into a strategic partnership with Cosmos Co-operative Bank Limited.
In June 2025, AU Small Finance Bank (AU SFB) has collaborated with International Finance Corporation (IFC) to undertake a comprehensive climate risk advisory program.
In June 2025, Bank of Maharashtra (BoM) entered into a strategic co-branding partnership with SBI Cards to launch co-branded credit cards.
In June 2025, Equitas Small Finance Bank Limited (Equitas SFB) entered into a bancassurance partnership with Edelweiss Life Insurance Company Limited.
In May 2025, Kotak Mahindra Bank Limited (KMBL) launched a premium, invite-only metal credit card ‘Kotak Solitaire Credit Card’.
Public sector banks'(PSBs) cumulative profit rose to a record level of Rs. 1.78 lakh crore in the Financial Year 2024-25(FY25). SBI alone accounted for over 40% with a net profit of Rs 70,901 crore.
In May 2025, Qatar National Bank Group (QNB) has become 1st Bank from MEA region to open its branch in Gujarat International Finance Tec-City- International Financial Services Centre (GIFT-IFSC).
Mumbai(Maharashtra) based State Bank of India (SBI) has reached a new milestone by becoming one of the world’s most profitable companies, ranking 98th globally in terms of annual earnings.
In May 2025, Indian Bank launched two new fixed deposit (FD) schemes, ‘IND SECURE’ and ‘IND GREEN’.
In May 2025, the Mumbai Metropolitan Region Development Authority (MMRDA) has secured a Rs.1500 crores bank loan from Bank of Maharashtra (BoM).
In May 2025, SBM Bank India entered into a strategic bancassurance alliance with ICICI Prudential Life Insurance Company Limited.
In May 2025, Axis Bank Limited in partnership with super.money, launched the Axis Bank super.money RuPay Credit Card.

SEBI RELATED NEWS
In September 2025, the Securities and Exchange Board of India (SEBI) extended the deadline for the complete roll out of algorithm trading rules for retail investors to April 01, 2026.
In October 2025, SEBI unveiled two significant initiatives, namely Unified Payment Interface (UPI) Handles and SEBI Check.
In October 2025, the SEBI-constituted working group headed by Rama Subramaniam (R.S) Gandhi has proposed increasing transaction charges for clearing corporations.
In September 2025, SEBI has introduced a revised framework to monitor intraday trading positions in index options. The new rules will come into effect on October 01, 2025.
In September 2025, SEBI introduced special relaxations for Public Sector Undertakings (PSUs) in which the government already holds 90% or more equity.
In September 2025, SEBI has raised the minimum net worth requirement for custodians from existing Rs 50 crore to Rs 75 crore.
In July 2025, SEBI has extended the timeline for the implementation of the 2nd and 3rd phases of its new nomination framework in the securities market.
On August 1, 2025, Choice Asset Management Company (AMC) received final approval from SEBI to operate as an AMC managing Choice Mutual Fund(MF).
On August 1, 2025, Quant Mutual Fund (MF) received approval from SEBI to launch India’s first Specialised Investment Fund (SIF).
In August 2025, SEBI has proposed a single-window gateway called SWAGAT-FI to ease regulatory process for Foreign Portfolio Investors (FPIs).
In August 2025, SEBI has extended the timeline for the implementation of framework related to the process of margin obligations to October 10, 2025.
On August 24, 2025, SEBI approved the request of Life Insurance Corporation of India (LIC) to be classified from a promoter shareholder to a public shareholder in Industrial Development Bank of India (IDBI) bank.
In July 2025, Aurum PropTech Limited received approval from SEBI to launch its Small and Medium Real Estate Investment Trust (SM REIT).
In July 2025, SEBI, in collaboration with National Stock Exchange (NSE), has launched “Samuhik Prativedan Manch”, a unified reporting platform for stockbrokers.
In July 2025, SEBI renewed the recognition of Multi Commodity Exchange Clearing Corporation Limited (MCXCCL) as a clearing corporation for three years.
In July 2025, SEBI has revised the enhanced surveillance mechanism (ESM) for companies with market capitalisation under Rs. 1,000 crores.
In July 2025, SEBI has issued Certificate of Registration (CoR) to MobiKwik Securities Broking Private Limited (MSBPL) to operate as stockbroker.
In June 2025, SEBI introduced a comprehensive framework to govern the issuance and listing of Environmental, Social, and Governance (ESG) debt securities.
In June 2025, National Stock Exchange of India Limited (NSE) received approval from SEBI to launch monthly electricity futures contracts.
On 18 June 2025, the 210th Board meeting of SEBI approved compliance relaxations for Foreign Portfolio Investors (FPIs).
In May 2025, SEBI has mandated minimum investment threshold or ticket size of Rs 1 crore for the issuance of Securitised Debt Instruments (SDIs).
In May 2025, SEBI mandated the use of Electronic Book Platform (EBP) for all private placement debt issues of 20 crore or above.
In May 2025, SEBI extended the compliance deadline for its revised framework on Offshore Derivative Instruments (ODIs) to 17th November 2025.
On May 28 2025, SEBI barred former IndusInd Bank CEO Sumant Kathpalia and four other senior officials from trading in the securities market.

NATIONAL AFFAIRS
In September 2025, the Union Cabinet chaired by PM Narendra Modi approved a 4-pillar strategy to revitalize India’s shipbuilding and maritime ecosystem.
On 31st July 2025, the Cabinet Committee on Economic Affairs (CCEA) approved four major multi-tracking projects under the Ministry of Railways (MoR) at a total estimated cost of Rs 11,169 crore.
On August 8, 2025, the Union Cabinet approved the proposal for implementation of the Central Sector Scheme (CSS), Multidisciplinary Education and Research Improvement in Technical Education (MERITE) Scheme.
On August 12 2025, the Union Cabinet approved the proposal to establish 4 new semiconductor assembly and testing facilities in Punjab, Odisha and Andhra Pradesh (AP).
On 19 August 2025, the Cabinet Committee on Security (CCS) approved the purchase of 97 Light Combat Aircraft (LCA) Tejas Mark 1A fighter jets for the Indian Air Force (IAF).
On August 27 2025, the Union Cabinet approved 4 railway projects worth Rs 12,328 crore and approved submission of India’s bid for hosting the Commonwealth Games (CWG) 2030.
On July 1, 2025, the union cabinet approved the National Sports Policy (NSP) 2025 known as Khelo Bharat Niti, 2025.
On October 8, 2025, PM Narendra Modi inaugurated First Phase of the Navi Mumbai International Airport (NMIA).
In September 2025, PM Narendra Modi virtually inaugurated ‘Bihar Rajya Jeevika Nidhi Saakh Sahkari Sangh Limited (BRJNSSSL)’.
On September 27, 2025, PM Narendra Modi laid the foundation stone and inaugurated multiple development projects worth more than Rs.60,000 crores in Jharsuguda, Odisha.
In September 2025, PM Narendra Modi inaugurated Bharat Sanchar Nigam Limited (BSNL)’s ‘Swadeshi’ 4G Network.
In August 2025, PM Narendra Modi inaugurated Kartavya Bhavan-03 at Kartavya Path, in New Delhi.
In August 2025, PM Narendra Modi inaugurated the Bharat Ratna Prof. Dr. M.S. Swaminathan Centenary International Conference in New Delhi.
In June 2025, PM Narendra Modi inaugurated and addressed the Centenary Celebrations of Acharya Vidyanand Ji Maharaj in New Delhi.
In July 2025, PM Narendra Modi announced the ‘Gyan Bharatam Mission (GBM)‘ for the digitisation of ancient manuscripts.
In September 2025, The Ministry of AYUSH has launched “Prayas” India’s First integrated Neuro Rehabilitation center at AIIA in Goa.
On October 5, 2025, Union Minister Amit Shah inaugurated India’s first cooperative multi-feed Compressed Biogas (CBG) plant in Ahilyanagar, Maharashtra.
In October 2025, the Government of India (GoI) unveiled the logo of the India-Artificial Intelligence (AI) Impact Summit 2026.
On October 13, 2025, Union Minister Piyush Goyal launched and unveiled a series of transformative initiatives marking the 4th anniversary of Pradhan Mantri GatiShakti – National Master Plan (PMGS-NMP).
In October 2025, the Ministry of Mines (MoM) has unveiled the first-of-its-kind ‘State Mining Readiness Index (SMRI)’.
On October 16, 2025, the Unique Identification Authority of India (UIDAI) has launched the ‘Scheme for Innovation and Technology Association with Aadhaar (SITAA)’.
The Government of India (GoI) launched the Rs 600 crore ‘Kapas Kranti Mission’ to promote high-yield, long-staple cotton cultivation.
On October 24,2025, the Ministry of Women and Child Development (MoWCD) has announced the launch of a new toll-free helpline number ‘1515’, effective from November 1, 2025.
In October 2025, the Anusandhan National Research Foundation (ANRF), launched the ‘Mission for Advancement in High-Impact Areas (MAHA) -Medical Technology (Med-Tech)’.
On 29th October 2025, Union Minister G. Kishan Reddy launched the ‘KOYLA SHAKTI’, a Smart Coal Analytics Dashboard (SCAD) and the Coal Land Acquisition, Management and Payment (CLAMP) Portal.
On September 3, 2025, Union Ministers Dharmendra Pradhan and Annapurna Devi launched the ‘Guidelines for Co-location of Anganwadi Centres with Schools’.
In September 2025, Union Minister Ashwini Vaishnaw inaugurated the TDK Corporation’s Advanced Technologies Lithium-ion (Li-ion) Battery Manufacturing Plant at Sohna, Haryana.
In September 2025, Union Minister Jyotiraditya M.Scindia launched the “UPI-UPU integration project” at the 28th Universal Postal Congress in Dubai, UAE.
In September 2025, the Ministry of Tribal Affairs (MoTA) launched the Beta version of “Adi Sanskriti”.
In September 2025, Union Minister Rajnath Singh virtually flagged off ‘Samudra Pradakshina’, world’s 1st ever tri-service all-women circumnavigation sailing expedition.
On September 14, 2025, Union Minister Amit Shah inaugurated the Veer Savarkar Sports Complex in Ahmedabad, Gujarat.
In September 2025, Union Minister Pralhad Joshi inaugurated the 1st Annual Green Hydrogen Research and Development (R&D) Conference in New Delhi.
On July 28, 2025, the Ministry of Earth Sciences (MoES) unveiled 14 scientific products and digital services.
In June 2025, Union Minister of State Dr. Jitendra Singh unveiled the ‘Battery Aadhaar Initiative’ at the Battery Summit 2025 in New Delhi.
In May 2025, Delhi Power Minister Ashish Sood inaugurated India’s first commercially approved utility scale 20 Megawatt (MW)/40 Megawatt-hour Battery Energy Storage System (BESS).
Union Minister Shivraj Singh Chouhan announced the launch of ‘Clean Plant Programme’ to set up 9 horticultural facilities across India.
In June 2025, Union Minister Amit Shah launched the ‘Bharatiya Bhasha Anubhag (BBA) or Indian Languages Section’.
In June 2025, Union Minister of State Kamlesh Paswan inaugurated Garuda Aerospace Private Limited’s new Agri-Drone Indigenization Facility.
In June 2025, the Mumbai based Maharashtra State Cooperative Bank (MSC Bank) launched India’s first Cyber-Security Operation Centre (C-SOC), “Sahakar Suraksha”.
In June 2025, the Ministry of External Affairs (MEA) launched ‘Operation Sindhu’, a humanitarian evacuation mission to rescue Indian nationals from Iran.
In June 2025, Ministry of New and Renewable Energy (MNRE) has launched the Rs.2.3 crore ‘Innovative Projects Start-up Challenge on Rooftop Solar (RTS) and Distributed Renewable Energy (DRE) Technologies’.
In June 2025, the Union Public Service Commission (UPSC) launched ‘Pratibha Setu’ (Professional Resource And Talent Integration – Bridge for Hiring Aspirants).
On 24 June 2025, Ministry of Women and Child Development (MoWCD) and Ministry of Skill Development and Entrepreneurship (MSDE) has launched the joint pilot initiative ‘Nurturing Aspirations through Vocational Training for Young Adolescent Girls (NAVYA)’.
In June 2025, India launched its 1st Advanced Traffic Management System (ATMS) project on the Dwarka Expressway (NH 248-BB) in Delhi.
In April 29, 2025, Madhya Pradesh (MP) became the first state in India to implement an Artificial Intelligence (AI)-based Real-Time Forest Alert System.
In May 2025, Union Minister Shivraj Singh Chouhan announced the development of India’s first two genome-Edited (GE)rice varieties, ‘DRR Dhan 100 Kamla’ and ‘Pusa DST Rice 1'.
In May 2025, Chhattisgarh Chief Minister Vishnu Deo Sai laid the foundation stone for India’s first Artificial Intelligence (AI) based Data Centre Park in Nava Raipur.
In May 2025, Lieutenant General Anindya Sengupta inaugurated “Panchshul Pulse”, the Indian Army’s first Community Radio Station (CRS) in Pithoragarh, Uttarakhand.
In May 2025, Union Minister Kinjarapu Ram Mohan Naidu inaugurated the curtain raiser event for Wings India 2026.
In May 2025, the Department of Posts (DoP) has launched two transformative web platforms, ‘Know Your DIGIPIN (Digital Postal Index Number)’ and ‘Know Your PIN Code’.
On May 29, 2025, Union Minister Shivraj Singh Chouhan inaugurated the ‘Viksit Krishi Sankalp Abhiyan (VKSA-2025)’ in Bhubaneswar, Odisha.
In May 2025, the Indian Army Postal Service Corps (APSC) inaugurated ‘Meghdoot Millennium’, a secure, real-time postal software.
In May 2025, Tamil Nadu (TN) Chief Minister M.K Stalin inaugurated India’s first Mahouts’ Village at Theppakadu Elephant Camp in Mudumalai Tiger Reserve(MTR).
On May 26, 2025, Union Minister Jitendra Singh unveiled the ‘Bharat Forecast System (BFS)’, the world’s first high-resolution Numerical Weather Prediction (NWP) model.
In May 2025, Union Minister Jyotiraditya Madhavrao Scindia unveiled ‘Innovate to Transform’ as the theme for the 9th edition of the India Mobile Congress (IMC 2025).
In May 2025, Union Minister Rajnath Singh virtually inaugurated the BrahMos Aerospace Integration and Testing Facility in Lucknow, Uttar Pradesh (UP).
On May 20, 2025, Union Minister of State Dr. Jitendra Singh inaugurated ‘Sagar Bhavan’ and ‘Polar Bhavan’ at National Centre of Polar and Ocean Research (NCPOR) in Goa. Polar Bhavan will also serve as India’s first Polar and Ocean Museum.
In May 2025, the Uttar Pradesh (UP) government launched India’s first Vistadome jungle safari train.
In May 2025, Adani Enterprises Limited (AEL) introduced India’s first hydrogen-powered fuel cell truck for mining logistics in Raipur, Chhattisgarh.
In May 2025, it was announced that India’s first manned deep ocean mission, ‘Samudrayaan’, will be launched by 2026.
In May 2025, the Department of Science & Technology (DST) launched 5 Carbon Capture and Utilisation (CCU) testbeds in the cement industry.
In May 2025, Union Minister Ashwini Vaishnaw inaugurated India’s first 3 nanometer (nm) chip design facilities in Noida and Bengaluru.
On 19 May 2025, Government e Marketplace (GeM) launched GeMAI, India’s first Artificial Intelligence (AI)-powered chatbot in the public sector.
In May 2025, Union Minister Rajiv Ranjan Singh (Lalan Singh) laid the foundation stone for an Integrated Aquapark in Kailashahar, Tripura.
In May 2025, the Ministry of Home Affairs (MHA) introduced the electronic-Zero First Information Report (e-Zero FIR) initiative.
`;

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const schema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: {
            type: Type.STRING,
            description: "The question text."
          },
          options: {
            type: Type.ARRAY,
            description: "An array of 5 potential answers.",
            items: {
              type: Type.STRING
            }
          },
          correctAnswer: {
            type: Type.STRING,
            description: "The correct answer, which must be one of the strings in the 'options' array."
          }
        },
        required: ["question", "options", "correctAnswer"]
      }
    }
  },
  required: ["questions"]
};


export const generateQuizQuestions = async (): Promise<QuizQuestion[]> => {
  const prompt = `
    You are an expert quiz creator specializing in current affairs.
    Based on the provided text, generate a quiz with 15 unique multiple-choice questions.
    
    Instructions:
    1.  Create exactly 15 questions.
    2.  Ensure the questions cover a wide range of topics from the entire document. Do not focus on just one section.
    3.  For each question, create exactly 5 options: 1 correct answer and 4 plausible but incorrect distractors.
    4.  The "correctAnswer" value must exactly match one of the strings in the "options" array.
    5.  Do not repeat questions.
    6.  Phrase the questions clearly and concisely.

    Here is the document text:
    ---
    ${DOCUMENT_TEXT}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonString = response.text.trim();
    const parsedJson = JSON.parse(jsonString);
    
    if (parsedJson.questions && Array.isArray(parsedJson.questions)) {
      // Shuffle questions for variety on each attempt
      return parsedJson.questions.sort(() => Math.random() - 0.5);
    } else {
      throw new Error("Invalid response format from API.");
    }
  } catch (error) {
    console.error("Error generating quiz questions:", error);
    throw new Error("Failed to generate the quiz. Please try again.");
  }
};
