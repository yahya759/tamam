/**
 * Shopify CRO audit landing page (/cro): every value you may want to change lives here.
 * Pure data, no React: vite.config.ts imports it to emit the page's own link-preview HTML.
 */

/** One-time price, in Saudi riyals (shown as written). */
export const CRO_PRICE_SAR = '٩٠٠';

/** Full report delivery time (business days). */
export const CRO_REPORT_DAYS = '٣';

/** Hours until the first 3 quick notes arrive, counted from receiving the store link. */
export const CRO_QUICK_HOURS = '٢٤';

/** Named methodology. Add the number of checks when you have it, e.g. '٤٠' (leave empty to hide it). */
export const CRO_METHOD_NAME = 'منهجية رحلة الشراء';
export const CRO_CHECKPOINTS = '';

/** Guarantee wording. */
export const CRO_GUARANTEE = 'إذا ما لقيت لك ٥ فرص تحسين واضحة، أرجّع لك المبلغ كامل.';

/** Real sample report (PDF or link). Empty = the button asks for it on WhatsApp instead of a dead link. */
export const CRO_SAMPLE_REPORT_URL = '';

export const CRO_META = {
  path: '/cro',
  title: 'تدقيق CRO لمتجرك على شوبيفاي: اعرف وين تخسر مبيعاتك',
  description:
    'تدقيق CRO كامل لمتجرك على شوبيفاي بتقرير عربي واضح مرتب حسب الأثر، وأول ٥ إصلاحات تبدأ فيها، بدون ما تغيّر سطر كود واحد.',
  ogImage: '/og-cro.png',
};

export const CRO_WA_ORDER = 'هلا، أبغى أطلب تدقيق CRO لمتجري على شوبيفاي.';
export const CRO_WA_SAMPLE = 'هلا، أبغى أشوف نموذج من تقرير تدقيق CRO قبل ما أطلب.';
