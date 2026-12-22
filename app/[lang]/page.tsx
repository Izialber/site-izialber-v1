import { getDictionary, locales, type Locale } from '@/content/dictionaries';
import HomeV2 from '@/components/v2/HomeV2';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default function LocalePage({
  params,
}: {
  params: { lang: Locale };
}) {
  return <HomeV2 lang={params.lang} dict={getDictionary(params.lang)} />;
}
