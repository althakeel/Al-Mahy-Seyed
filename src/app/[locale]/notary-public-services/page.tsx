import { SHOW_CORPORATE_SERVICES } from '@/lib/feature-flags';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ServiceBreadcrumbs } from '@/components/ServiceBreadcrumbs';
import JsonLd from '@/components/structured-data/JsonLd';
import { buildPageMetadata, getSiteUrl, PAGE_SEO } from '@/lib/site-metadata';
import { buildLocalBusinessSchema, getWebsiteId, getOrganizationId, buildFaqSchema } from '@/lib/structured-data-builders';
import { notaryContent } from '@/lib/notary-services-content';
const path = '/notary-public-services';
const image = '/assets/services/notory.webp';
const gold = 'hero-btn-glow-solid inline-flex items-center justify-center rounded-md bg-[#966f29] px-6 py-4 text-sm font-semibold text-white hover:bg-[#79571c]';
const heading = 'text-3xl font-bold leading-tight text-[#0E1A2B] md:text-4xl';
const wrap = 'mx-auto max-w-[1250px] px-4 md:px-8';
const body = 'text-[15px] leading-7 text-[#0E1A2B]/75';
export async function generateMetadata({params}: {params: Promise<{locale:string}>}): Promise<Metadata> {
 const lang = (await params).locale === 'ar' ? 'ar' : 'en';
 const meta = buildPageMetadata(lang,path,PAGE_SEO.notaryServices);
 const images = [getSiteUrl()+image];
 return {...meta,openGraph:{...meta.openGraph,images},twitter:{card:'summary_large_image',...PAGE_SEO.notaryServices[lang],images}};
}
export default async function NotaryPage({params}: {params: Promise<{locale:string}>}) {
 const lang = (await params).locale === 'ar' ? 'ar' : 'en';
 const ar = lang === 'ar'; const c = notaryContent[lang];
 const url = getSiteUrl()+'/'+lang+path;
 const ref = (id:string)=>({'@id':url+'#'+id});
 const provider = {'@id':getOrganizationId()};
 const areaServed = [{'@type':'City',name:ar?'دبي':'Dubai'},{'@type':'Country',name:ar?'الإمارات العربية المتحدة':'United Arab Emirates'}];
 const graph = {'@context':'https://schema.org','@graph':[
 {'@type':'WebSite','@id':getWebsiteId(),url:getSiteUrl()+'/',name:'Almahy Legal Services',inLanguage:['en-AE','ar-AE'],publisher:provider},
 {...buildLocalBusinessSchema(lang),'@type':'LegalService'},
 {...ref('webpage'),'@type':['WebPage','FAQPage'],url,name:c.h1,description:c.hero[0],inLanguage:lang+'-AE',isPartOf:{'@id':getWebsiteId()},publisher:provider,breadcrumb:ref('breadcrumb'),about:ref('service'),mainEntity:buildFaqSchema(c.faqs).mainEntity},
 {...ref('service'),'@type':'Service',url,name:ar?'خدمات التوثيق':'Notary Public Services',serviceType:ar?'خدمات التوثيق والمستندات':'Notary and document services',description:c.hero[0],provider,areaServed,audience:(ar?['الأفراد','الشركات']:['Individuals','Businesses']).map(audienceType=>({'@type':'Audience',audienceType})),availableChannel:{'@type':'ServiceChannel',serviceUrl:getSiteUrl()+'/'+lang+'/contact'},hasOfferCatalog:ref('service-catalog'),subjectOf:ref('webpage')},
 {...ref('service-catalog'),'@type':'OfferCatalog',name:c.heading,itemListElement:c.services.map(s=>({'@type':'Offer',itemOffered:ref(s.id)}))},
 ...c.services.map(s=>({...ref(s.id),'@type':'Service',url:url+'#'+s.id,name:s.title,serviceType:s.title,description:s.paragraphs.join(' '),provider,areaServed}))]};
 const wa = 'https://wa.me/971504096028?text='+encodeURIComponent(ar?'مرحباً، أحتاج إلى خدمات التوثيق':'Hello, I need notary services');
 const links:Record<string,[string,string]> = {'legal-documentation':['legal-services',ar?'خدمات الاستشارات القانونية':'legal consultancy services'],'corporate-attestation':['corporate-services',ar?'خدمات الشركات في دبي':'corporate services in Dubai'],'legal-notices':['legal-services',ar?'خدمات الاستشارات القانونية وتسوية المنازعات':'legal advisory and dispute resolution services']};
 return <><JsonLd id="notary-graph" data={graph}/><main dir={ar?'rtl':'ltr'} lang={lang} className="min-h-screen bg-white text-[#0E1A2B]">
 <section className="relative overflow-hidden bg-[#0A1422] pt-28 text-white md:pt-32">
 <div className={wrap+' relative pb-12'}><ServiceBreadcrumbs locale={lang} path={path} hero/>
 <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr]">
 <div><p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#e4bf79]">{ar?'خدمات التوثيق':'Legal Documentation & Notary Support'}</p><h1 className="text-3xl font-bold leading-tight md:text-4xl lg:text-[2.85rem]" style={ar?undefined:{fontFamily:'var(--font-heading)'}}>{c.h1}</h1>{c.hero.map(p=><p key={p} className="mt-4 text-[15px] leading-7 text-white/90">{p}</p>)}<div className="mt-7 flex flex-wrap gap-3"><Link className={gold} href={'/'+lang+'/contact'}>{ar?'احجز استشارة':'Book a Consultation'}</Link><a className="hero-btn-glow-outline inline-flex items-center rounded-md border border-[#B38D42] px-5 py-4 text-sm font-semibold text-white" href={wa} target="_blank" rel="noopener noreferrer">{ar?'ناقش متطلبات مستنداتك':'Discuss Your Documentation Requirements'}</a></div></div>
 <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-[#B38D42]/40"><Image src={image} alt={ar?'مستندات التوثيق القانونية':'Notary and legal documentation services'} fill priority sizes="(max-width:1024px) 100vw, 45vw" className="object-cover"/></div></div>
 <ul className="mt-10 grid grid-cols-2 gap-4 border-t border-[#B38D42]/30 pt-6 md:grid-cols-5">{c.trust.map(t=><li key={t} className="flex gap-2 text-sm"><span aria-hidden="true" className="text-[#e4bf79]">✓</span>{t}</li>)}</ul></div></section>
 <section className={wrap+' py-14'}><h2 className={heading}>{c.heading}</h2><p className={body+' mt-4 max-w-3xl'}>{c.intro}</p><div className="mt-8 grid gap-5 md:grid-cols-2">{c.services.slice(0,6).map((s,i)=>{const link=(!SHOW_CORPORATE_SERVICES && s.id==='corporate-attestation') ? undefined : links[s.id];const parts=link?s.tail.split(link[1]):[];return <article id={s.id} key={s.id} className="scroll-mt-28 rounded-[18px] border border-[#B38D42]/25 bg-white p-6 shadow-sm md:p-8"><span aria-hidden="true" className="font-serif text-3xl text-[#946c25]">0{i+1}</span><h3 className="mt-3 text-xl font-bold md:text-2xl">{s.title}</h3>{s.paragraphs.map(p=><p key={p} className={body+' mt-3'}>{p}</p>)}<p className="mt-4 font-semibold">{s.label}</p><ul className="mt-3 space-y-2">{s.bullets.map(b=><li key={b} className={body+' flex gap-2'}><span className="text-[#946c25]" aria-hidden="true">✓</span>{b}</li>)}</ul><p className={body+' mt-4'}>{link&&parts.length===2?<>{parts[0]}<Link className="font-semibold text-[#805b1d] underline" href={'/'+lang+'/'+link[0]}>{link[1]}</Link>{parts[1]}</>:s.tail}</p>{i===2&&<a href={wa} className={gold+' mt-5'} target="_blank" rel="noopener noreferrer">{ar?'ناقش متطلبات الوكالة':'Discuss Your Power of Attorney Requirements'}</a>}</article>})}</div>
 <article id={c.services[6].id} className="mt-6 rounded-[22px] border border-[#B38D42]/25 bg-[#FAF8F5] p-6 md:p-10"><h3 className="text-2xl font-bold">{c.services[6].title}</h3><p className={body+' mt-3'}>{c.services[6].paragraphs[0]}</p><div className="mt-6 grid gap-4 md:grid-cols-3">{c.wills.map(([t,d])=><div key={t} className="rounded-xl border border-[#B38D42]/20 bg-white p-5"><h4 className="font-bold">{t}</h4><p className={body+' mt-2'}>{d}</p></div>)}</div></article></section>
 <section className="bg-[#FAF8F5] py-14"><div className={wrap}><h2 className={heading}>{c.processTitle}</h2><p className={body+' mt-4'}>{c.processIntro}</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{c.steps.map(([t,d],i)=><article key={t} className="rounded-xl border-t-2 border-[#B38D42] bg-white p-6 shadow-sm"><span className="font-serif text-4xl text-[#946c25]">0{i+1}</span><h3 className="mt-3 text-lg font-bold">{t}</h3><p className={body+' mt-3'}>{d}</p></article>)}</div></div></section>
 <section className={wrap+' py-14'}><h2 className={heading}>{c.docsTitle}</h2><p className={body+' mt-4'}>{c.docsIntro}</p><ul className="mt-6 grid gap-3 md:grid-cols-2">{c.docs.map(d=><li key={d} className="flex gap-3 rounded-lg border border-[#B38D42]/20 p-4"><span className="text-[#946c25]" aria-hidden="true">✓</span>{d}</li>)}</ul><p className={body+' mt-5'}>{c.docsEnd}</p></section>
 <section className="bg-[#FAF8F5] py-14"><div className="mx-auto max-w-[1000px] px-4 md:px-8"><h2 className={heading+' mb-8 text-center'}>{ar?'الأسئلة الشائعة':'Frequently Asked Questions'}</h2><div className="space-y-3">{c.faqs.map(f=><details key={f.question} className="group rounded-[14px] border border-[#B38D42]/25 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden"><h3 className="font-semibold">{f.question}</h3><span aria-hidden="true" className="text-xl text-[#946c25] group-open:rotate-45">+</span></summary><p className={body+' border-t border-[#B38D42]/15 p-5'}>{f.answer}</p></details>)}</div></div></section>
 <section className={wrap+' pb-14'}><div className="rounded-[22px] border border-[#B38D42]/25 bg-[#FAF8F5] p-6 md:p-8"><h2 className="text-2xl font-bold">{ar?'تحتاج إلى إنذار عدلي موثق؟':'Need a notarized legal notice?'}</h2><p className={body+' mt-3'}>{ar?'نصيغ الإنذار القانوني ونوثقه لدى الكاتب العدل ونتولى إعلانه في دبي وباقي الإمارات، للمطالبة بالمستحقات أو الإيجار أو الإخلال بالعقد.':'We draft, notarize and serve legal notices in Dubai and across the UAE for payment demands, rent and breach of contract.'}</p><Link href={'/'+lang+'/legal-notice-dubai'} className={gold+' mt-5'}>{ar?'الإنذار القانوني في دبي':'Legal notice in Dubai'}</Link></div></section>
 </main></>;
}
