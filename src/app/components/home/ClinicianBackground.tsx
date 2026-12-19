export function ClinicianBackground({ arabic = false }: { arabic?: boolean }) {
  const items = arabic ? [
    'محاضر في طب الأسنان الرقمي في مصر وبريطانيا وإيطاليا والهند والإمارات والسعودية.',
    'درّب أكتر من ٣٬٢٥٠ طبيب وفني أسنان.',
    'صمّم ٣٨ وحدة تعليمية لبرنامج الماسترشيب في طب الأسنان الرقمي.',
    'بيطوّر برامج تصميم تركيبات الأسنان بالذكاء الاصطناعي في أوكلوزا.',
  ] : [
    'Digital dentistry speaker in Egypt, the UK, Italy, India, the UAE and Saudi Arabia.',
    'Trained over 3,250 dentists and dental technicians.',
    'Designed 38 modules for the Mastership in Digital Dentistry.',
    'Develops AI-assisted dental CAD software at Occlusa.',
  ];
  return (
    <div className="mt-5 text-base leading-7 text-gray-200">
      <ul className="list-disc space-y-2 ps-5 marker:text-gold-300">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
      <div className="mt-3 flex flex-wrap gap-x-6 text-gold-300 underline underline-offset-4">
        <a className="py-2" href="https://ddschoology.com/" hrefLang="en">{arabic ? 'التدريس في DDS' : 'Teaching at DDS'}</a>
        <a className="py-2" href="https://www.occlusa.health/" hrefLang="en">{arabic ? 'تطوير برامج Occlusa' : 'Development at Occlusa'}</a>
      </div>
    </div>
  );
}
