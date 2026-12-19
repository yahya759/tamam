import React, { useEffect, useState } from 'react';
import {
  ArrowLeft, Check, ChevronDown, Clock, FileText, HelpCircle, Image as ImageIcon, Layers,
  ListChecks, Megaphone, MessagesSquare, Route, ShieldCheck, Target, Video, Zap,
} from 'lucide-react';
import { WHATSAPP_DISPLAY, waLink } from '../config';
import { trackEvent } from '../lib/analytics';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  CRO_CHECKPOINTS, CRO_GUARANTEE, CRO_META, CRO_METHOD_NAME, CRO_PRICE_SAR, CRO_QUICK_HOURS,
  CRO_REPORT_DAYS, CRO_SAMPLE_REPORT_URL, CRO_WA_ORDER, CRO_WA_SAMPLE,
} from './../croConfig';

/* ---------- content ---------- */

const PROBLEMS = [
  { icon: Megaphone, title: 'تدفع على الإعلانات والمبيعات واقفة', text: 'الزيارات تجي، والطلبات ما تتحرك.' },
  { icon: Route, title: 'ما تعرف وين يطلع الزبون', text: 'في أي خطوة من الرحلة يترك متجرك.' },
  { icon: MessagesSquare, title: 'كل واحد يعطيك رأي مختلف', text: 'غيّر القالب، غيّر السعر، غيّر الألوان… وكلها تخمين.' },
  { icon: HelpCircle, title: 'تحس إن في غلط، وما تعرف وش هو', text: 'ولا من وين تبدأ.' },
];

const JOURNEY = ['الرئيسية', 'التصنيفات', 'صفحة المنتج', 'السلة', 'الدفع'];

const DELIVERABLES = [
  { icon: ListChecks, title: 'تقرير مرتب حسب الأثر', text: 'عربي وواضح: عالي، وسط، منخفض. تعرف أي ملاحظة تفرق وأي وحدة تنتظر.' },
  { icon: ImageIcon, title: 'لقطات من متجرك أنت', text: 'كل ملاحظة معها لقطة شاشة من متجرك، مو أمثلة عامة.' },
  { icon: Target, title: 'أول ٥ إصلاحات', text: 'قائمة قصيرة تقول لك بالضبط وش تبدأ فيه أول.' },
  { icon: Video, title: 'فيديو يشرح التقرير', text: 'فيديو قصير يمشّيك على التقرير، فما تحتاج تخمّن.' },
];

const FINDINGS = [
  { level: 'عالي', text: 'زر الإضافة للسلة بعيد عن الشاشة الأولى في الجوال.', cls: 'bg-rose-50 text-rose-700 ring-rose-200' },
  { level: 'عالي', text: 'تكلفة وخيارات الشحن ما تظهر إلا في آخر خطوة.', cls: 'bg-rose-50 text-rose-700 ring-rose-200' },
  { level: 'وسط', text: 'صور المنتج بدون صورة استخدام أو مقاس.', cls: 'bg-amber-50 text-amber-700 ring-amber-200' },
  { level: 'منخفض', text: 'نص زر الدفع يحتاج يكون أوضح.', cls: 'bg-slate-100 text-slate-600 ring-slate-200' },
];

const STEPS = [
  { title: 'ترسل رابط متجرك', text: 'على واتساب، وبس.' },
  { title: 'تجاوب ٣ أسئلة قصيرة', text: 'تاخذ منك دقيقتين.' },
  { title: 'تستلم التقرير', text: 'والباقي علينا.' },
];

const PACKAGE_FEATURES = [
  'تقرير عربي مرتب حسب الأثر: عالي، وسط، منخفض.',
  'يغطي الرئيسية والتصنيفات وصفحة المنتج والسلة والدفع.',
  'لقطات شاشة من متجرك أنت مع كل ملاحظة.',
  'أولويات أول ٥ إصلاحات: وش تبدأ فيه أول.',
  'فيديو قصير يشرح لك التقرير.',
];

