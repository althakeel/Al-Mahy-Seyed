import styles from "./Calculator.module.css";

export default function CalculatorInformation({
  locale,
}: {
  locale: string;
}) {
  const ar = locale === "ar";

  const stages = [
    {
      number: "01",
      title: ar ? "المحكمة الابتدائية" : "First Instance",
      description: ar
        ? "رفع دعوى جديدة أمام المحكمة المختصة."
        : "Register a new claim before the competent court.",
    },
    {
      number: "02",
      title: ar ? "الاستئناف" : "Appeal",
      description: ar
        ? "الطعن في الحكم وفقاً للشروط القانونية."
        : "Challenge a judgment, subject to applicable legal requirements.",
    },
    {
      number: "03",
      title: ar ? "التمييز" : "Cassation",
      description: ar
        ? "الطعن في الحكم لأسباب قانونية وفقاً للشروط المقررة."
        : "Challenge a judgment on legal grounds where permitted.",
    },
    {
      number: "04",
      title: ar ? "التنفيذ" : "Execution",
      description: ar
        ? "تنفيذ الأحكام والسندات التنفيذية."
        : "Enforce judgments and other enforceable instruments.",
    },
  ];

  const laws = [
    {
      title: ar ? "القانون رقم (21) لسنة 2015" : "Dubai Law No. 21 of 2015",
      description: ar
        ? "بشأن الرسوم القضائية في محاكم دبي"
        : "Concerning judicial fees of Dubai Courts",
      url: "https://dlp.dubai.gov.ae/Legislation%20Ar%20Reference/2015/قانون%20رقم%20(21)%20لسنة%202015.html",
    },
    {
      title: ar ? "القانون رقم (2) لسنة 2019" : "Dubai Law No. 2 of 2019",
      description: ar ? "التشريعات المعدلة" : "Amending legislation",
      url: "https://dlp.dubai.gov.ae/Legislation%20Ar%20Reference/2019/قانون%20رقم%20(2)%20لسنة%202019.html",
    },
    {
      title: ar ? "القانون رقم (7) لسنة 2020" : "Dubai Law No. 7 of 2020",
      description: ar
        ? "تعديل قانون الرسوم القضائية"
        : "Amendments to the judicial fees law",
      url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Law%20No.%20(7)%20of%202020%20Amending%20Law%20No.%20(21)%20of%202015%20Concerning%20Judicial%20Fees%20of%20the%20Dubai%20Courts.html",
    },
    {
      title: ar ? "القانون رقم (9) لسنة 2025" : "Dubai Law No. 9 of 2025",
      description: ar
        ? "تعديل قانون تنظيم أعمال الصلح في إمارة دبي"
        : "Amendments concerning conciliation in Dubai",
      url: "https://dlp.dubai.gov.ae/Legislation%20Ar%20Reference/2025/قانون%20رقم%20(9)%20لسنة%202025%20بتعديل%20قانون%20تنظيم%20أعمال%20الصلح%20في%20إمارة%20دبي.html",
    },
  ];

  const faqs = ar
    ? [
        {
          q: "ما المقصود بقيمة المطالبة المالية؟",
          a: "هي قيمة المبلغ المالي الذي تطلب الحكم به أمام المحكمة. وقد تختلف القيمة المعتمدة لحساب الرسوم حسب نوع الدعوى ومرحلتها.",
        },
        {
          q: "كيف يتم حساب الرسوم القضائية؟",
          a: "تختلف الرسوم حسب نوع الدعوى ومرحلتها وقيمتها. وقد تكون الرسوم ثابتة أو نسبة مئوية تخضع لحدود مقررة قانوناً.",
        },
        {
          q: "ما الفرق بين الرسم القضائي والأمانة؟",
          a: "الرسم القضائي هو رسم مقرر للإجراء القضائي، أما الأمانة فهي مبلغ يودع وفقاً للإجراء والقواعد المطبقة عليه.",
        },
        {
          q: "هل توجد إعفاءات من الرسوم القضائية؟",
          a: "قد تستفيد بعض الدعاوى أو الأطراف من إعفاءات وفقاً للشروط القانونية. يجب التحقق من استحقاق الإعفاء لكل حالة.",
        },
        {
          q: "هل تشمل الحاسبة أتعاب المحاماة والخبرة؟",
          a: "لا تشمل تقديرات الرسوم القضائية أتعاب المحاماة أو الخبرة أو الترجمة ما لم يتم إدراجها بصورة منفصلة.",
        },
        {
          q: "هل تشمل الحاسبة جميع محاكم الإمارات؟",
          a: "تقتصر هذه الحاسبة على محاكم دبي المحلية ولا تشمل محاكم مركز دبي المالي العالمي أو محاكم الإمارات الأخرى.",
        },
      ]
    : [
        {
          q: "What is a claim amount?",
          a: "It is the monetary amount you are asking the court to award. The value used to calculate fees may differ depending on the proceeding and judicial stage.",
        },
        {
          q: "How are Dubai Courts fees calculated?",
          a: "Fees depend on the type, value and stage of the proceeding. They may be fixed amounts or percentages subject to statutory minimum and maximum limits.",
        },
        {
          q: "What is the difference between a judicial fee and a deposit?",
          a: "A judicial fee is a charge for a court procedure. A deposit is an amount lodged under the applicable procedural rules and may be treated differently from the judicial fee.",
        },
        {
          q: "Are there exemptions from judicial fees?",
          a: "Certain proceedings or parties may qualify for exemptions under applicable legislation. Eligibility must be assessed for each case.",
        },
        {
          q: "Are lawyer, expert and translation fees included?",
          a: "These are separate litigation expenses and are not included in the judicial fee estimate unless separately identified.",
        },
        {
          q: "Does this calculator cover all UAE courts?",
          a: "No. This calculator is limited to Dubai onshore Courts. It excludes DIFC Courts and courts in other Emirates.",
        },
      ];

  return (
    <div className={styles.information}>
      <aside className={styles.importantNotice}>
        <strong>
          {ar ? "معلومات مهمة" : "Important information"}
        </strong>
        <p>
          {ar
            ? "النتائج تقديرية وتخضع للتقييم النهائي لمحاكم دبي. قد تؤثر الإعفاءات والطلبات الإضافية والإجراءات الخاصة على الرسوم المستحقة."
            : "Results are preliminary estimates and remain subject to final assessment by Dubai Courts. Exemptions, additional applications and special proceedings may affect the fees payable."}
        </p>
      </aside>

      
          <details className={styles.supportingAccordion}>
            <summary>
              {locale === "ar"
                ? "??? ????? ???????"
                : "Understanding the judicial process"}
            </summary>
            <section className={styles.informationSection}>
        <h2>
          {ar
            ? "مراحل الإجراءات القضائية"
            : "Understanding the judicial process"}
        </h2>

        <div className={styles.stageGrid}>
          {stages.map((stage) => (
            <article key={stage.number} className={styles.stageCard}>
              <span>{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
      </section>
          </details>
        

      
          <details className={styles.supportingAccordion}>
            <summary>
              {locale === "ar"
                ? "????????? ???????? ?????????"
                : "Legal references and calculation rules"}
            </summary>
            <section className={styles.informationSection}>
        <h2>
          {ar
            ? "التشريعات والمراجع القانونية"
            : "Legislation and legal references"}
        </h2>

        <p className={styles.sectionDescription}>
          {ar
            ? "راجع التشريعات الرسمية ذات الصلة. تختلف الأحكام المطبقة حسب نوع الإجراء."
            : "Consult the relevant official legislation. Applicable provisions depend on the specific proceeding."}
        </p>

        <div className={styles.lawList}>
          {laws.map((law) => (
            <a
              key={law.title}
              href={law.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.lawItem}
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7" />
              </svg>

              <div>
                <strong>{law.title}</strong>
                <p>{law.description}</p>
              </div>

              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
          </details>
        

      <section className={styles.informationSection}>
        <h2>
          {ar ? "الأسئلة الشائعة" : "Frequently asked questions"}
        </h2>

        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <details key={faq.q} className={styles.faqItem}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}