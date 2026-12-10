import React, { useEffect, useState } from 'react';
import { ChevronDown, FileText, MessageCircle, ShieldCheck, Timer, Zap } from 'lucide-react';
import { WHATSAPP_DISPLAY, waLink } from '../config';
import { trackEvent } from '../lib/analytics';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  CRO_CHECKPOINTS,
  CRO_GUARANTEE,
  CRO_META,
  CRO_METHOD_NAME,
  CRO_PRICE_SAR,
  CRO_QUICK_HOURS,
  CRO_REPORT_DAYS,
  CRO_SAMPLE_REPORT_URL,
  CRO_WA_ORDER,
  CRO_WA_SAMPLE,
} from '../croConfig';

const BTN =
  'inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F4511E] px-7 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/20 transition-colors hover:bg-[#D9420F] focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 active:bg-[#C23A0C]';

const PROBLEMS = [
  'تدفع على الإعلانات، والمبيعات واقفة.',
  'تجيك زيارات، بس ما تعرف وين يطلع الزبون من الرحلة.',
  'كل واحد تسأله يعطيك رأي مختلف: غيّر القالب، غيّر السعر، غيّر الألوان.',
  'تحس إن في شي غلط، بس ما تعرف وش هو ولا من وين تبدأ.',
];

const COVERS = ['الرئيسية', 'التصنيفات', 'صفحة المنتج', 'السلة', 'الدفع'];

const DELIVERABLES = [
  'تقرير عربي واضح، مرتب حسب الأثر: عالي، وسط، منخفض.',
  'لقطات شاشة من متجرك أنت مع كل ملاحظة.',
  'أولويات أول ٥ إصلاحات: وش تبدأ فيه أول.',
  'فيديو قصير يشرح لك التقرير.',
];

const SAMPLE_FINDINGS = [
  { level: 'عالي', text: 'زر الإضافة للسلة بعيد عن الشاشة الأولى في الجوال.', cls: 'bg-slate-900 text-white' },
  { level: 'عالي', text: 'تكلفة وخيارات الشحن ما تظهر إلا في آخر خطوة.', cls: 'bg-slate-900 text-white' },
  { level: 'وسط', text: 'صور المنتج بدون صورة استخدام أو مقاس.', cls: 'bg-slate-300 text-slate-900' },
  { level: 'منخفض', text: 'نص زر الدفع يحتاج يكون أوضح.', cls: 'bg-slate-100 text-slate-700' },
];

const STEPS = [
  { title: 'ترسل رابط متجرك', text: 'على واتساب، وبس.' },
  { title: 'تجاوب ٣ أسئلة قصيرة', text: 'تاخذ منك دقيقتين.' },
  { title: 'تستلم التقرير', text: 'والباقي علينا.' },
];

const FAQ = [
  {
    q: 'هل تعدّلون على المتجر؟',
    a: 'لا. التدقيق توصيات فقط، وأنت أو مطوّرك تنفذون. ما نحتاج صلاحية تعديل على متجرك.',
  },
  {
    q: 'هل ينفع لمتجر جديد؟',
    a: 'ينفع، بس يكون أقوى لما يكون عندك زيارات، لأن الملاحظات تتأكد من سلوك الزوار. في المتجر الجديد نركز على الأساسيات: الثقة، صفحة المنتج، والدفع.',
  },
  {
    q: 'كم ياخذ؟',
    a: `أول ٣ ملاحظات سريعة خلال ${CRO_QUICK_HOURS} ساعة من استلام رابط المتجر، والتقرير الكامل خلال ${CRO_REPORT_DAYS} أيام عمل.`,
  },
  {
    q: 'كيف أستلم التقرير؟',
    a: 'على واتساب: رابط للتقرير مع الفيديو القصير اللي يشرحه. التواصل كله كتابة، بدون اجتماعات.',
  },
  {
    q: 'هل تضمنون زيادة المبيعات؟',
    a: 'ما نقدر نضمن رقم مبيعات، لأن النتيجة تعتمد على تنفيذ التوصيات والمنتج والسوق. اللي نضمنه إنك تطلع بخطة واضحة، ولو ما لقينا لك ٥ فرص تحسين واضحة ترجع لك فلوسك.',
  },
];