const FAQ = [
  { q: 'هل تعدّلون على المتجر؟', a: 'لا. التدقيق توصيات فقط، وأنت أو مطوّرك تنفذون. ما نحتاج صلاحية تعديل على متجرك.' },
  { q: 'هل ينفع لمتجر جديد؟', a: 'ينفع، بس يكون أقوى لما يكون عندك زيارات، لأن الملاحظات تتأكد من سلوك الزوار. في المتجر الجديد نركز على الأساسيات: الثقة، صفحة المنتج، والدفع.' },
  { q: 'كم ياخذ؟', a: `أول ٣ ملاحظات سريعة خلال ${CRO_QUICK_HOURS} ساعة من استلام رابط المتجر، والتقرير الكامل خلال ${CRO_REPORT_DAYS} أيام عمل.` },
  { q: 'كيف أستلم التقرير؟', a: 'على واتساب: رابط للتقرير مع الفيديو القصير اللي يشرحه. التواصل كله كتابة، بدون اجتماعات.' },
  { q: 'هل تضمنون زيادة المبيعات؟', a: 'ما نقدر نضمن رقم مبيعات، لأن النتيجة تعتمد على تنفيذ التوصيات والمنتج والسوق. اللي نضمنه إنك تطلع بخطة واضحة، ولو ما لقينا لك ٥ فرص تحسين واضحة ترجع لك فلوسك.' },
];

/* ---------- small building blocks ---------- */

const CTA =
  'group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF5722] via-[#F4511E] to-[#E64A19] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-orange-500/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-400/50 active:translate-y-0';

const SectionHead: React.FC<{ title: string; sub?: string }> = ({ title, sub }) => (
  <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
    <h2 className="mb-4 font-heading text-3xl font-black leading-[1.25] text-slate-950 text-balance sm:text-4xl lg:text-5xl">
      {title}
    </h2>
    {sub && <p className="text-base leading-relaxed text-slate-600 sm:text-lg">{sub}</p>}
  </div>
);

const Block: React.FC<{ id?: string; children: React.ReactNode }> = ({ id, children }) => (
  <section
    id={id}
    className="relative z-10 w-full scroll-mt-4 border-t border-slate-200/50 px-4 py-16 sm:px-8 sm:py-24 md:px-12 lg:px-16 xl:px-20"
  >
    <div className="mx-auto w-full max-w-7xl">{children}</div>
  </section>
);

const IconBox: React.FC<{ icon: React.ComponentType<{ className?: string }> }> = ({ icon: Icon }) => (
  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50/80 text-indigo-600">
    <Icon className="h-6 w-6" />
  </span>
);

/** Illustrative report window shown in the hero. */
const ReportPreview: React.FC = () => (
  <div className="relative mx-auto w-full max-w-[540px]">
    <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-indigo-500/15 blur-3xl" aria-hidden="true" />

    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_50px_90px_-35px_rgba(49,46,129,0.45)]">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <i className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <i className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </span>
        <span className="font-heading text-sm font-semibold text-slate-700">تقرير تدقيق CRO</span>
        <span className="text-xs text-slate-400">مثال توضيحي</span>
      </div>

      <div className="grid grid-cols-3 gap-3 border-b border-slate-100 p-5">
        {[
          { n: '٢', l: 'أثر عالي', cls: 'text-rose-600' },
          { n: '١', l: 'أثر وسط', cls: 'text-amber-600' },
          { n: '١', l: 'أثر منخفض', cls: 'text-slate-500' },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl bg-slate-50 p-3 text-center">
            <span className={`block font-heading text-3xl font-black ${s.cls}`}>{s.n}</span>
            <span className="text-xs text-slate-500">{s.l}</span>
          </div>
        ))}
      </div>

      <ul className="divide-y divide-slate-100">
        {FINDINGS.map((f) => (
          <li key={f.text} className="flex items-start gap-3 px-5 py-4">
            <span className={`mt-0.5 shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ring-1 ${f.cls}`}>{f.level}</span>
            <span className="text-[15px] leading-7 text-slate-700">{f.text}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between bg-slate-950 px-5 py-4 text-white">
        <span className="flex items-center gap-2 font-heading text-sm font-semibold">
          <Target className="h-4 w-4 text-amber-300" />
          أول ٥ إصلاحات تبدأ فيها
        </span>
        <span className="flex gap-1.5" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <i key={n} className="h-2 w-5 rounded-full bg-white/30 first:bg-amber-300" />
          ))}
        </span>
      </div>
    </div>

    <div className="absolute -bottom-9 left-6 hidden items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_20px_40px_-12px_rgba(30,27,75,0.35)] ring-1 ring-slate-200/70 sm:flex">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Video className="h-4 w-4" />
      </span>
      <span className="font-heading text-[13px] font-semibold text-indigo-950">فيديو يشرح التقرير</span>
    </div>
    <div className="absolute -top-9 right-8 hidden items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_20px_40px_-12px_rgba(30,27,75,0.35)] ring-1 ring-slate-200/70 sm:flex">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
        <ImageIcon className="h-4 w-4" />
      </span>
      <span className="font-heading text-[13px] font-semibold text-indigo-950">لقطات من متجرك</span>
    </div>
  </div>
);

