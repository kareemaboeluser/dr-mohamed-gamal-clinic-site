import React, { useEffect } from 'react';
import theatre from './assets/theatre.jpg';

const OPS = [
  { n: '01', ar: 'استئصال الغدة الدرقية', site: 'الرقبة', lat: 'THYROID' },
  { n: '02', ar: 'أورام الثدي', site: 'الثدي', lat: 'BREAST' },
  { n: '03', ar: 'المرارة بالمنظار', site: 'أعلى البطن، يمينًا', lat: 'LAPAROSCOPIC CHOLECYSTECTOMY' },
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
        {/* head + neck */}
        <ellipse cx="220" cy="62" rx="40" ry="50" />
        <path d="M198 100 L198 136 Q198 146 190 149 L250 149 Q242 146 242 136 L242 100 Z" />
        {/* torso */}
        <path d="M198 142 C198 150 170 154 148 162 C120 172 104 190 100 216 C96 244 104 282 110 320 C116 360 120 392 124 424 L130 462 C160 486 190 498 220 500 C250 498 280 486 310 462 L316 424 C320 392 324 360 330 320 C336 282 344 244 340 216 C336 190 320 172 292 162 C270 154 242 150 242 142 Z" />
        {/* upper arms, fading */}
        <path className="g-fig-arm" d="M150 166 C122 184 110 222 106 264" />
        <path className="g-fig-arm" d="M290 166 C318 184 330 222 334 264" />
      </g>

      <g className="g-organ">
        {/* thyroid */}
        <ellipse cx="209" cy="127" rx="9" ry="15" />
        <ellipse cx="231" cy="127" rx="9" ry="15" />
        <rect x="209" y="124" width="22" height="7" />
        {/* breasts */}
        <circle cx="190" cy="224" r="36" />
        <circle cx="282" cy="224" r="36" />
        {/* stomach */}
        <path d="M256 252 C274 250 284 264 282 281 C280 297 267 305 253 300 C243 296 241 286 246 280" />
        {/* colon frame */}
        <path d="M168 306 L168 252 L268 248 L268 306" />
        {/* gallbladder */}
        <path d="M186 258 C194 262 194 276 186 282 C180 277 180 263 186 258 Z" />
        {/* appendix */}
        <path d="M186 404 C192 412 190 422 184 428" />
        {/* pelvic base */}
        <path className="g-organ-thin" d="M168 470 C186 484 204 490 220 490 C236 490 254 484 272 470" />
      </g>

      <g className="g-lead">
        <path d="M252 114 L224 126" />
        <path d="M318 214 L296 221" />
        <path d="M152 302 L182 274" />
        <path d="M150 446 L182 418" />
        <path d="M170 74 L190 92" />
        <path d="M220 528 L220 502" />
        <path d="M300 332 L272 286" />
      </g>

      <g className="g-mark">
        {[
          [1, 262, 108],
          [2, 322, 212],
          [3, 142, 306],
          [4, 142, 452],
          [5, 160, 68],
          [6, 220, 540],
          [7, 306, 338],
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