const Section: React.FC<{ id?: string; children: React.ReactNode; tone?: 'plain' | 'soft' }> = ({
  id,
  children,
  tone = 'plain',
}) => (
  <section id={id} className={`px-5 py-14 sm:py-20 ${tone === 'soft' ? 'bg-slate-50' : 'bg-white'}`}>
    <div className="mx-auto w-full max-w-3xl">{children}</div>
  </section>
);

const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="mb-6 font-heading text-2xl font-bold leading-[1.35] text-slate-950 text-balance sm:text-3xl">
    {children}
  </h2>
);

export const CroPage: React.FC = () => {
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    document.title = CRO_META.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', CRO_META.description);
    window.scrollTo(0, 0);
    const onScroll = () => setShowSticky(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const order = waLink(CRO_WA_ORDER);
  const onOrder = () => trackEvent('cro_order_click', 'lead');
  const sampleHref = CRO_SAMPLE_REPORT_URL || waLink(CRO_WA_SAMPLE);

  return (
    <div dir="rtl" className="min-h-screen bg-white pb-24 font-sans text-slate-900 antialiased sm:pb-0">
      {/* 1. Hero */}
      <header className="px-5 pb-14 pt-12 sm:pb-20 sm:pt-20">
        <div className="mx-auto w-full max-w-3xl">
          <h1 className="font-heading text-[clamp(1.9rem,6.4vw,3.4rem)] font-bold leading-[1.3] text-slate-950 text-balance">
            اعرف بالضبط وين يخسر متجرك مبيعات كل شهر، وش تصلّح أول
          </h1>
          <p className="mt-6 text-lg leading-9 text-slate-600 sm:text-xl">
            تدقيق CRO كامل لمتجرك، بتقرير عربي واضح مرتب حسب الأثر، بدون ما تغيّر سطر كود واحد.
          </p>
          <div className="mt-9">
            <a href={order} target="_blank" rel="noopener noreferrer" onClick={onOrder} className={`${BTN} w-full sm:w-auto`}>
              <WhatsAppIcon className="h-5 w-5" />
              اطلب التدقيق
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            أول ٣ ملاحظات خلال {CRO_QUICK_HOURS} ساعة · التقرير الكامل خلال {CRO_REPORT_DAYS} أيام عمل
          </p>
        </div>
      </header>

      {/* 2. Problem */}
      <Section tone="soft">
        <H2>تعرف هالحالة؟</H2>
        <ul className="space-y-4">
          {PROBLEMS.map((p) => (
            <li key={p} className="flex items-start gap-3 text-lg leading-8 text-slate-800">
              <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-slate-900" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. What you get */}
      <Section>
        <H2>وش تاخذ بالضبط</H2>
        <p className="mb-5 text-base leading-8 text-slate-600">التقرير يغطي رحلة الزبون كاملة:</p>
        <div className="mb-8 flex flex-wrap gap-2.5">
          {COVERS.map((c) => (
            <span key={c} className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-800">
              {c}
            </span>
          ))}
        </div>
        <ul className="mb-10 space-y-4">
          {DELIVERABLES.map((d) => (
            <li key={d} className="flex items-start gap-3 text-lg leading-8 text-slate-800">
              <FileText className="mt-1.5 h-5 w-5 shrink-0 text-slate-400" />
              {d}
            </li>
          ))}
        </ul>

        {/* Illustrative report preview */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
            <span className="font-heading text-sm font-bold text-slate-900">شكل الملاحظات في التقرير</span>
            <span className="text-xs text-slate-500">مثال توضيحي</span>
          </div>
          <ul className="divide-y divide-slate-100">
            {SAMPLE_FINDINGS.map((f) => (
              <li key={f.text} className="flex items-start gap-3 px-5 py-4">
                <span className={`mt-0.5 shrink-0 rounded-md px-2.5 py-1 text-xs font-bold ${f.cls}`}>{f.level}</span>
                <span className="text-[15px] leading-7 text-slate-700">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4. Trust */}
      <Section tone="soft">
        <H2>ليش تقدر تعتمد على التقرير</H2>
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="mb-2 font-heading text-lg font-bold text-slate-950">
              {CRO_METHOD_NAME}
              {CRO_CHECKPOINTS ? ` (${CRO_CHECKPOINTS} نقطة فحص)` : ''}
            </h3>
            <p className="text-base leading-8 text-slate-600">
              نفحص متجرك بنفس الترتيب اللي يمشي فيه الزبون، من أول صفحة لين الدفع، وكل ملاحظة نصنّفها حسب أثرها على المبيعات.
            </p>
            <a
              href={sampleHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('cro_sample_click', 'contact')}
              className="mt-4 inline-flex items-center gap-2 text-base font-bold text-slate-900 underline decoration-slate-300 underline-offset-8 hover:decoration-slate-900"
            >
              <FileText className="h-5 w-5" />
              {CRO_SAMPLE_REPORT_URL ? 'حمّل نموذج تقرير' : 'اطلب نموذج تقرير'}
            </a>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border-2 border-slate-900 bg-white p-6">
            <ShieldCheck className="mt-1 h-7 w-7 shrink-0 text-slate-900" />
            <div>
              <h3 className="mb-1 font-heading text-lg font-bold text-slate-950">الضمان</h3>
              <p className="text-lg leading-8 text-slate-800">{CRO_GUARANTEE}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* 5. Speed */}
      <Section>
        <H2>بدون انتظار</H2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6">
            <Zap className="mb-3 h-6 w-6 text-slate-400" />
            <p className="font-heading text-4xl font-bold text-slate-950">{CRO_QUICK_HOURS} ساعة</p>
            <p className="mt-2 text-base leading-7 text-slate-600">
              أول ٣ ملاحظات سريعة توصلك من استلام رابط متجرك.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <Timer className="mb-3 h-6 w-6 text-slate-400" />
            <p className="font-heading text-4xl font-bold text-slate-950">{CRO_REPORT_DAYS} أيام عمل</p>
            <p className="mt-2 text-base leading-7 text-slate-600">التقرير الكامل جاهز عندك.</p>
          </div>
        </div>
      </Section>

      {/* 6. Zero effort */}
      <Section tone="soft">
        <H2>صفر جهد منك</H2>
        <ol className="mb-6 space-y-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 font-heading text-base font-bold text-white">
                {['١', '٢', '٣'][i]}
              </span>
              <div>
                <p className="font-heading text-lg font-bold text-slate-950">{s.title}</p>
                <p className="text-sm text-slate-500">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="flex items-start gap-3 text-base leading-8 text-slate-700">
          <MessageCircle className="mt-1.5 h-5 w-5 shrink-0 text-slate-400" />
          لا اجتماعات ولا تعقيد. التواصل كله كتابة عبر واتساب.
        </p>
      </Section>

      {/* 7. Package + price */}
      <Section id="package">
        <H2>باقة وحدة. بدون خيارات.</H2>
        <div className="rounded-3xl border-2 border-slate-900 bg-white p-7 shadow-sm sm:p-9">
          <h3 className="font-heading text-2xl font-bold text-slate-950">تدقيق CRO الكامل</h3>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-heading text-5xl font-bold text-slate-950">{CRO_PRICE_SAR}</span>
            <span className="text-xl font-bold text-slate-800">ريال</span>
            <span className="text-base text-slate-500">· تدفعها مرة وحدة، بدون اشتراكات</span>
          </p>
          <ul className="mt-6 space-y-3 text-base leading-8 text-slate-700">
            {[
              ...DELIVERABLES,
              `أول ٣ ملاحظات خلال ${CRO_QUICK_HOURS} ساعة، والتقرير الكامل خلال ${CRO_REPORT_DAYS} أيام عمل.`,
              CRO_GUARANTEE,
            ].map((it) => (
              <li key={it} className="flex items-start gap-3">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" aria-hidden="true" />
                {it}
              </li>
            ))}
          </ul>
          <a href={order} target="_blank" rel="noopener noreferrer" onClick={onOrder} className={`${BTN} mt-8 w-full`}>
            <WhatsAppIcon className="h-5 w-5" />
            اطلب التدقيق
          </a>
        </div>
      </Section>

      {/* 8. FAQ */}
      <Section tone="soft">
        <H2>أسئلة شائعة</H2>
        <div className="space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-heading text-base font-bold text-slate-950 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-base leading-8 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <footer className="px-5 py-10 text-center text-sm text-slate-500">
        للتواصل: واتساب <span dir="ltr" className="font-semibold text-slate-700">{WHATSAPP_DISPLAY}</span>
      </footer>

      {/* Sticky order button (mobile) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-300 sm:hidden ${
          showSticky ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <a href={order} target="_blank" rel="noopener noreferrer" onClick={onOrder} className={`${BTN} w-full py-3.5`}>
          <WhatsAppIcon className="h-5 w-5" />
          اطلب التدقيق
        </a>
      </div>
    </div>
  );
};
