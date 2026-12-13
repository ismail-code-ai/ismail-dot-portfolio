import type { Locale } from './content'

const services = [
  {
    en: ['Interactive websites', 'I turn a story into a page you can explore. For MÉMOIRES I linked film, photographs and text to the reader’s scroll.'],
    ar: ['مواقع تفاعلية', 'كنحوّل القصة لصفحة تقدر تكتاشفها. فمشروع MÉMOIRES ربطت الفيديو والصور والنص بحركة التمرير.'],
    path: '/work/ww2-presentation', name: 'MÉMOIRES',
  },
  {
    en: ['Creative tools', 'I build editors that run in the browser. In DOTIFY STUDIO you can take a photo apart into points, animate them and export the result.'],
    ar: ['أدوات إبداعية', 'كنطوّر محرّرات كتخدم فالمتصفح. فـ DOTIFY STUDIO تقدر تفكّك صورة لنقط وتحرّكها وتصدّر النتيجة.'],
    path: '/work/dotify-studio', name: 'DOTIFY STUDIO',
  },
  {
    en: ['Motion design', 'I use movement to explain what a control does. On Pulseform, choosing a service changes the pose of an illustrated hand.'],
    ar: ['تصميم الحركة', 'كنستعمل الحركة باش نبيّن كيفاش كتخدم الواجهة. فـ Pulseform كل ما كتختار خدمة كتبدّل وضعية اليد المرسومة.'],
    path: '/work/pulseform-js', name: 'Pulseform',
  },
]

export function Services({ locale }: { locale: Locale }) {
  return <section id="services" tabIndex={-1}>
    <h2>{locale === 'en' ? 'Services' : 'الخدمات'}</h2>
    <div>{services.map((service, i) => <details key={service.path}>
      <summary>
        <svg width="42" height="42" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          {[0,1,2,3,4].map(n => i === 0
            ? <rect key={n} width="23" height="23" x={2+n*4} y={2+n*4}/>
            : <ellipse key={n} cx={i === 1 ? 22 : 10+n*6} cy="22" rx="9" ry="19"
              transform={i === 1 ? 'rotate('+n*36+' 22 22)' : undefined}/>)}
        </svg>
        {service[locale][0]}<span aria-hidden="true">+</span>
      </summary>
      <p>{service[locale][1]}</p>
      <a href={service.path} className="read-link"><bdi lang="en">{service.name}</bdi><span className="arrow" aria-hidden="true">→</span></a>
    </details>)}</div>
  </section>
}
