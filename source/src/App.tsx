import React, { useEffect } from 'react';
import theatre from './assets/theatre.jpg';

const OPS = [
  { n: '01', ar: 'استئصال الغدة الدرقية', site: 'الرقبة', lat: 'THYROID' },
  { n: '02', ar: 'أورام الثدي', site: 'الثدي', lat: 'BREAST' },
  { n: '03', ar: 'المرارة بالمنظار', site: 'أعلى البطن، يمينًا', lat: 'LAP. CHOLECYSTECTOMY' },
  { n: '04', ar: 'الزائدة الدودية', site: 'أسفل البطن، يمينًا', lat: 'APPENDIX' },
  { n: '05', ar: 'الغدة اللعابية', site: 'زاوية الفك', lat: 'SALIVARY' },
  { n: '06', ar: 'البواسير الشرجية', site: 'منطقة الشرج', lat: 'HEMORRHOIDS' },
  { n: '07', ar: 'أورام المعدة والقولون', site: 'البطن', lat: 'GI ONCOLOGY' },
];

const QUALS = [
  { t: 'دكتوراة الجراحة العامة', s: 'جامعة عين شمس' },
  { t: 'استشاري الجراحة العامة والمناظير والأورام', s: 'التخصص الحالي' },
  { t: 'مدرس الجراحة العامة', s: 'كلية طب جامعة حلوان' },
];

