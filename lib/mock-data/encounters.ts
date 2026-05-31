import type { Encounter } from "@/lib/types";
import { whitmoreEncounters } from "./whitmore-records";

export const encounters: Encounter[] = [
  // ─── Test Patient (24884) ────────────────────────────────────────────────────
  {
    id: "enc-001",
    patientId: "24884",
    date: "2024-01-15",
    type: "office-visit",
    physician: "Wu, Bella",
    chiefComplaint: "Routine asthma follow-up",
    summary:
      "7-year-old female presenting for scheduled asthma review. Mother reports good control overall with 1–2 PRN salbutamol uses per week. No nighttime symptoms. Inhaler technique reviewed and is correct.",
    vitals: {
      bp: "90/60",
      hr: 88,
      temp: 36.8,
      weight: 22.5,
      height: 118,
      o2sat: 98,
      recordedAt: "2024-01-15T09:15:00",
    },
    soapNotes: {
      subjective:
        "Mother reports patient has been doing well. Using salbutamol inhaler approximately once per week, mainly during physical activity. No ER visits or oral steroid courses since last visit. Attends school full-time without restriction.",
      objective:
        "Alert, well-appearing child. Chest clear to auscultation bilaterally. No wheeze, no accessory muscle use. O2 sat 98% on room air. Weight 22.5 kg, height 118 cm.",
      assessment:
        "Unspecified asthma (J45.9) — well-controlled on current regimen. Inhaler technique appropriate.",
      plan:
        "Continue Fluticasone 50mcg 2 puffs BID and Salbutamol PRN. Reinforce avoidance of known triggers (exercise in cold air, smoke). Follow up in 6 months or sooner if control deteriorates. Provide updated asthma action plan to parents.",
    },
    prescriptions: ["Salbutamol 100mcg inhaler — PRN", "Fluticasone 50mcg inhaler — 2 puffs BID"],
  },
  {
    id: "enc-002",
    patientId: "24884",
    date: "2023-11-03",
    type: "walk-in",
    physician: "Wu, Bella",
    chiefComplaint: "Acute wheeze after physical activity at school",
    summary:
      "Unscheduled visit for acute asthma exacerbation triggered by running in cold weather. Administered salbutamol in-office with prompt resolution. Sent home with instructions.",
    vitals: {
      hr: 102,
      temp: 37.1,
      o2sat: 95,
      weight: 22.2,
      recordedAt: "2023-11-03T14:30:00",
    },
  },
  {
    id: "enc-003",
    patientId: "24884",
    date: "2023-06-20",
    type: "office-visit",
    physician: "Wu, Bella",
    chiefComplaint: "Annual wellness visit and asthma review",
    summary:
      "Annual wellness check. Immunizations reviewed and confirmed up to date. Asthma management reassessed; Fluticasone dose adjusted from 25mcg to 50mcg BID due to partial control over preceding months.",
    vitals: {
      bp: "88/58",
      hr: 90,
      temp: 36.6,
      weight: 21.8,
      height: 116,
      o2sat: 99,
      recordedAt: "2023-06-20T10:00:00",
    },
  },
  {
    id: "enc-004",
    patientId: "24884",
    date: "2024-09-10",
    type: "telehealth",
    physician: "Wu, Bella",
    chiefComplaint: "Parent concerned about increased cough at night",
    summary:
      "Telehealth visit. Parent reports 5-day history of nocturnal cough, up to 3× per night. No fever, no URI symptoms. O2 sat not assessed at home. Advised to increase Fluticasone temporarily and monitor. In-person follow-up in 1 week if not improved.",
  },

  // ─── Margaret Chen (10231) ───────────────────────────────────────────────────
  {
    id: "enc-005",
    patientId: "10231",
    date: "2024-02-08",
    type: "office-visit",
    physician: "Chen, James",
    chiefComplaint: "Quarterly diabetes and hypertension review",
    summary:
      "83-year-old female with T2DM, HTN, and hyperlipidaemia presenting for routine follow-up. HbA1c 7.8% (target <8%). BP well-controlled on current regimen. Lipid panel pending.",
    vitals: {
      bp: "138/82",
      hr: 74,
      temp: 36.7,
      weight: 64,
      height: 155,
      o2sat: 97,
      recordedAt: "2024-02-08T10:00:00",
    },
    soapNotes: {
      subjective:
        "Patient reports fatigue and mild polyuria. Denies chest pain, dyspnea, or visual changes. Diet has been less controlled over the holidays. No hypoglycaemic episodes. Medications taken as prescribed.",
      objective:
        "BP 138/82 mmHg (sitting). HR 74 bpm, regular. BMI 26.6. Bilateral pedal pulses intact. No peripheral edema. Fundoscopy deferred — referral to ophthalmology outstanding.",
      assessment:
        "T2DM (E11.9) — suboptimally controlled. HTN (I10) — controlled. Hyperlipidaemia (E78.5) — lipid panel ordered. Fatigue likely multifactorial (age, suboptimal glycaemia).",
      plan:
        "Increase Metformin to 1000mg BID. Repeat HbA1c in 3 months. Fasting lipid panel ordered. Referral to ophthalmology for annual diabetic eye exam. Reinforce low-glycaemic diet. Follow up in 3 months.",
    },
    prescriptions: ["Metformin 1000mg — BID with meals (dose increase)"],
  },
  {
    id: "enc-006",
    patientId: "10231",
    date: "2023-10-12",
    type: "office-visit",
    physician: "Chen, James",
    chiefComplaint: "Routine 3-month follow-up",
    summary:
      "Stable visit. HbA1c improved to 7.5% from 8.1%. BP slightly elevated at 148/88; Lisinopril dose unchanged pending repeat reading at next visit. Statin therapy continued.",
    vitals: {
      bp: "148/88",
      hr: 76,
      weight: 64.5,
      o2sat: 97,
      recordedAt: "2023-10-12T09:30:00",
    },
  },
  {
    id: "enc-007",
    patientId: "10231",
    date: "2024-05-20",
    type: "telehealth",
    physician: "Chen, James",
    chiefComplaint: "Dizziness and lightheadedness — possible orthostatic hypotension",
    summary:
      "Telehealth consult. Patient reports episodes of dizziness on standing, particularly in the morning. BP diary reviewed: range 110–130/70–80. Suspect orthostatic component. Advised to rise slowly, increase fluid intake. Home BP readings requested.",
  },
  {
    id: "enc-008",
    patientId: "10231",
    date: "2024-08-15",
    type: "office-visit",
    physician: "Chen, James",
    chiefComplaint: "Low back pain follow-up and medication review",
    summary:
      "Annual medication review. Low back pain now resolved. All chronic disease parameters reviewed. Immunization status flagged — influenza and pneumococcal vaccines overdue. Referral to podiatry placed for diabetic foot care.",
    vitals: {
      bp: "134/80",
      hr: 72,
      weight: 63.8,
      height: 155,
      o2sat: 98,
      recordedAt: "2024-08-15T11:15:00",
    },
  },

  // ─── Raj Patel (33591) ───────────────────────────────────────────────────────
  {
    id: "enc-009",
    patientId: "33591",
    date: "2024-03-05",
    type: "office-visit",
    physician: "Wu, Bella",
    chiefComplaint: "Depression follow-up — 6-month medication review",
    summary:
      "37-year-old male, MDD moderate. PHQ-9 score 9 (down from 17 at diagnosis). Reports improved sleep and mood on Sertraline. No side effects. Continue current regimen. Referral to psychology for CBT placed.",
    vitals: {
      bp: "122/78",
      hr: 68,
      temp: 36.5,
      weight: 82,
      height: 178,
      o2sat: 99,
      recordedAt: "2024-03-05T13:00:00",
    },
    soapNotes: {
      subjective:
        "Patient reports overall mood improvement over past 3 months. Sleep is better — averaging 7 hours/night vs 5 previously. Appetite restored. Energy levels improved at work. No suicidal ideation. Still experiencing occasional anhedonia on weekends. GERD symptoms well-controlled with dietary modifications.",
      objective:
        "Affect brighter than last visit. Good eye contact. Speech normal rate and volume. PHQ-9 = 9 (moderate). BP 122/78, HR 68 bpm. No somatic complaints. No signs of anxiety or agitation.",
      assessment:
        "MDD (F32.1) — improving on Sertraline 50mg. GERD (K21.0) — controlled with dietary modifications, no PPI currently required.",
      plan:
        "Continue Sertraline 50mg daily. Refer to clinical psychologist for 8-week CBT program. Monitor PHQ-9 at each visit. Reassess GERD — if symptoms recur, initiate Pantoprazole 40mg. Follow up in 3 months.",
    },
    prescriptions: ["Sertraline 50mg — once daily in AM (continue)"],
    attachedDocuments: ["edoc-007"],
  },
  {
    id: "enc-010",
    patientId: "33591",
    date: "2023-08-14",
    type: "office-visit",
    physician: "Wu, Bella",
    chiefComplaint: "Initial assessment — depressed mood and poor sleep",
    summary:
      "New presentation of depressive symptoms over 3 months. PHQ-9 score 17 (moderately severe). Initiated Sertraline 50mg. Safety assessment completed — no active suicidal ideation. Booked follow-up in 6 weeks.",
    vitals: {
      bp: "126/80",
      hr: 72,
      weight: 83,
      height: 178,
      o2sat: 99,
      recordedAt: "2023-08-14T09:45:00",
    },
  },
  {
    id: "enc-011",
    patientId: "33591",
    date: "2024-06-18",
    type: "telehealth",
    physician: "Wu, Bella",
    chiefComplaint: "GERD symptoms worsening — heartburn and regurgitation",
    summary:
      "Telehealth visit for recurrent GERD symptoms despite dietary changes. Initiated Pantoprazole 40mg daily. Advised to elevate head of bed and avoid late meals. Follow up in 4 weeks.",
    prescriptions: ["Pantoprazole 40mg — once daily before breakfast"],
  },
  {
    id: "enc-012",
    patientId: "33591",
    date: "2024-09-22",
    type: "office-visit",
    physician: "Wu, Bella",
    chiefComplaint: "Medication review — Sertraline and Pantoprazole",
    summary:
      "Annual review. PHQ-9 now 6 (mild). GERD well-controlled on Pantoprazole. Patient engaged in CBT program — 6 of 8 sessions completed. Discussed potential Sertraline dose increase if residual symptoms persist.",
    vitals: {
      bp: "120/76",
      hr: 65,
      weight: 80,
      height: 178,
      o2sat: 99,
      recordedAt: "2024-09-22T14:00:00",
    },
  },

  // ─── Sophie Dubois (57720) ───────────────────────────────────────────────────
  {
    id: "enc-013",
    patientId: "57720",
    date: "2024-04-11",
    type: "office-visit",
    physician: "Wu, Bella",
    chiefComplaint: "Eczema flare — bilateral arms and neck",
    summary:
      "19-year-old female presenting with 2-week eczema flare on bilateral arms and neck. Skin dry and erythematous with lichenification. No secondary infection. Prescribed topical corticosteroid and emollient.",
    vitals: {
      bp: "108/68",
      hr: 76,
      temp: 36.6,
      weight: 58,
      height: 163,
      o2sat: 99,
      recordedAt: "2024-04-11T11:00:00",
    },
    soapNotes: {
      subjective:
        "Reports worsening dry, itchy patches on arms and neck for 2 weeks. Aggravated by stress of upcoming university exams. Using moisturizer inconsistently. No new soap or detergent changes. EpiPen carried at all times. No anaphylaxis episodes this year.",
      objective:
        "Bilateral forearms and posterior neck: erythematous, lichenified plaques with excoriation. No vesicles, weeping, or signs of secondary bacterial infection. Remaining skin surfaces clear. EpiPen in bag confirmed.",
      assessment:
        "Atopic dermatitis (L20.9) — moderate flare, likely stress-triggered. Tree nut allergy (T78.1) — stable, no recent reactions.",
      plan:
        "Prescribe Hydrocortisone 1% cream BID for 2 weeks to affected areas. Continue daily emollient (Cetaphil). Reinforce EpiPen training. Referral to dermatology if no improvement in 4 weeks. Stress management discussed.",
    },
    prescriptions: ["Hydrocortisone 1% cream — apply BID to affected areas x 2 weeks"],
  },
  {
    id: "enc-014",
    patientId: "57720",
    date: "2023-09-05",
    type: "emergency",
    physician: "ER Staff",
    chiefComplaint: "Accidental nut exposure — anaphylaxis",
    summary:
      "Patient brought to ER after accidental ingestion of tree nut protein at a restaurant. EpiPen administered by patient prior to arrival. Treated with additional epinephrine and IV antihistamines. Monitored for 4 hours, discharged stable.",
    vitals: {
      bp: "88/58",
      hr: 118,
      temp: 37.2,
      o2sat: 93,
      recordedAt: "2023-09-05T19:45:00",
    },
  },
  {
    id: "enc-015",
    patientId: "57720",
    date: "2024-07-30",
    type: "office-visit",
    physician: "Wu, Bella",
    chiefComplaint: "Annual review — allergy management and eczema control",
    summary:
      "Annual review. Eczema stable with emollient routine. Referral to allergist for consideration of immunotherapy for tree nut desensitization. EpiPen prescription renewed.",
    vitals: {
      bp: "110/70",
      hr: 74,
      weight: 58.5,
      height: 163,
      o2sat: 99,
      recordedAt: "2024-07-30T10:30:00",
    },
    prescriptions: ["EpiPen 0.3mg auto-injector — carry at all times, renew x2"],
    attachedDocuments: ["edoc-009"],
  },

  // ─── Gerald Morrison (68103) ─────────────────────────────────────────────────
  {
    id: "enc-016",
    patientId: "68103",
    date: "2024-01-22",
    type: "office-visit",
    physician: "Chen, James",
    chiefComplaint: "Heart failure and CKD quarterly review",
    summary:
      "69-year-old male with heart failure (HFrEF), AFib on warfarin, T2DM with hyperglycaemia, and CKD stage 3. Presenting for quarterly review. INR therapeutic at 2.4. Creatinine stable at 168 umol/L. Mild ankle edema noted. Furosemide dose adjusted.",
    vitals: {
      bp: "126/78",
      hr: 64,
      temp: 36.5,
      weight: 89,
      height: 177,
      o2sat: 96,
      recordedAt: "2024-01-22T09:00:00",
    },
    soapNotes: {
      subjective:
        "Patient reports mild bilateral ankle swelling worsening over past 2 weeks. No orthopnea or PND. Dyspnea on exertion with >1 block walk. No chest pain or palpitations. Compliant with all medications. Low-sodium diet maintained. No bleeding events on warfarin.",
      objective:
        "BP 126/78. HR 64 bpm, irregular. JVP 4 cm above sternal angle. Bilateral pitting ankle edema 1+. Chest: bibasal fine crackles, reduced air entry at bases. Abdomen soft, no ascites. Weight 89 kg (up 2 kg from last visit).",
      assessment:
        "Heart failure (I50.9) — mild fluid overload. AFib (I48.91) — rate controlled, INR therapeutic. CKD stage 3 (N18.3) — stable. T2DM (E11.65) — HbA1c due for recheck.",
      plan:
        "Increase Furosemide to 80mg daily for 2 weeks, then return to 40mg. Repeat BMP in 1 week to monitor renal function and electrolytes. Repeat INR in 4 weeks. HbA1c and CMP ordered. Weight monitoring daily — return if >2 kg gain in 24h. Follow up in 6 weeks.",
    },
    prescriptions: ["Furosemide 80mg — daily x 2 weeks, then revert to 40mg"],
  },
  {
    id: "enc-017",
    patientId: "68103",
    date: "2023-09-18",
    type: "office-visit",
    physician: "Chen, James",
    chiefComplaint: "Post-hospitalization follow-up — heart failure exacerbation",
    summary:
      "Follow-up 2 weeks after hospital discharge for acute decompensated heart failure. Currently stable. Weight down 4 kg from discharge weight. Edema resolved. All medications restarted and tolerated.",
    vitals: {
      bp: "120/76",
      hr: 70,
      weight: 86,
      height: 177,
      o2sat: 97,
      recordedAt: "2023-09-18T10:00:00",
    },
  },
  {
    id: "enc-018",
    patientId: "68103",
    date: "2024-04-03",
    type: "specialist",
    physician: "Cardiology — Dr. R. Kapoor",
    chiefComplaint: "Cardiology follow-up — AFib rate control and HF management",
    summary:
      "Specialist cardiology review. Holter monitor completed showing rate-controlled AFib. Echo shows EF 38% (stable vs prior 40%). Bisoprolol dose unchanged. Discussed SGLT2 inhibitor addition for HFrEF benefit — to be initiated by family physician.",
    vitals: {
      bp: "128/80",
      hr: 66,
      o2sat: 96,
      weight: 88,
      recordedAt: "2024-04-03T14:30:00",
    },
    attachedDocuments: ["edoc-011", "edoc-012"],
  },
  {
    id: "enc-019",
    patientId: "68103",
    date: "2024-07-15",
    type: "office-visit",
    physician: "Chen, James",
    chiefComplaint: "Warfarin management — supratherapeutic INR",
    summary:
      "INR reported at 3.8 (target 2–3). No active bleeding. Warfarin held for 1 day then restarted at reduced dose 4mg. Dietary review — patient reports significantly increased green vegetable intake. Counselled on consistent vitamin K intake.",
    vitals: {
      bp: "130/82",
      hr: 68,
      weight: 88.5,
      o2sat: 97,
      recordedAt: "2024-07-15T11:00:00",
    },
  },

  // ─── Harold Whitmore (99021) ─────────────────────────────────────────────────
  {
    id: "enc-hw-001",
    patientId: "99021",
    date: "2010-09-15",
    type: "office-visit",
    physician: "Park, Eleanor",
    chiefComplaint: "New patient — comprehensive history & physical; requests full check-up",
    summary:
      "65-year-old retired postal supervisor establishing primary care after relocation. No acute complaints. Reports mild exertional fatigue climbing two flights of stairs, increased thirst and nocturia (×2–3) over recent months. ~7 kg weight gain over 5 years. In-clinic BP 158/94 (Stage 2). ~40 pack-year smoker, currently smoking.",
    vitals: {
      bp: "158/94",
      hr: 82,
      temp: 36.7,
      weight: 96.4,
      o2sat: 97,
      recordedAt: "2010-09-15T09:30:00",
    },
    soapNotes: {
      subjective:
        "65-year-old man establishing care, generally feeling well. Mild exertional fatigue on two flights of stairs; no chest pain, orthopnea, or edema. Known borderline-high BP at pharmacy screenings over 2 years, never treated. ~7 kg weight gain over 5 years. Increased thirst and nocturia ×2–3 over recent months; no polyuria, visual change, or weight loss. Past history: borderline hypertension (untreated), appendectomy age 22. Social: ~1 PPD since age 25 (≈40 pack-years), 3–4 beers/week, retired, sedentary, lives with spouse. Family: father MI at 68, mother T2DM, brother prostate cancer at 74.",
      objective:
        "General: overweight, well-appearing, no distress. HEENT: unremarkable, no carotid bruit. Cardiac: regular rate/rhythm, no murmur, S1/S2 normal. Lungs: clear, no wheeze. Abdomen: soft, obese, non-tender. Extremities: no edema, distal pulses 2+. Neuro: grossly intact. Feet: intact sensation to monofilament, no ulcers. Vitals: BP 158/94, HR 82, RR 16, Temp 36.7°C, SpO2 97% RA, Weight 96.4 kg, BMI 31.4.",
      assessment:
        "1. Hypertension, newly confirmed in clinic (158/94) — Stage 2. 2. Suspected impaired glucose metabolism (polydipsia/nocturia) — screen for diabetes. 3. Dyslipidemia — to be characterized. 4. Tobacco use disorder ~40 pack-years — active. 5. Obesity (BMI 31.4).",
      plan:
        "Ordered fasting labs: CBC, comprehensive metabolic panel, HbA1c, fasting lipid panel, TSH, urinalysis. ECG in clinic — normal sinus rhythm, no acute changes. Start lisinopril 10 mg PO daily; home BP log. Smoking cessation counseling, offered NRT — patient will 'think about it.' DASH-style diet, 150 min/week activity, weight loss goal. Discussed age-appropriate colorectal screening and PSA at follow-up. Return in 4 weeks to review fasting labs and titrate therapy.",
    },
    prescriptions: ["Lisinopril 10mg PO once daily", "Aspirin 81mg PO daily", "Multivitamin 1 tab PO daily"],
    attachedDocuments: ["file-hw-001", "file-hw-002"],
  },
  {
    id: "enc-hw-002",
    patientId: "99021",
    date: "2010-10-13",
    type: "office-visit",
    physician: "Park, Eleanor",
    chiefComplaint: "4-week fasting lab review",
    summary:
      "Fasting labs returned: HbA1c 6.1% (pre-diabetes), LDL 172 mg/dL, HDL 38, TG 210, fasting glucose 118. BP improved to 142/88 on lisinopril. Started atorvastatin 20mg. Reinforced smoking cessation and lifestyle change for pre-diabetes.",
    vitals: {
      bp: "142/88",
      hr: 78,
      weight: 96.0,
      o2sat: 98,
      recordedAt: "2010-10-13T10:00:00",
    },
    prescriptions: ["Atorvastatin 20mg PO once nightly"],
  },
  {
    id: "enc-hw-003",
    patientId: "99021",
    date: "2012-03-22",
    type: "office-visit",
    physician: "Park, Eleanor",
    chiefComplaint: "Annual review + smoking cessation",
    summary:
      "BP 136/84 (improving), HbA1c 6.3% (persistent pre-diabetes). Started varenicline for smoking cessation. Colorectal screening overdue at age 67 — colonoscopy referral placed.",
    vitals: {
      bp: "136/84",
      hr: 76,
      weight: 97.1,
      o2sat: 98,
      recordedAt: "2012-03-22T09:45:00",
    },
    prescriptions: ["Varenicline 0.5mg PO — titration pack"],
  },
  {
    id: "enc-hw-004",
    patientId: "99021",
    date: "2014-11-10",
    type: "office-visit",
    physician: "Park, Eleanor",
    chiefComplaint: "Type 2 diabetes diagnosis — HbA1c 7.2%",
    summary:
      "HbA1c 7.2% crosses diagnostic threshold for type 2 diabetes mellitus. Nocturia worsened, weight up to 98.2 kg. Started metformin 500mg BID with planned uptitration to 1000mg BID over 4 weeks. Patient quit smoking in 2013 (nicotine dependence now resolved). Atorvastatin increased to 40mg.",
    vitals: {
      bp: "132/82",
      hr: 74,
      temp: 36.6,
      weight: 98.2,
      o2sat: 98,
      recordedAt: "2014-11-10T10:15:00",
    },
    soapNotes: {
      subjective:
        "Reports worsening nocturia and ongoing fatigue. Successfully quit smoking last year, no relapse. Adherent to lisinopril and atorvastatin. No chest pain or dyspnea. Diet remains a challenge.",
      objective:
        "Overweight, no acute distress. Cardiac RRR, no murmur. Lungs clear. No peripheral edema. Feet: monofilament intact, no lesions. BP 132/82, weight 98.2 kg. HbA1c 7.2%, fasting glucose 142 mg/dL.",
      assessment:
        "1. Type 2 diabetes mellitus, newly diagnosed (HbA1c 7.2%). 2. Hypertension — controlled on lisinopril. 3. Dyslipidemia — LDL above target, intensify statin. 4. Obesity. 5. Former smoker (quit 2013).",
      plan:
        "Start metformin 500mg BID with meals, uptitrate to 1000mg BID over 4 weeks as tolerated. Increase atorvastatin to 40mg nightly. Diabetes education referral, home glucose monitoring. Baseline diabetic foot and eye screening to be arranged. Repeat HbA1c in 3 months.",
    },
    prescriptions: ["Metformin 500mg PO BID (uptitrate to 1000mg BID)", "Atorvastatin 40mg PO once nightly"],
  },
  {
    id: "enc-hw-005",
    patientId: "99021",
    date: "2018-07-08",
    type: "office-visit",
    physician: "Park, Eleanor",
    chiefComplaint: "Stable diabetes review + age-appropriate screening",
    summary:
      "HbA1c 7.0%, BP 128/78 — both well controlled. PSA 3.2 with normal DRE → watchful waiting. Monofilament foot exam intact. Ophthalmology referral placed for diabetic eye exam.",
    vitals: {
      bp: "128/78",
      hr: 72,
      weight: 96.8,
      o2sat: 98,
      recordedAt: "2018-07-08T11:00:00",
    },
  },
  {
    id: "enc-hw-006",
    patientId: "99021",
    date: "2022-04-19",
    type: "office-visit",
    physician: "Park, Eleanor",
    chiefComplaint: "Mild exertional dyspnea and palpitations",
    summary:
      "New mild exertional dyspnea and palpitations. Echo ordered: EF 52%, mild LVH, no wall motion abnormality. 24-hour Holter: occasional PACs, no sustained arrhythmia. Started bisoprolol 2.5mg. eGFR 68 → early CKD stage 2, monitor.",
    vitals: {
      bp: "134/80",
      hr: 84,
      temp: 36.7,
      weight: 96.2,
      o2sat: 97,
      recordedAt: "2022-04-19T09:30:00",
    },
    soapNotes: {
      subjective:
        "Reports intermittent palpitations and dyspnea on moderate exertion over the past 2 months. No syncope, chest pain, or orthopnea. Adherent to all medications. Denies smoking relapse.",
      objective:
        "Well-appearing. Cardiac RRR at rest, no murmur or gallop. Lungs clear. Trace ankle edema. BP 134/80, HR 84. Echo: EF 52%, mild concentric LVH, no regional wall motion abnormality. Holter: occasional PACs, no sustained arrhythmia. eGFR 68 mL/min/1.73m².",
      assessment:
        "1. Exertional dyspnea/palpitations — likely related to mild LVH and ectopy; preserved EF. 2. Hypertension. 3. Type 2 diabetes — controlled. 4. CKD stage 2 (early). 5. Dyslipidemia.",
      plan:
        "Start bisoprolol 2.5mg daily for rate control and cardiac protection. Continue lisinopril, metformin, atorvastatin, ASA. Monitor renal function in 4–6 weeks. Cardiology referral for ongoing surveillance. Reassess symptoms at next visit.",
    },
    prescriptions: ["Bisoprolol 2.5mg PO once daily"],
    attachedDocuments: ["file-hw-003", "file-hw-004"],
  },
  {
    id: "enc-hw-007",
    patientId: "99021",
    date: "2026-03-08",
    type: "office-visit",
    physician: "Park, Eleanor",
    chiefComplaint: "Annual review — glycemic reassessment",
    summary:
      "HbA1c 7.4% — slightly above target. BP 130/80 on current regimen. Weight down to 94.1 kg from peak of 99 kg. Discussed adding empagliflozin 10mg for combined cardiac and renal benefit. Annual review otherwise complete.",
    vitals: {
      bp: "130/80",
      hr: 70,
      temp: 36.6,
      weight: 94.1,
      o2sat: 98,
      recordedAt: "2026-03-08T10:00:00",
    },
    soapNotes: {
      subjective:
        "Feeling well overall. No chest pain, dyspnea, or palpitations since starting bisoprolol. Pleased with gradual weight loss. Adherent to medications. Mild concern about creeping HbA1c.",
      objective:
        "Well-appearing, no distress. Cardiac RRR, no murmur. Lungs clear. No edema. Feet intact. BP 130/80, weight 94.1 kg (down from 99 kg peak). HbA1c 7.4%, eGFR 66 mL/min/1.73m².",
      assessment:
        "1. Type 2 diabetes — slightly above glycemic target (HbA1c 7.4%). 2. Hypertension — controlled. 3. CKD stage 2 — stable. 4. Dyslipidemia — at target. 5. Obesity — improving.",
      plan:
        "Discussed adding empagliflozin 10mg daily for cardiorenal benefit; patient to consider and decide at follow-up. Continue current regimen. Reinforce diet and activity. Repeat HbA1c and renal panel in 3 months. Continue annual diabetic eye and foot screening.",
    },
    prescriptions: ["Empagliflozin 10mg PO once daily (discussed, pending patient decision)"],
  },
];

export function getEncountersByPatientId(patientId: string): Encounter[] {
  // Harold Whitmore's records are driven by his real PDF medical record.
  if (patientId === "99021") return whitmoreEncounters;
  return encounters.filter((e) => e.patientId === patientId);
}

export function getEncounterById(id: string): Encounter | undefined {
  return [...encounters, ...whitmoreEncounters].find((e) => e.id === id);
}
