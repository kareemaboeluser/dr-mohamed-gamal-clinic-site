import React, { useEffect } from 'react';
import theatre from './assets/theatre.jpg';

const OPS = [
  { n: '01', ar: 'استئصال الغدة الدرقية', site: 'الرقبة', lat: 'THYROID' },
  { n: '02', ar: 'أورام الثدي', site: 'الثدي', lat: 'BREAST' },
  { n: '03', ar: 'المرارة بالمنظار', site: 'أعلى البطن، يمينًا', lat: 'LAPAROSCOPIC CHOLECYSTECTOMY' },
  { n: '04', ar: 'الزائدة الدودية', site: 'أسفل البطن، يمينًا', lat: 'APPENDIX' },
  { n: '05', ar: 'الغدة اللعابية', site: 'زاوية الفك', lat: 'SALIVARY' },
  { n: '06', ar: 'البواسير الشرجية', site: 'منطقة الشرج', lat: 'HEMORRHOIDS' },
  { n: '07', ar: 'أورام المعدة والقولون', site: 'البطن', lat: 'GASTROINTESTINAL ONCOLOGY' },
];

const QUALS = [
  { t: 'دكتوراة الجراحة العامة', s: 'جامعة عين شمس' },
  { t: 'استشاري الجراحة العامة والمناظير والأورام', s: 'التخصص' },
  { t: 'مدرس الجراحة العامة', s: 'كلية طب جامعة حلوان' },
];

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
            <p className="g-kick">سبع عمليات منشورة</p>
            <h1 className="g-h1">
              جراحة عامة
              <span>ومناظير وأورام</span>
            </h1>
            <div className="g-hero-low">
              <p className="g-stand">
                استئصال الغدة الدرقية، وأورام الثدي، والمرارة بالمنظار، والزائدة الدودية، والغدة
                اللعابية، والبواسير الشرجية، وأورام المعدة والقولون.
              </p>
              <p className="g-stand-2">
                استشاري الجراحة العامة والمناظير والأورام، ومدرس الجراحة العامة بكلية طب جامعة
                حلوان، ودكتوراة الجراحة العامة من جامعة عين شمس.
              </p>
            </div>
          </div>
        </section>

        <section className="g-ops" id="ops">
          <div className="g-ops-in">
            <div className="g-ops-head g-rv">
              <h2 className="g-h2">قائمة العمليات</h2>
              <p className="g-ops-note">سبع عمليات، كما وردت في الموقع القديم للعيادة.</p>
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
            alt="غرفة عمليات فارغة: طاولة عمليات ممددة، مصباح عمليات معلق، أسطوانات غاز على اليمين، جدران مبلطة، ونافذة تطل على مبنى مجاور."
            width={1920}
            height={760}
            loading="lazy"
          />
          <div className="g-band-in">
            <p className="g-band-cap">
              غرفة عمليات في مستشفى ساهلجرينسكا، جوتنبرج، ١٩٥٩ — ملكية عامة، من مقتنيات متحف تاريخ
              الطب بجوتنبرج عبر ويكيميديا كومنز. ليست غرفة عمليات الطبيب.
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
            تصميم عرض غير رسمي. البيانات من الموقع القديم للعيادة، وصورة غرفة العمليات ملكية عامة
            من ويكيميديا كومنز.
          </p>
        </div>
      </footer>
    </div>
  );
}