function Plate() {
  return (
    <svg className="g-plate-svg" viewBox="0 0 440 600" role="img" aria-labelledby="plate-t plate-d">
      <title id="plate-t">رسم تخطيطي لمواضع العمليات السبع</title>
      <desc id="plate-d">
        رسم مبسط لمنطقة الرقبة والصدر والبطن، عليه سبع علامات مرقمة: الغدة الدرقية في الرقبة، الثدي،
        المرارة أعلى البطن يمينًا، الزائدة أسفل البطن يمينًا، الغدة اللعابية عند زاوية الفك، منطقة
        الشرج، والمعدة والقولون.
      </desc>

      <g className="g-fig">
        {/* head */}
        <path className="g-solid" d="M220 14 C247 14 263 34 263 60 C263 80 256 93 247 100 L247 106 L193 106 L193 100 C184 93 177 80 177 60 C177 34 193 14 220 14 Z" />
        {/* neck */}
        <path className="g-line" d="M199 104 L198 152 M241 104 L242 152" />
        {/* torso */}
        <path className="g-solid" d="M198 150 C186 156 172 160 160 166 C136 176 120 194 116 220 C112 246 118 282 124 320 C130 358 134 392 138 424 L142 458 C168 482 194 494 220 496 C246 494 272 482 298 458 L302 424 C306 392 310 358 316 320 C322 282 328 246 324 220 C320 194 304 176 280 166 C268 160 254 156 242 150 Z" />
        {/* clavicles, sternum, hip crease */}
        <path className="g-soft" d="M197 159 C184 165 170 169 158 175" />
        <path className="g-soft" d="M243 159 C256 165 270 169 282 175" />
        <path className="g-soft" d="M220 172 L220 246" />
        <path className="g-soft" d="M150 452 C170 470 196 478 220 478 C244 478 270 470 290 452" />
      </g>

      <g className="g-organ">
        {/* thyroid */}
        <ellipse cx="208" cy="128" rx="8" ry="13" />
        <ellipse cx="232" cy="128" rx="8" ry="13" />
        <path d="M208 126 L232 126" />
        {/* breasts */}
        <circle cx="186" cy="224" r="34" />
        <circle cx="254" cy="224" r="34" />
        {/* stomach */}
        <path d="M252 254 C270 252 280 266 278 282 C276 298 263 306 250 301 C240 297 238 287 243 281" />
        {/* colon frame */}
        <path d="M170 306 L170 252 L272 248 L272 306" />
        {/* gallbladder */}
        <path d="M188 258 C196 262 196 276 188 282 C182 277 182 263 188 258 Z" />
        {/* appendix */}
        <path d="M184 404 C190 412 188 422 182 428" />
      </g>

      <g className="g-lead">
        <path d="M258 114 L238 126" />
        <path d="M288 206 L260 217" />
        <path d="M158 296 L184 268" />
        <path d="M156 444 L180 418" />
        <path d="M172 78 L190 94" />
        <path d="M220 524 L220 498" />
        <path d="M292 322 L270 288" />
      </g>

      <g className="g-mark">
        {[
          [1, 268, 108],
          [2, 296, 200],
          [3, 146, 302],
          [4, 144, 450],
          [5, 160, 70],
          [6, 220, 540],
          [7, 300, 330],
        ].map(([n, x, y]) => (
          <g key={String(n)}>
            <circle className="g-mark-ring" cx={x} cy={y} r="17" />
            <circle className="g-mark-dot" cx={x} cy={y} r="12.5" />
            <text className="g-mark-n" x={x} y={y + 4} textAnchor="middle">
              {n}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function App() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('g-js');
    const els = Array.from(document.querySelectorAll('.g-rv'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('g-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('g-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="g" dir="rtl" lang="ar">
      <a className="g-skip" href="#ops">
        تخطَّ إلى قائمة العمليات
      </a>

      <header className="g-bar">
        <div className="g-bar-in">
          <span className="g-bar-name">د. محمد جمال</span>
          <span className="g-bar-mid">جراحة عامة · مناظير · أورام</span>
          <span className="g-bar-end">مدرس الجراحة العامة — كلية طب جامعة حلوان</span>
        </div>
      </header>

      <main>
        <section className="g-hero">
          <div className="g-hero-in">
            <div className="g-hero-txt">
              <p className="g-kick">سبع عمليات منشورة</p>
              <h1 className="g-h1">
                جراحة عامة
                <span>ومناظير وأورام</span>
              </h1>
              <p className="g-stand">
                استئصال الغدة الدرقية، وأورام الثدي، والمرارة بالمنظار، والزائدة الدودية، والغدة
                اللعابية، والبواسير الشرجية، وأورام المعدة والقولون.
              </p>
              <p className="g-stand-2">
                استشاري الجراحة العامة والمناظير والأورام، ومدرس الجراحة العامة بكلية طب جامعة
                حلوان، ودكتوراة الجراحة العامة من جامعة عين شمس.
              </p>
            </div>

            <figure className="g-plate">
              <Plate />
              <figcaption className="g-plate-cap">
                رسم تخطيطي لمواضع العمليات السبع — ليس صورة تشخيصية.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="g-ops" id="ops">
          <div className="g-ops-in">
            <div className="g-ops-head g-rv">
              <h2 className="g-h2">قائمة العمليات</h2>
              <p className="g-ops-note">الأرقام على الرسم تقابل الأرقام في القائمة.</p>
            </div>

            <ol className="g-list">
              {OPS.map((o) => (
                <li className="g-row g-rv" key={o.n}>
                  <span className="g-row-n">{o.n}</span>
                  <span className="g-row-ar">{o.ar}</span>
                  <span className="g-row-site">{o.site}</span>
                  <span className="g-row-lat">{o.lat}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="g-band">
          <img
            className="g-band-img"
            src={theatre}
            alt="غرفة عمليات مجهزة بمنظار جراحي: طاولة عمليات، وبرج المنظار بشاشته، وإضاءة العمليات."
            width={1920}
            height={760}
            loading="lazy"
          />
          <div className="g-band-in">
            <p className="g-band-cap">
              غرفة عمليات مجهزة بمنظار — صورة توضيحية من ويكيميديا كومنز، رخصة CC BY-SA 3.0، وليست
              من عيادة الطبيب.
            </p>
          </div>
        </section>

        <section className="g-two">
          <div className="g-two-in">
            <div className="g-col g-rv">
              <h2 className="g-h3">المؤهلات والمناصب</h2>
              <dl className="g-quals">
                {QUALS.map((q) => (
                  <div className="g-qual" key={q.t}>
                    <dt>{q.t}</dt>
                    <dd>{q.s}</dd>
                  </div>
                ))}
              </dl>
              <p className="g-fine">كما وردت في الموقع القديم للعيادة.</p>
            </div>

            <div className="g-col g-rv">
              <h2 className="g-h3">العنوان والمواعيد والتواصل</h2>
              <dl className="g-contact">
                <div className="g-crow">
                  <dt>العنوان</dt>
                  <dd className="g-none">لم يُنشر على الموقع القديم</dd>
                </div>
                <div className="g-crow">
                  <dt>المواعيد</dt>
                  <dd className="g-none">لم تُنشر على الموقع القديم</dd>
                </div>
                <div className="g-crow">
                  <dt>رقم التواصل</dt>
                  <dd className="g-none">لم يُنشر على الموقع القديم</dd>
                </div>
              </dl>
              <p className="g-fine">
                الموقع القديم للعيادة لم يعد يعمل، ولم تُنشر هذه البيانات في مصدر رسمي عنها. تُضاف
                عند التسليم.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="g-foot">
        <div className="g-foot-in">
          <p className="g-foot-name">د. محمد جمال — جراحة عامة ومناظير وأورام</p>
          <p className="g-foot-line">
            تصميم عرض غير رسمي. البيانات من الموقع القديم للعيادة، وصورة غرفة العمليات من ويكيميديا
            كومنز برخصة CC BY-SA 3.0.
          </p>
        </div>
      </footer>
    </div>
  );
}