/* ---------- page ---------- */

export const CroPage: React.FC = () => {
  const [fabVisible, setFabVisible] = useState(false);

  useEffect(() => {
    document.title = CRO_META.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', CRO_META.description);
    window.scrollTo(0, 0);
    const onScroll = () => setFabVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const order = waLink(CRO_WA_ORDER);
  const onOrder = () => trackEvent('cro_order_click', 'lead');
  const sampleHref = CRO_SAMPLE_REPORT_URL || waLink(CRO_WA_SAMPLE);
  const goto = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div
      dir="rtl"
      className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#FAFAFA] font-sans text-slate-900 selection:bg-indigo-500/20 selection:text-indigo-950"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-vertical-grid opacity-25" aria-hidden="true" />

      {/* Header */}
      <header className="relative z-30 w-full px-4 pb-4 pt-6 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="flex items-center justify-between">
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex" aria-label="التنقل">
            {[
              ['وش تاخذ', 'deliverables'],
              ['الثقة', 'trust'],
              ['السعر', 'package'],
              ['الأسئلة', 'faq'],
            ].map(([label, id]) => (
              <button
                key={id}
                type="button"
                onClick={goto(id)}
                className="cursor-pointer rounded-md py-1 transition-colors hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                {label}
              </button>
            ))}
          </nav>
          <span className="font-heading text-sm font-semibold text-slate-500 md:hidden">تدقيق CRO لشوبيفاي</span>
          <a
            href={order}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onOrder}
            className="group flex items-center gap-2 text-sm font-semibold text-slate-900 transition-colors hover:text-indigo-600"
          >
            <span>اطلب التدقيق</span>
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          </a>
        </div>
      </header>

      {/* 1. Hero */}
      <main className="relative z-10 w-full px-4 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-14 md:px-12 lg:px-16 lg:pt-16 xl:px-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <h1 className="font-heading text-[clamp(2.2rem,5.2vw,4.4rem)] font-bold leading-[1.22] text-indigo-950">
              <span className="hero-rise block text-balance" style={{ animationDelay: '80ms' }}>
                اعرف بالضبط وين يخسر متجرك مبيعات كل شهر،
              </span>
              <span className="hero-rise block text-indigo-600" style={{ animationDelay: '320ms' }}>
                وش تصلّح أول.
              </span>
            </h1>
            <p
              className="hero-rise mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mt-7"
              style={{ animationDelay: '560ms' }}
            >
              تدقيق CRO كامل لمتجرك على شوبيفاي، بتقرير عربي واضح مرتب حسب الأثر، بدون ما تغيّر سطر كود واحد.
            </p>
            <div
              className="hero-rise mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
              style={{ animationDelay: '720ms' }}
            >
              <a href={order} target="_blank" rel="noopener noreferrer" onClick={onOrder} className={CTA}>
                <span>اطلب التدقيق</span>
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </a>
              <button
                type="button"
                onClick={goto('deliverables')}
                className="cursor-pointer rounded-lg px-3 py-2 text-base font-medium text-slate-700 underline decoration-slate-300 underline-offset-8 transition-colors hover:text-slate-950 hover:decoration-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                شوف وش تاخذ
              </button>
            </div>
            <ul
              className="hero-rise mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-600"
              style={{ animationDelay: '860ms' }}
            >
              {[
                { icon: Zap, t: `أول ٣ ملاحظات خلال ${CRO_QUICK_HOURS} ساعة` },
                { icon: Clock, t: `التقرير الكامل خلال ${CRO_REPORT_DAYS} أيام عمل` },
                { icon: ShieldCheck, t: 'ضمان استرجاع المبلغ' },
              ].map(({ icon: Icon, t }) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-indigo-500" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-rise pb-4 lg:pb-0" style={{ animationDelay: '480ms' }}>
            <ReportPreview />
          </div>
        </div>
      </main>

      {/* 2. Problem */}
      <Block>
        <ScrollReveal>
          <SectionHead
            title="تدفع على الإعلانات… والمبيعات واقفة"
            sub="الزيارات موجودة، بس ما تعرف وين تضيع. وبدون تشخيص، أي تغيير تسويه هو تخمين."
          />
        </ScrollReveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 90}>
              <article className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <IconBox icon={p.icon} />
                <h3 className="mb-2 mt-5 font-heading text-lg font-bold leading-snug text-slate-950">{p.title}</h3>
                <p className="text-[15px] leading-7 text-slate-600">{p.text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Block>

      {/* 3. What you get */}
      <Block id="deliverables">
        <ScrollReveal>
          <SectionHead
            title="وش تاخذ بالضبط"
            sub="تقرير واحد يغطي رحلة الزبون كاملة، من أول صفحة لين الدفع."
          />
        </ScrollReveal>

        <ScrollReveal>
          <ol className="mb-12 flex flex-wrap items-center justify-center gap-x-2 gap-y-3" aria-label="رحلة الزبون">
            {JOURNEY.map((j, i) => (
              <React.Fragment key={j}>
                <li className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-800 shadow-xs">
                  {j}
                </li>
                {i < JOURNEY.length - 1 && <ArrowLeft className="h-4 w-4 text-slate-300" aria-hidden="true" />}
              </React.Fragment>
            ))}
          </ol>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERABLES.map((d, i) => (
            <ScrollReveal key={d.title} delay={i * 90}>
              <article className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <IconBox icon={d.icon} />
                <h3 className="mb-2 mt-5 font-heading text-lg font-bold text-slate-950">{d.title}</h3>
                <p className="text-[15px] leading-7 text-slate-600">{d.text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Block>

      {/* 4. Trust */}
      <Block id="trust">
        <ScrollReveal>
          <SectionHead title="ليش تقدر تعتمد على التقرير" sub="منهجية واضحة، نموذج تشوفه قبل ما تطلب، وضمان مكتوب." />
        </ScrollReveal>
        <div className="grid gap-5 lg:grid-cols-3">
          <ScrollReveal>
            <article className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs">
              <IconBox icon={Layers} />
              <h3 className="mb-3 mt-5 font-heading text-xl font-bold text-slate-950">
                {CRO_METHOD_NAME}
                {CRO_CHECKPOINTS ? ` (${CRO_CHECKPOINTS} نقطة فحص)` : ''}
              </h3>
              <p className="text-[15px] leading-8 text-slate-600">
                نفحص متجرك بنفس الترتيب اللي يمشي فيه الزبون، وكل ملاحظة نصنّفها حسب أثرها على المبيعات.
              </p>
            </article>
          </ScrollReveal>
          <ScrollReveal delay={90}>
            <article className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs">
              <IconBox icon={FileText} />
              <h3 className="mb-3 mt-5 font-heading text-xl font-bold text-slate-950">شوف التقرير قبل ما تطلب</h3>
              <p className="mb-5 flex-1 text-[15px] leading-8 text-slate-600">
                {CRO_SAMPLE_REPORT_URL ? 'حمّل نموذج تقرير وشوف شكل الملاحظات والأولويات.' : 'اطلب نموذج تقرير وشوف شكل الملاحظات والأولويات.'}
              </p>
              <a
                href={sampleHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cro_sample_click', 'contact')}
                className="group inline-flex items-center gap-2 text-base font-bold text-slate-900 transition-colors hover:text-indigo-600"
              >
                {CRO_SAMPLE_REPORT_URL ? 'حمّل نموذج تقرير' : 'اطلب نموذج تقرير'}
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </a>
            </article>
          </ScrollReveal>
          <ScrollReveal delay={180}>
            <article className="flex h-full flex-col rounded-3xl bg-slate-950 p-7 text-white shadow-xl">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h3 className="mb-3 mt-5 font-heading text-xl font-bold">الضمان</h3>
              <p className="text-lg leading-8 text-slate-200">{CRO_GUARANTEE}</p>
            </article>
          </ScrollReveal>
        </div>
      </Block>

      {/* 5. Speed */}
      <Block>
        <ScrollReveal>
          <SectionHead title="بدون انتظار" sub="تبدأ تشوف ملاحظات من أول يوم." />
        </ScrollReveal>
        <ScrollReveal>
          <div className="relative grid gap-5 lg:grid-cols-3">
            <div
              className="pointer-events-none absolute inset-x-[16%] top-[3.1rem] hidden h-px bg-gradient-to-l from-slate-200 via-indigo-300 to-slate-200 lg:block"
              aria-hidden="true"
            />
            {[
              { big: 'اليوم', title: 'ترسل رابط متجرك', text: 'على واتساب، وهذا كل اللي نحتاجه للبداية.', icon: WhatsAppIcon },
              { big: `${CRO_QUICK_HOURS} ساعة`, title: 'أول ٣ ملاحظات سريعة', text: 'توصلك مباشرة بعد استلام رابط المتجر.', icon: Zap },
              { big: `${CRO_REPORT_DAYS} أيام عمل`, title: 'التقرير الكامل', text: 'جاهز عندك، مع الفيديو الشارح.', icon: FileText },
            ].map((s) => (
              <article key={s.title} className="relative rounded-3xl border border-slate-200/80 bg-white p-7 text-center shadow-xs">
                <span className="relative mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 ring-8 ring-[#FAFAFA]">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="font-heading text-3xl font-black text-slate-950">{s.big}</p>
                <h3 className="mb-1.5 mt-2 font-heading text-base font-bold text-slate-800">{s.title}</h3>
                <p className="text-[15px] leading-7 text-slate-600">{s.text}</p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </Block>

      {/* 6. Zero effort */}
      <Block>
        <ScrollReveal>
          <SectionHead title="صفر جهد منك" sub="لا اجتماعات ولا تعقيد. التواصل كله كتابة عبر واتساب." />
        </ScrollReveal>
        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 90}>
              <article className="flex h-full items-center gap-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs md:flex-col md:items-start md:gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 font-heading text-xl font-bold text-white">
                  {['١', '٢', '٣'][i]}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-950">{s.title}</h3>
                  <p className="mt-1 text-[15px] text-slate-600">{s.text}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Block>

      {/* 7. Package */}
      <Block id="package">
        <ScrollReveal>
          <SectionHead title="باقة وحدة. بدون خيارات." sub="كل اللي تحتاجه عشان تعرف وش تصلّح أول، بسعر واضح ومرة وحدة." />
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <article className="mx-auto w-full max-w-2xl rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-indigo-950/5 sm:p-9">
            <div className="mb-5 flex items-center justify-between">
              <span className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                تدقيق CRO
              </span>
              <IconBox icon={Target} />
            </div>
            <h3 className="mb-5 font-heading text-2xl font-bold text-slate-950 sm:text-3xl">تدقيق CRO الكامل</h3>

            <div className="mb-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="p-4 sm:p-5">
                <span className="mb-1 block text-[11px] font-semibold text-slate-400">السعر</span>
                <span className="block font-heading text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
                  {CRO_PRICE_SAR} ريال
                </span>
                <span className="mt-1 block text-[11px] leading-snug text-slate-500">تدفعها مرة وحدة، بدون اشتراكات</span>
              </div>
              <div className="border-r border-slate-200 bg-slate-50/60 p-4 sm:p-5">
                <span className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                  <Clock className="h-3 w-3" />
                  مدة التسليم
                </span>
                <span className="block font-heading text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
                  {CRO_REPORT_DAYS} أيام عمل
                </span>
                <span className="mt-1 block text-[11px] leading-snug text-slate-500">
                  أول ٣ ملاحظات خلال {CRO_QUICK_HOURS} ساعة
                </span>
              </div>
            </div>

            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <span className="block text-sm font-bold text-emerald-800">ضمان استرجاع المبلغ</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-emerald-800/90">{CRO_GUARANTEE}</span>
              </div>
            </div>

            <div className="mb-6 rounded-2xl border border-indigo-100/80 bg-indigo-50/60 p-4">
              <span className="mb-1 block text-[11px] font-semibold text-indigo-600">القيمة</span>
              <p className="text-sm font-medium leading-relaxed text-slate-800">تعرف وين يخسر متجرك مبيعات، وش تصلّح أول.</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                بدون ما تغيّر سطر كود، وبدون اجتماعات، وبدون ما تخمّن.
              </p>
            </div>

            <span className="mb-3 block text-xs font-semibold text-slate-400">ما تشمله الباقة:</span>
            <ul className="mb-8 space-y-3">
              {PACKAGE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[15px] leading-7 text-slate-700">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <Check className="h-3 w-3" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={order}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onOrder}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
              اطلب التدقيق
            </a>
          </article>
        </ScrollReveal>
      </Block>

      {/* 8. FAQ */}
      <Block id="faq">
        <ScrollReveal>
          <SectionHead title="أسئلة شائعة" />
        </ScrollReveal>
        <ScrollReveal>
          <div className="mx-auto w-full max-w-3xl space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200/80 bg-white shadow-xs open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-heading text-base font-bold text-slate-950 sm:p-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-[15px] leading-8 text-slate-600 sm:px-6 sm:pb-6">{f.a}</p>
              </details>
            ))}
          </div>
        </ScrollReveal>
      </Block>

      {/* Closing */}
      <section className="relative z-10 w-full px-4 pb-16 pt-4 sm:px-8 sm:pb-24 md:px-12 lg:px-16 xl:px-20">
        <ScrollReveal>
          <div className="mx-auto w-full max-w-7xl overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
            <h2 className="mx-auto mb-4 max-w-3xl font-heading text-3xl font-black leading-[1.25] text-balance sm:text-4xl lg:text-5xl">
              جاهز تعرف وين يخسر متجرك مبيعاته؟
            </h2>
            <p className="mx-auto mb-9 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              أرسل رابط متجرك على واتساب، وأول ٣ ملاحظات توصلك خلال {CRO_QUICK_HOURS} ساعة.
            </p>
            <a href={order} target="_blank" rel="noopener noreferrer" onClick={onOrder} className={CTA}>
              <span>اطلب التدقيق</span>
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            </a>
          </div>
        </ScrollReveal>
      </section>

      <footer className="relative z-10 px-4 pb-10 text-center text-sm text-slate-500">
        للتواصل: واتساب{' '}
        <span dir="ltr" className="font-semibold text-slate-700">
          {WHATSAPP_DISPLAY}
        </span>
      </footer>

      {/* Floating WhatsApp (same as the other pages) */}
      <a
        href={order}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onOrder}
        aria-label="تواصل عبر واتساب"
        className={`fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 ${
          fabVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
};
