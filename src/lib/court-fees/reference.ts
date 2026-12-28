import {
  courts,
  emirates,
  dubaiLaw,
  dubaiAmendment,
  conciliationUrl,
  type Court,
  type Request,
  type Rule,
  type Emirate,
} from "./schedules";
import type { CalculationInput, JudicialStage } from "./types";

const label = (pair: string) => {
  const [en, ar] = pair.split("|");
  return { en, ar };
};
const names: Record<string, string> = {
  F: "First instance|أول درجة",
  A: "Appeal|استئناف",
  C: "Cassation|نقض / تمييز",
  R: "Petition for review|التماس إعادة النظر",
  E: "Execution|تنفيذ",
  B: "First execution objection|استشكال / اعتراض أول في التنفيذ",
  L: "Later execution objection|اعتراض لاحق في التنفيذ",
  O: "The order application|طلب الأمر",
  G: "Grievance|تظلم",
  S: "Amicable Settlement Centre (CASD)|مركز التسوية الودية للمنازعات",
  W: "Writ of enforcement|الصيغة التنفيذية",
  I: "Fee information|معلومات الرسوم",
  T: "Travel ban within an execution file|طلب منع سفر في ملف التنفيذ",
  J: "Application to the execution judge|طلب إلى قاضي التنفيذ",
  D: "Objection to the distribution list|اعتراض على قائمة التوزيع",
  P: "Objection to joining a party|اعتراض على إدخال طرف في التنفيذ",
};
const keys: Record<string, JudicialStage> = {
  F: "first",
  O: "first",
  A: "appeal",
  C: "cassation",
  R: "review",
  E: "execution",
  S: "settlement",
  G: "grievance",
};
const pending: Rule = {
  formula: "confirmation",
  item: "Classification pending",
};
function request(
  pair: string,
  codes: string | string[],
  ...rules: Rule[]
): Request {
  const stages = Array.from(codes).map((code, i) => {
    const rule = rules[i];
    if (!rule) throw Error(pair + " " + code);
    return [
      code === "F" && i > 0 ? "procedure" + i : (keys[code] ?? "procedure" + i),
      { ...rule, label: label(names[code] ?? code) },
    ];
  });
  if (Object.keys(Object.fromEntries(stages)).length !== codes.length)
    throw Error("Duplicate stage " + pair);
  return { ...label(pair), stages: Object.fromEntries(stages) };
}
const info = request("Fees of this body|رسوم هذه الجهة", "I", {
  ...pending,
  information: true,
  item: "Information only",
});
const fixed = (item: string, formula: number): Rule => ({ item, formula });
function dubai(
  caseType: CalculationInput["caseType"],
  stage: JudicialStage,
  item: string,
  options: Partial<CalculationInput> = {},
): Rule {
  return {
    formula: "dubai",
    item,
    url:
      stage === "settlement"
        ? conciliationUrl
        : /^14|^35|^2\/2019/.test(item)
          ? dubaiAmendment
          : dubaiLaw,
    dubaiInput: { caseType, stage, ...options },
  };
}
function build(region: Emirate) {
  const d = region === "dubai",
    a = region === "abuDhabi",
    s = region === "sharjah",
    r = region === "rak",
    federal = !(d || a || s || r);
  const { en, ar } = emirates[region];
  const base = courts[region];
  const get = (id: string) => base.find((c) => c.id === id);
  // The source request order is guarded by the catalogue regression test.
  function lookup(
    id: string,
    index: number,
    stage: JudicialStage = "first",
  ): Rule {
    const court = get(id)!;
    const source = court.requests[index].stages[stage];
    if (!source) throw Error([region, id, index, stage].join("/"));
    return { ...source, url: source.url ?? court.url };
  }
  const civil = (i: number, k?: JudicialStage) => lookup("civil", i, k);
  const ex = (i: number) => lookup("execution", i, "execution");
  const family = (i: number, k?: JudicialStage) => lookup("family", i, k);
  const other = (i: number, k?: JudicialStage) => lookup("civilRequests", i, k);
  const result: Court[] = [];
  function add(id: string, title: string, requests: Request[], source = id) {
    const parent = get(source) ?? get("civil");
    result.push({
      currency: "AED",
      verification: "published schedule",
      effective: null,
      ...parent,
      id,
      ...label(title),
      requests,
      url: parent?.url ?? (d ? dubaiLaw : ""),
    });
  }
  const execution = d ? dubai("civil", "execution", "35 A") : ex(0);
  const objection = d ? fixed("4/4", 500) : ex(a ? 1 : s ? 12 : r ? 10 : 6);
  const later = d || a ? pending : ex(s ? 13 : r ? 11 : 7);
  const settlement = dubai("civil", "settlement", "30");
  const unvalued = d
    ? dubai("unspecified", "execution", "35 B")
    : ex(a ? 4 : s ? 33 : r ? 7 : 1);
  const petition = (
    title: string,
    i: number,
    application: CalculationInput["application"],
    id = "civil",
  ) =>
    request(
      title,
      "OG",
      d
        ? dubai(
            "other",
            "first",
            application === "travelBan"
              ? "1/51"
              : application === "petition"
                ? "1/53"
                : "1/45",
            { application },
          )
        : lookup(id, i),
      d
        ? dubai(
            "other",
            "grievance",
            application === "travelBan"
              ? "1/52"
              : application === "petition"
                ? "1/54"
                : "1/50",
            { application },
          )
        : lookup(id, i, "grievance"),
    );
  function procedures() {
    const title = "Other procedural applications|طلبات إجرائية أخرى";
    const reinstate = "Reinstating a struck-off claim|تجديد الدعوى من الشطب",
      reopen = "Reopening pleadings|إعادة الدعوى للمرافعة";
    return d
      ? request(
          title,
          [
            "Appointing, removing or recusing arbitrators|تعيين المحكمين أو عزلهم أو ردهم",
            "Joining intervention|تدخل انضمامي في الدعوى",
            "Joining a party to the claim|إدخال خصم في الدعوى",
            "Attachment validity action (standalone)|دعوى صحة الحجز (مستقلة)",
            reinstate,
            "Resuming a stayed claim|السير في الدعوى بعد الوقف",
            reopen,
            "Omitted requests in a judgment|إغفال الحكم في بعض الطلبات",
            "Tender and deposit of money or goods|عرض وإيداع نقود أو منقولات",
            "Stay of execution or of provisional enforcement|وقف تنفيذ الحكم أو النفاذ المعجل",
            "Appeal against execution judge decisions|استئناف قرارات قاضي التنفيذ",
            "Grievance against execution judge decisions|تظلم من قرارات قاضي التنفيذ",
          ],
          other(22),
          fixed("1/43", 500),
          fixed("1/44", 500),
          other(25),
          other(21),
          other(29),
          other(8),
          other(4),
          other(31),
          other(30),
          other(35, "appeal"),
          lookup("executionRequests", 0, "grievance"),
        )
      : request(
          title,
          [
            "Appointing or removing arbitrators|تعيين المحكمين أو عزلهم",
            "Joining a party|طلب إدخال خصم",
            reinstate,
            reopen,
            "Tender or deposit of money or goods|عرض أو إيداع نقود أو منقولات",
            "Stay of execution pending cassation|وقف تنفيذ الحكم المطعون فيه بالنقض",
            "Stay of execution pending review|وقف تنفيذ الحكم الملتمس فيه",
            "Appeal against execution judge decisions|استئناف أحكام أو قرارات قاضي التنفيذ",
            "Objection to joining a party in execution|اعتراض على إشراك طرف في التنفيذ",
            "Objection to the distribution list|اعتراض على قائمة التوزيع",
          ],
          civil(18),
          civil(15),
          civil(24),
          fixed("60/42", 300),
          civil(21),
          civil(26, "cassation"),
          civil(26, "review"),
          lookup("execution", 3, "appeal"),
          ex(5),
          ex(6),
        );
  }
  const order = d
    ? ["KUHMQTXAZ", "KUHMQTXBAZ", "KUQXAZ"]
    : a
      ? ["KUpHMQTXYZ", "KUHMQTXBZ", "KUHQXZ"]
      : r
        ? ["KUHMQTXAY", "KUHMQTXBA", "KUHQX"]
        : ["KUHMQTXVNAY", "KUHMQTXDBA", "KUHQXV"];
  for (const [i, id] of ["civil", "commercial", "property"].entries()) {
    const kind = i === 1 ? "commercial" : "civil";
    const u = a ? 4 : s ? 2 : r ? 4 : 1,
      h = a || r ? 5 : s ? 4 : 2,
      m = a ? 7 : r ? 6 : 3;
    const circuit: Record<string, () => Request> = {
      K: () =>
        request(
          d
            ? i === 1
              ? "Commercial claim|دعوى تجارية"
              : "Civil / real-estate claim of known value|دعوى مدنية أو عقارية معلومة القيمة"
            : "Claim of known value|دعوى معلومة القيمة",
          d ? "FSACREB" : a ? "FACREB" : "FACREBL",
          ...(d
            ? [
                dubai(kind, "first", "14"),
                settlement,
                dubai(kind, "appeal", "29, 37"),
                dubai(kind, "cassation", "32, 37"),
                dubai(kind, "review", "34"),
                dubai(kind, "execution", "35"),
                objection,
              ]
            : [
                civil(0),
                civil(0, "appeal"),
                civil(0, "cassation"),
                civil(0, "review"),
                execution,
                objection,
                later,
              ]),
        ),
      U: () =>
        request(
          d
            ? "Claim of unspecified value|دعوى غير مقدرة القيمة"
            : a
              ? "Unspecified-value claim (full)|دعوى غير مقدرة القيمة (كاملة)"
              : "Unspecified-value claim|دعوى غير مقدرة القيمة",
          d || a ? "FACE" : "FCE",
          ...(d
            ? [
                dubai("unspecified", "first", "15"),
                dubai("unspecified", "appeal", "15, 29, 37"),
                dubai("unspecified", "cassation", "32, 37"),
              ]
            : [
                civil(u),
                ...(a ? [civil(u, "appeal")] : []),
                civil(federal || a ? 0 : u, "cassation"),
              ]),
          unvalued,
        ),
      p: () =>
        request(
          "Partial unspecified-value claim|دعوى جزئية غير مقدرة القيمة",
          "FA",
          civil(3),
          civil(3, "appeal"),
        ),
      H: () =>
        request(
          "Urgent (summary) claim|دعوى مستعجلة",
          "FA",
          d ? pending : civil(h),
          d ? pending : civil(h, "appeal"),
        ),
      M: () =>
        request(
          "Payment order|أمر أداء",
          "OGE",
          d ? pending : civil(m),
          d
            ? dubai("other", "grievance", "1/1", {
                application: "paymentOrder",
              })
            : civil(m, "grievance"),
          execution,
        ),
      Q: () =>
        petition(
          "Order on petition|أمر على عريضة",
          a ? 9 : s ? 6 : r ? 7 : 16,
          "petition",
        ),
      T: () =>
        petition(
          "Travel ban request|طلب منع من السفر",
          a ? 8 : s ? 5 : r ? 0 : 15,
          "travelBan",
          r ? "petition" : "civil",
        ),
      X: () => {
        const title = "Precautionary attachment|حجز تحفظي";
        return r
          ? request(title, "OGF", civil(8), civil(8, "grievance"), civil(30))
          : a
            ? request(
                title,
                "OG",
                {
                  ...pending,
                  note: label(
                    "Choose the asset type below.|اختر نوع المال من الطلبات الأخرى.",
                  ),
                },
                civil(10, "grievance"),
              )
            : petition(title, s ? 7 : 17, "attachment");
      },
      A: () =>
        request(
          "Ratify or annul an arbitral award|تصديق أو بطلان حكم تحكيم",
          "F",
          d ? pending : civil(s ? 21 : r ? 23 : 8),
        ),
      V: () =>
        request(
          "Validity or enforceability of a contract|صحة أو نفاذ عقد",
          "F",
          civil(10),
        ),
      N: () =>
        request(
          "Rent payment claim|مطالبة بالأجرة",
          "F",
          s
            ? pending
            : {
                formula: { rate: 0.03, minimum: 0, maximum: Infinity },
                item: "24",
              },
        ),
      Y: () =>
        request(
          "Enforcing a foreign judgment|تنفيذ حكم أجنبي",
          "O",
          ex(a ? 11 : s ? 3 : r ? 1 : 5),
        ),
      D: () =>
        request(
          "Company dissolution or liquidator|حل شركة أو تعيين مصفٍّ",
          "F",
          lookup("commercial", s ? 30 : 21),
        ),
      B: () =>
        request(
          d
            ? "Bankruptcy or preventive composition|طلب إفلاس أو صلح واقٍ"
            : r
              ? "Bankruptcy or restructuring|إفلاس أو إعادة هيكلة"
              : "Bankruptcy, restructuring or preventive settlement|إفلاس أو إعادة هيكلة أو صلح واقٍ",
          "F",
          d
            ? dubai("other", "first", "2/2019 §2", {
                application: "bankruptcy",
              })
            : lookup("commercial", a ? 28 : s ? 29 : r ? 32 : 20),
        ),
      Z: procedures,
    };
    const title = ["Civil", "Commercial", "Real Estate"][i],
      arabic = ["المدنية", "التجارية", "العقارية"][i];
    add(
      id,
      a
        ? [
            "Civil Court|المحكمة المدنية",
            "Commercial Court|المحكمة التجارية",
            "Real Estate Circuits|الدوائر العقارية",
          ][i]
        : en +
            (federal ? " Federal" : "") +
            " Court of First Instance — " +
            title +
            " Circuits|" +
            (federal
              ? "المحكمة الاتحادية الابتدائية في " + ar
              : "محكمة " + ar + " الابتدائية") +
            " — الدوائر " +
            arabic,
      [...order[i]].map((key) => circuit[key]()),
    );
  }
  add(
    "labour",
    "Labour Court|محكمة العمل",
    [0, 1].map((i) => {
      const title = i
        ? "Labour claim by the employer|دعوى عمالية من صاحب العمل"
        : "Labour claim by the worker|دعوى عمالية من العامل";
      if (d) {
        const claim = {
          claimant: i ? ("employer" as const) : ("employee" as const),
        };
        return request(
          title,
          i ? "FAC" : "FACE",
          i ? pending : dubai("labour", "first", "14 C", claim),
          dubai("labour", "appeal", "29", claim),
          i ? pending : dubai("labour", "cassation", "32", claim),
          pending,
        );
      }
      if (federal)
        return request(title, "FA", i ? pending : lookup("labour", 0), i ? pending : {...civil(0,"appeal"),workerAppeal:true});
      const idx = s ? i * 2 : i;
      return request(
        title,
        a ? "FAC" : "FA",
        lookup("labour", idx),
        lookup("labour", idx, "appeal"),
        a && !i ? lookup("labour", 0, "cassation") : pending,
      );
    }),
  );
  add(
    "mohre",
    "MOHRE — labour complaints|وزارة الموارد البشرية والتوطين — الشكاوى العمالية",
    [info],
  );
  const personal = "Personal status claim|دعوى أحوال شخصية",
    spouse = "Spousal financial disputes|المنازعات المالية بين الزوجين";
  const familyRequests = d
    ? [
        request(
          "Personal status claim (divorce, custody, visitation...)|دعوى أحوال شخصية (طلاق، حضانة، رؤية...)",
          "FACR",
          ...(["first", "appeal", "cassation", "review"] as const).map((k) =>
            dubai("family", k, "Sch. 2, 3 / Art. 32", {
              familyKind: "standard",
            }),
          ),
        ),
        request(
          "Paternity proof/denial or li'an|دعوى إثبات أو نفي نسب، أو لعان",
          "FA",
          dubai("family", "first", "2/2–4", { familyKind: "paternity" }),
          dubai("family", "appeal", "3/5", { familyKind: "paternity" }),
        ),
      ]
    : r
      ? [
          request(
            "Divorce claim|دعوى طلاق",
            "FAC",
            family(5),
            family(0, "appeal"),
            family(0, "cassation"),
          ),
          request(
            "Other personal status claim|دعوى أحوال شخصية أخرى",
            "FAC",
            family(0),
            family(0, "appeal"),
            family(0, "cassation"),
          ),
          request(spouse, "F", family(3)),
          request("Inheritance claim|دعوى تركات", "F", family(6)),
        ]
      : [
          request(
            personal,
            a ? "FACRE" : "FA",
            family(0),
            family(0, "appeal"),
            ...(a
              ? [
                  family(0, "cassation"),
                  family(0, "review"),
                  family(0, "execution"),
                ]
              : []),
          ),
          ...(a
            ? []
            : [
                request(spouse, "F", family(s ? 5 : 3)),
                request(
                  "Estate division or estate file|قسمة تركة أو فتح ملف تركة",
                  "F",
                  family(s ? 11 : 5),
                ),
              ]),
          petition(
            "Order on petition (personal status)|أمر على عريضة (أحوال شخصية)",
            federal ? 1 : 2,
            undefined,
            "family",
          ),
          petition(
            "Travel ban (personal status)|منع سفر (أحوال شخصية)",
            federal ? 2 : 3,
            undefined,
            "family",
          ),
        ];
  add("family", "Personal Status Court|محكمة الأحوال الشخصية", familyRequests);
  add(
    "guidance",
    d
      ? "Family Reconciliation & Guidance — Dubai Courts|قسم الإصلاح والتوجيه الأسري — محاكم دبي"
      : a
        ? "Family Guidance — Abu Dhabi Judicial Department|التوجيه الأسري — دائرة القضاء أبوظبي"
        : federal
          ? "Family Guidance Committee — " + en + "|لجنة التوجيه الأسري — " + ar
          : "Family Guidance — " +
            (r ? "RAK" : en) +
            " Courts|التوجيه الأسري — محاكم " +
            ar,
    [info],
  );
  const auction = "Auction purchaser fee|رسم الراسي عليه المزاد";
  const unknown = request(
    "Enforcing an unvalued instrument|تنفيذ سند غير مقدر القيمة",
    "E",
    unvalued,
  );
  add(
    "execution",
    "Execution Court|محكمة التنفيذ",
    d
      ? [
          request(
            "Enforcing a money judgment or instrument|تنفيذ حكم أو سند تنفيذي مالي",
            "EBT",
            execution,
            objection,
            lookup("executionRequests", 5, "execution"),
          ),
          request(
            "Enforcing a commercial judgment up to 500,000|تنفيذ حكم دعوى تجارية حتى 500,000",
            "E",
            { ...dubai("commercial", "execution", "35 D"), limit: 500000 },
          ),
          request(
            "Enforcing a non-monetary judgment|تنفيذ حكم غير مالي",
            "E",
            lookup("nonMonetary", 0, "execution"),
          ),
          request("Enforcing a labour judgment|تنفيذ حكم عمالي", "E", pending),
        ]
      : a
        ? [
            request(
              "Enforcing a money instrument|تنفيذ سند تنفيذي مالي",
              "EBDP",
              execution,
              objection,
              ex(6),
              ex(5),
            ),
            unknown,
            request(auction, "E", ex(2)),
            request(
              "Personal status execution|تنفيذ أحوال شخصية",
              "EB",
              ex(8),
              ex(9),
            ),
          ]
        : r
          ? [
              request(
                "Enforcing a valued instrument|تنفيذ سند مقدر القيمة",
                "EBLJG",
                execution,
                objection,
                later,
                ex(4),
                lookup("execution", 3, "grievance"),
              ),
              unknown,
            ]
          : [
              request(
                "Enforcing a money order or instrument|تنفيذ أمر أو سند تنفيذي مالي",
                "WEBL",
                ex(s ? 37 : 20),
                execution,
                objection,
                later,
              ),
              request(
                "Enforcing an unvalued order|تنفيذ أمر غير محدد القيمة",
                "E",
                unvalued,
              ),
              request(
                "Substantive execution dispute|منازعة تنفيذ موضوعية",
                "B",
                ex(2),
              ),
              request(auction, "E", s ? pending : {
                item: "69", formula: {rate: 0.03, minimum: 0, maximum: 15000},
                input: label("Auction price excluding estate realty|ثمن المزاد باستثناء عقارات التركة")
              }),
              request(
                "Stay of summary enforcement|وقف التنفيذ المعجل",
                "O",
                ex(s ? 36 : 19),
              ),
            ],
  );
  const offences = [
    "Contravention|مخالفة",
    "Misdemeanour|جنحة",
    "Felony|جناية",
  ];
  add(
    "criminal",
    "Criminal Courts|المحاكم الجزائية",
    (d ? [1, 0] : [0, 1, 2]).map((i) =>
      request(
        offences[i],
        d ? "A" : i ? "FAC" : "FA",
        ...(d ? [] : [lookup("criminal", i)]),
        lookup("criminal", i, "appeal"),
        ...(!d && i ? [lookup("criminal", i, "cassation")] : []),
      ),
    ),
  );
  if (d) {
    add(
      "casd",
      "Centre for Amicable Settlement of Disputes|مركز التسوية الودية للمنازعات",
      [
        request(
          "Registering a dispute for settlement|قيد نزاع للتسوية الودية",
          "S",
          settlement,
        ),
      ],
    );
    add("rdc", "Rental Disputes Centre|مركز فض المنازعات الإيجارية", [
      request(
        "Rental claim (eviction, renewal, termination, rent)|دعوى إيجارية (إخلاء، تجديد، فسخ، أجرة)",
        "FE",
        lookup("rdc", 1),
        lookup("rdc", 4, "execution"),
      ),
      request(
        "Other RDC applications|طلبات أخرى لدى المركز",
        [
          "Adding a party, proving a lease or confirming an attachment|إدخال طرف أو إثبات علاقة إيجارية أو تثبيت حجز",
          "Request for delivery of documents|طلب تسليم مستندات",
          "Notification fee (added to most applications)|رسوم الإعلان (تُضاف لأغلب الطلبات)",
        ],
        pending,
        pending,
        pending,
      ),
      request(
        "Rental money claim|مطالبة مالية إيجارية",
        "FAR",
        lookup("rdc", 0),
        lookup("rdc", 3, "appeal"),
        pending,
      ),
    ]);
    add(
      "difcInfo",
      "DIFC Courts|محاكم مركز دبي المالي العالمي (DIFC)",
      [info],
      "difc",
    );
  } else if (a) {
    add(
      "rental",
      "Rental Dispute Settlement Committees|لجان فض المنازعات الإيجارية",
      [
        request(
          "Rent claim or eviction|مطالبة بالأجرة أو إخلاء",
          "FA",
          lookup("rental", 2),
          lookup("rental", 2, "appeal"),
        ),
      ],
    );
    add(
      "adgmInfo",
      "ADGM Courts|محاكم سوق أبوظبي العالمي (ADGM)",
      [info],
      "adCivil",
    );
  } else if (region === "ajman") {
    add(
      "rent",
      "Rental Disputes Centre — Ajman|مركز فض المنازعات الإيجارية — عجمان",
      [
        request(
          "Rental claim|دعوى إيجارية",
          "AR",
          lookup("rentAppeal", 0, "appeal"),
          lookup("rentAppeal", 5, "review"),
        ),
      ],
    );
  } else {
    add(
      "rental",
      s
        ? "Rental Disputes Centre — Sharjah|مركز فض المنازعات الإيجارية — الشارقة"
        : r
          ? "Rental Disputes Circuits — RAK Courts|دوائر المنازعات الإيجارية — محاكم رأس الخيمة"
          : (region === "uaq" ? "Tenancy" : "Rent") +
            " Disputes Committee — " +
            en +
            "|لجنة المنازعات الإيجارية — " +
            ar,
      [info],
    );
    if (federal) result[result.length - 1].url = "";
  }
  return result;
}
function byRegion(fn: (e: Emirate) => Court[]) {
  return Object.fromEntries(
    (Object.keys(emirates) as Emirate[]).map((e) => [e, fn(e)]),
  ) as Record<Emirate, Court[]>;
}
export const referenceCourts = byRegion(build);
export const popupCourts = byRegion((e) => {
  const original = courts[e],
    reference = referenceCourts[e];
  return [
    ...reference.map((c) => ({
      ...c,
      requests: [
        ...c.requests,
        ...(original.find((o) => o.id === c.id)?.requests ?? []),
      ],
    })),
    ...original.filter((o) => !reference.some((c) => o.id === c.id)),
  ];
});
