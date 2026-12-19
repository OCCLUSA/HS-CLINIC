import { assessmentPath, saudiVisitPath } from '@/data/complex-case';

export type GuideLink = { label: string; href: string; language?: 'en' };

export type PatientGuide = {
  heading: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; text: string; urgent?: boolean; reference?: GuideLink }[];
  links?: GuideLink[];
  sources?: GuideLink[];
};

const implantSource = 'https://www.fda.gov/medical-devices/dental-devices/dental-implants-what-you-should-know';
const gumSource = 'https://www.nidcr.nih.gov/health-info/gum-disease';
const urgentSource = 'https://www.nhs.uk/conditions/dental-abscess/';
const veneersSource = 'https://www.mouthhealthy.org/all-topics-a-z/veneers';
const tmdSource = 'https://www.nidcr.nih.gov/health-info/tmd';
const researchSource = 'https://pubmed.ncbi.nlm.nih.gov/39350429/';
const educationSource = 'https://ddschoology.com/color-matching-strategies-in-anterior-restorations-the-art-and-science-of-aesthetic-and-cosmetic-prosthodontics/';

export const michiganSplintPublication = {
  href: 'https://doi.org/10.1186/s12903-026-08534-w',
  journal: 'BMC Oral Health, 2026',
  en: {
    heading: 'Michigan splints in conservative care for jaw disorders',
    description: 'Dr. Sharshar co-authored a randomized clinical trial comparing digital and conventional fabrication of Michigan stabilization splints for patients with temporomandibular disorders (TMD) for whom a splint was indicated. The study followed pain, mouth opening, and oral health-related quality of life.',
    patientContext: 'If you have jaw or facial pain, or clench or grind your teeth, a dental examination can help identify the source of your symptoms and guide a discussion about conservative options, including whether a custom splint is appropriate.',
    link: 'Read the full study in BMC Oral Health',
  },
  ar: {
    heading: 'بحث منشور عن أجهزة إطباق ميشيغان ضمن العلاج التحفظي لمفصل الفك',
    description: 'شارك د. هيثم شرشر في تأليف تجربة سريرية عشوائية نُشرت في مجلة BMC Oral Health عام 2026. قارنت الدراسة التصنيع الرقمي والتقليدي لجهاز إطباق ميشيغان لدى مرضى اضطرابات مفصل الفك ممن كان الجهاز مناسبًا لحالتهم، وتابعت الألم ومدى فتح الفم وتأثير صحة الفم على الحياة اليومية.',
    patientContext: 'لو عندك ألم في الوجه أو الفكين، أو بتضغط على أسنانك أو بتجزّ عليها، الكشف يساعد في معرفة سبب الأعراض ومناقشة العلاج التحفظي المناسب، وهل جهاز إطباق مخصص يناسب حالتك.',
    link: 'اقرأ الدراسة الكاملة في مجلة BMC Oral Health (بالإنجليزية)',
  },
};

export const clinicianReading = [
  { label: 'Co-authored study on virtual reality in restorative dentistry training', href: researchSource },
  { label: 'DDSchoology article on colour matching in front teeth', href: educationSource },
];

export const englishGuides: Record<string, PatientGuide> = {
  '/services/problems-after-dental-treatment/': {
    heading: "Still uncomfortable after dental treatment?",
    title: "Discomfort after dental treatment | HS Clinic Cairo",
    description: "If chewing feels different after a crown or bridge, contact your treating dentist. Describe when the change began and which movements bring it on.",
    intro: "If chewing feels different after a crown or bridge, contact your treating dentist. Describe when the change began and which movements bring it on.",
    sections: [
      {
        "heading": "What to bring",
        "text": "Bring the treatment date, existing records and a short timeline. Mention whether one tooth touches first or whether discomfort continues after chewing."
      },
      {
        "heading": "What the review covers",
        "text": "The dentist can examine the restoration, nearby teeth, gums and bite before discussing whether any adjustment is appropriate. A change in how your bite feels can have several explanations."
      },
      {
        "heading": "When to get urgent help",
        "text": "Seek urgent dental care for facial swelling or suspected infection. If breathing or swallowing is difficult, seek emergency medical care immediately.",
        "urgent": true
      }
    ],
    links: [
      {
        "label": "Request a second opinion",
        "href": "/services/second-opinion/"
      },
      {
        "label": "Digital bite assessment in Cairo",
        "href": "/services/digital-bite-assessment/"
      }
    ],
    sources: [{ label: 'NHS · Urgent symptoms', language: 'en', href: urgentSource }],
  },
  '/services/digital-bite-assessment/': {
    heading: "Digital bite assessment in Cairo",
    title: "Digital bite assessment in Cairo | HS Clinic Cairo",
    description: "A bite assessment looks at how your teeth meet and how your jaw moves. Start by describing what you feel when you close, chew or move your jaw.",
    intro: "A bite assessment looks at how your teeth meet and how your jaw moves. Start by describing what you feel when you close, chew or move your jaw.",
    sections: [
      {
        "heading": "When does a recording help?",
        "text": "Ask which question a recording might answer. The dentist may compare tooth contacts or recorded jaw movement with the examination and your symptoms."
      },
      {
        "heading": "What can a trace tell me?",
        "text": "A tracing alone cannot establish the cause of pain or justify reshaping teeth. Ask what remains uncertain and whether observation or a reversible option is appropriate."
      }
    ],
    links: [
      {
        "label": "Request a second opinion",
        "href": "/services/second-opinion/"
      },
      {
        "label": "Still uncomfortable after dental treatment?",
        "href": "/services/problems-after-dental-treatment/"
      }
    ],
    sources: [{ label: 'NIDCR · Jaw disorders', language: 'en', href: tmdSource }],
  },
  '/services/save-teeth-or-implants/': {
    heading: "Can I keep my teeth or do I need implants?",
    title: "Save teeth or choose implants? | HS Clinic Cairo",
    description: "Before several extractions, ask for a tooth-by-tooth explanation. Individual teeth may have different options within the same treatment plan.",
    intro: "Before several extractions, ask for a tooth-by-tooth explanation. Individual teeth may have different options within the same treatment plan.",
    sections: [
      {
        "heading": "Which teeth could be restored?",
        "text": "Ask about remaining tooth structure, gum support and what the examination and necessary X-rays show. Discuss which findings would change the recommendation."
      },
      {
        "heading": "Compare the full commitment",
        "text": "Ask how keeping a tooth, a bridge, a removable option or an implant would affect cleaning, appointments, risks and future repairs. Bring your proposed plan for a second opinion."
      }
    ],
    links: [
      {
        "label": "Request a second opinion",
        "href": "/services/second-opinion/"
      },
      {
        "label": "Digital bite assessment in Cairo",
        "href": "/services/digital-bite-assessment/"
      }
    ],
    sources: [{ label: 'FDA · Dental implants', language: 'en', href: implantSource }],
  },
  '/services/periodontal-treatment/': {
    heading: 'Gum disease and periodontal treatment',
    title: 'Gum Disease and Periodontal Treatment | HS Clinic Cairo',
    description: 'Learn what bleeding gums can mean, what a gum examination involves, and how treatment and follow-up are planned at HS Clinic in Cairo.',
    intro: 'Bleeding, swollen or receding gums are reasons to book a dental examination. Gum disease affects the tissues supporting the teeth. The dentist checks what is causing your symptoms and how much support the teeth have before discussing treatment.',
    sections: [
      { heading: 'When to get your gums checked', text: 'Book an examination if your gums bleed repeatedly, look red or swollen, pull away from the teeth, or if you notice lasting bad breath or a loose tooth. Gum disease can progress with little pain, so mention changes even if they are mild.' },
      { heading: 'What happens at a gum examination', text: 'The dentist asks about symptoms, medicines, health history and smoking. They examine the gums and may gently measure the spaces around the teeth with a small probe. X-rays may help assess bone support when the dentist considers them appropriate.' },
      { heading: 'How treatment and follow-up are planned', text: 'Depending on the findings, the plan may include cleaning above or below the gum line, changes to home cleaning, and follow-up measurements. Some people need further treatment or referral. The dentist will explain which teeth need monitoring and how often to return.' },
      { heading: 'When to seek urgent care', urgent: true, text: 'Seek urgent dental care if you have painful swelling, pus or fever with dental symptoms. Go to an emergency department if swelling makes it hard to breathe or swallow.' },
    ],
    links: [
      { label: 'How gum health affects dental implant planning', href: '/services/dental-implants/' },
      { label: 'About Dr. Haitham Sharshar', href: '/about/' },
    ],
    sources: [
      { label: 'NIDCR guidance on gum disease', href: gumSource },
      { label: 'NHS dental abscess and emergency guidance', href: urgentSource },
    ],
  },
  '/services/porcelain-veneers/': {
    heading: 'Porcelain veneers and esthetic restorations',
    title: 'Porcelain Veneers and Esthetic Restorations | HS Clinic',
    description: 'Compare porcelain veneers, crowns and other options. Learn about tooth preparation, repair, risks and maintenance before deciding on treatment.',
    intro: 'A porcelain veneer covers the front surface of a tooth. A crown covers the tooth around its sides and biting surface. The condition of the teeth and gums, the bite and your goals help determine which option to consider.',
    sections: [
      { heading: 'When veneers and crowns are considered', text: 'Veneers may be considered for selected changes in colour, shape or small defects at the front of teeth. A crown may be considered when more of the tooth needs restoration. The dentist checks for decay, gum problems, wear and signs of clenching before making a recommendation.' },
      { heading: 'Preparation and other options', text: 'Porcelain veneers often need some enamel removed. Crowns usually need preparation around more of the tooth. Depending on the findings and your goals, options may include composite bonding, whitening, orthodontic treatment, a smaller restoration, or leaving a healthy tooth as it is. Ask how much tooth structure each option would require removing.' },
      { heading: 'Risks, repair and ongoing care', text: 'Possible issues include sensitivity, chipping, cracking, loosening and decay around a restoration. Repairs depend on the material and damage. Replacement may be needed. Keep up with brushing, cleaning between teeth and dental reviews, and ask how grinding or bite forces could affect your plan.' },
    ],
    links: [
      { label: 'How Digital Smile Design supports planning', href: '/digital-smile-design/' },
      { label: 'View existing HS Dental Cases', href: '/gallery/' },
    ],
    sources: [{ label: 'American Dental Association guide to veneers', href: veneersSource }],
  },
};

export const arabicGuides: Record<string, PatientGuide> = {
  '/ar/services/problems-after-dental-treatment/': {
    heading: "مش مرتاح بعد تركيب طربوش أو كوبري؟",
    title: "مش مرتاح بعد تركيب طربوش أو كوبري؟ | عيادة د. هيثم شرشر",
    description: "لو المضغ اتغيّر بعد تركيب طربوش أو كوبري، اتواصل مع طبيبك. وضّح إمتى بدأ الإحساس وإيه اللي بيزوده.",
    intro: "لو المضغ اتغيّر بعد تركيب طربوش أو كوبري، اتواصل مع طبيبك. وضّح إمتى بدأ الإحساس وإيه اللي بيزوده.",
    sections: [
      {
        "heading": "تجهّز إيه للكشف؟",
        "text": "هات تاريخ التركيب وأي أشعة متاحة. حدّد لو فيه سن بيلمس الأول، ولو الألم بيستمر بعد ما تبطّل مضغ."
      },
      {
        "heading": "هنراجع إيه؟",
        "text": "الطبيب بيفحص التركيبة والأسنان المجاورة واللثة وطريقة تلامس الأسنان. الإحساس باختلاف العضّة لوحده ما يحدّدش إن التركيبة محتاجة تعديل."
      },
      {
        "heading": "إمتى تحتاج مساعدة عاجلة؟",
        "text": "تورّم الوجه أو الاشتباه في عدوى يستدعي كشف أسنان عاجل. لو التنفّس أو البلع صعب، اتجه للطوارئ فورًا.",
        "urgent": true
      }
    ],
    links: [
      {
        "label": "اطلب رأي تاني",
        "href": "/ar/services/second-opinion/"
      },
      {
        "label": "تحليل الإطباق الرقمي في القاهرة",
        "href": "/ar/services/digital-bite-assessment/"
      }
    ],
    sources: [{ label: 'NHS (بالإنجليزية)', language: 'en', href: urgentSource }],
  },
  '/ar/services/digital-bite-assessment/': {
    heading: "تحليل الإطباق الرقمي في القاهرة",
    title: "تحليل الإطباق الرقمي في القاهرة | عيادة د. هيثم شرشر",
    description: "تحليل الإطباق بيدرس إزاي أسنانك بتتقابل وفكّك بيتحرك. أول خطوة إنك توصف اللي بتحس بيه وقت القفل والمضغ وتحريك الفك.",
    intro: "تحليل الإطباق بيدرس إزاي أسنانك بتتقابل وفكّك بيتحرك. أول خطوة إنك توصف اللي بتحس بيه وقت القفل والمضغ وتحريك الفك.",
    sections: [
      {
        "heading": "إمتى التسجيل الرقمي يفيد؟",
        "text": "اسأل عن السؤال اللي التسجيل هيساعد في إجابته. الطبيب ممكن يقارن تلامس الأسنان أو حركة الفك المسجّلة بنتائج الكشف ووصفك للأعراض."
      },
      {
        "heading": "هل الرسم البياني يفسّر الألم؟",
        "text": "التسجيل لوحده ما يحدّدش سبب الألم أو يبرّر برد الأسنان. اسأل إيه اللي لسه محتاج توضيح، وهل المتابعة أو اختيار قابل للتراجع يناسب حالتك."
      }
    ],
    links: [
      {
        "label": "اطلب رأي تاني",
        "href": "/ar/services/second-opinion/"
      },
      {
        "label": "مش مرتاح بعد تركيب طربوش أو كوبري؟",
        "href": "/ar/services/problems-after-dental-treatment/"
      }
    ],
    sources: [{ label: 'NIDCR (بالإنجليزية)', language: 'en', href: tmdSource }],
  },
  '/ar/services/save-teeth-or-implants/': {
    heading: "أحافظ على أسناني ولا أعمل زراعة؟",
    title: "أحافظ على أسناني ولا أعمل زراعة؟ | عيادة د. هيثم شرشر",
    description: "قبل قرار خلع أكتر من سن، اطلب شرح حالة كل سن لوحده. حتى لو الخطة واحدة، فرص الحفاظ على كل سن ممكن تختلف.",
    intro: "قبل قرار خلع أكتر من سن، اطلب شرح حالة كل سن لوحده. حتى لو الخطة واحدة، فرص الحفاظ على كل سن ممكن تختلف.",
    sections: [
      {
        "heading": "إيه اللي ممكن نحتفظ بيه؟",
        "text": "اسأل عن الجزء السليم المتبقي من السن، ودعم اللثة والعظم، ونتيجة الفحص والأشعة المطلوبة. اسأل كمان إيه اللي ممكن يغيّر القرار."
      },
      {
        "heading": "قارن الالتزامات بعد العلاج",
        "text": "ناقش الفرق بين الحفاظ على السن والكوبري والتركيبة المتحركة والزراعة من حيث التنظيف والمواعيد والمخاطر والإصلاحات المستقبلية. هات الخطة المقترحة لو عايز رأي تاني."
      }
    ],
    links: [
      {
        "label": "اطلب رأي تاني",
        "href": "/ar/services/second-opinion/"
      },
      {
        "label": "تحليل الإطباق الرقمي في القاهرة",
        "href": "/ar/services/digital-bite-assessment/"
      }
    ],
    sources: [{ label: 'FDA (بالإنجليزية)', language: 'en', href: implantSource }],
  },
  '/ar/services/full-mouth-rehabilitation/': {
    heading: "إعادة تأهيل الفم بالكامل في القاهرة",
    title: "إعادة تأهيل الفم بالكامل في القاهرة | عيادة د. هيثم شرشر",
    description: "لو عندك أسنان متآكلة وأسنان مفقودة وتركيبات قديمة، مهم نفهم علاقتهم ببعض قبل ما نختار علاج كل جزء.",
    intro: "لو عندك أسنان متآكلة وأسنان مفقودة وتركيبات قديمة، مهم نفهم علاقتهم ببعض قبل ما نختار علاج كل جزء.",
    sections: [
      {
        "heading": "إيه الفرق بين تأهيل الفم وزراعة فك كامل؟",
        "text": "تأهيل الفم بيجمع تقييم الأسنان الموجودة والمفقودة واللثة والعضّة في خطة واحدة. ممكن يشمل ترميم بعض الأسنان وتعويض غيرها. زراعة الفك الكامل تخص تعويض أسنان فك كامل بدعم من الغرسات."
      },
      {
        "heading": "إزاي بنرتّب مراحل العلاج؟",
        "text": "اطلب توضيح المشكلة اللي محتاجة تدخل أولًا، والأسنان اللي ممكن نحافظ عليها، وإمتى نراجع المضغ والراحة قبل التركيبات النهائية. عدد الزيارات بيتحدد بعد الفحص."
      },
      {
        "heading": "إيه اللي أجيبه معايا؟",
        "text": "هات أي خطط علاج سابقة وأشعة موجودة وقائمة الأدوية. حدّد أولوياتك في المضغ والشكل والتنظيف، واسأل عن المتابعة بعد كل مرحلة."
      }
    ],
    links: [
      {
        "label": "اطلب رأي تاني",
        "href": "/ar/services/second-opinion/"
      },
      {
        "label": "أحافظ على أسناني ولا أعمل زراعة؟",
        "href": "/ar/services/save-teeth-or-implants/"
      },
      {
        "label": "زراعة الفك بالكامل في القاهرة",
        "href": "/ar/services/full-arch-rehabilitation/"
      }
    ],
    sources: [{ label: 'NIDCR (بالإنجليزية)', language: 'en', href: gumSource }],
  },
  '/ar/services/full-arch-rehabilitation/': {
    heading: "زراعة الفك بالكامل في القاهرة",
    title: "زراعة الفك بالكامل في القاهرة | عيادة د. هيثم شرشر",
    description: "لو بتفكّر في تعويض أسنان الفك العلوي أو السفلي بالكامل، اسأل عن الأسنان المتبقية والبدائل قبل اختيار نوع التركيبة أو عدد الغرسات.",
    intro: "لو بتفكّر في تعويض أسنان الفك العلوي أو السفلي بالكامل، اسأل عن الأسنان المتبقية والبدائل قبل اختيار نوع التركيبة أو عدد الغرسات.",
    sections: [
      {
        "heading": "هل لازم أخلع كل الأسنان؟",
        "text": "القرار بيعتمد على فحص كل سن ودعم اللثة والعظم والأشعة المناسبة وحالتك الصحية. اطلب شرح أسباب الخلع والبدائل المتاحة قبل الموافقة."
      },
      {
        "heading": "تركيبة ثابتة ولا متحركة؟",
        "text": "ناقش مع الطبيب إزاي هتنظّف تحت التركيبة، ومين هيقدر يفكّها، وإيه اللي ممكن يحتاج صيانة. اسأل عن التعويض المؤقت أثناء الالتئام."
      },
      {
        "heading": "قبل السفر للقاهرة",
        "text": "اتأكد من مواعيد الفحص والمتابعة ومين هيتابعك بعد الرجوع. ما تعتمدش على موعد تسليم نهائي قبل الكشف وتحديد مراحل العلاج."
      }
    ],
    links: [
      {
        "label": "اطلب رأي تاني",
        "href": "/ar/services/second-opinion/"
      },
      {
        "label": "أحافظ على أسناني ولا أعمل زراعة؟",
        "href": "/ar/services/save-teeth-or-implants/"
      },
      {
        "label": "إعادة تأهيل الفم بالكامل في القاهرة",
        "href": "/ar/services/full-mouth-rehabilitation/"
      }
    ],
    sources: [{ label: 'FDA (بالإنجليزية)', language: 'en', href: implantSource }],
  },
  '/ar/gallery/': {
    heading: 'صور حالات قبل العلاج وبعده',
    title: 'صور حالات الأسنان قبل وبعد | عيادة د. هيثم شرشر',
    description: 'قارن صور الحالات المصرّح بعرضها واعرف إيه اللي محتاج فحص قبل اختيار خطة علاجك.',
    intro: 'كل حالة منشورة بموافقة موثقة. اختار قبل أو بعد للمقارنة. الصورة بتوضح الشكل، لكن معرفة التشخيص والبدائل والمخاطر محتاجة فحص.',
    sections: [],
    links: [{ label: 'شوف مثال لتقييم مكتوب', href: '/ar' + assessmentPath + '#summary' }],
  },
  '/ar/': {
    heading: 'تقييم وعلاج حالات الأسنان المعقّدة في القاهرة',
    title: 'تقييم حالات الأسنان المعقّدة في القاهرة | عيادة د. هيثم شرشر',
    description: 'اطلب رأيًا تانيًا قبل خلع أسنان متعددة أو تغيير تركيبات كبيرة، وتعرّف على خدمات الأسنان في عيادة د. هيثم شرشر بزهراء المعادي.',
    intro: 'مع د. هيثم شرشر في زهراء المعادي، نراجع الأسنان واللثة والعضّة قبل ما نناقش زراعة الأسنان أو تحليل الإطباق الرقمي أو إعادة تأهيل الفم بالكامل.',
    sections: [{ heading: 'ابدأ بالسؤال اللي يهمك', text: 'لو عندك سن مفقود، أو نزيف في اللثة، أو سؤال عن شكل الأسنان، أو ألم في الفك، اقرأ الدليل المناسب ثم احجز موعدًا للكشف لمناقشة حالتك.' }],
    links: [
      { label: 'مش مرتاح بعد التركيبات؟', href: '/ar/services/problems-after-dental-treatment/' },
      { label: 'تحليل الإطباق الرقمي', href: '/ar/services/digital-bite-assessment/' },
      { label: 'أحافظ على أسناني ولا أعمل زراعة؟', href: '/ar/services/save-teeth-or-implants/' },
      { label: 'إعادة تأهيل الفم بالكامل', href: '/ar/services/full-mouth-rehabilitation/' },
      { label: 'زراعة الفك بالكامل', href: '/ar/services/full-arch-rehabilitation/' },
      { label: 'صور قبل العلاج وبعده', href: '/ar/gallery/' },
      { label: 'زراعة الأسنان', href: '/ar/services/dental-implants/' },
      { label: 'علاج اللثة', href: '/ar/services/periodontal-treatment/' },
      { label: 'الفينير وترميمات الأسنان التجميلية', href: '/ar/services/porcelain-veneers/' },
      { label: 'تقييم ألم الفك ومفصل الفك', href: '/ar/services/tmj-tmd-treatment/' },
      { label: 'ترتيب زيارة أسنان للقاهرة من السعودية', href: '/ar' + saudiVisitPath },
    ],
  },
  ['/ar' + saudiVisitPath]: {
    heading: 'نازل مصر من السعودية وعندك خطة أسنان؟',
    title: 'ترتيب زيارة أسنان للقاهرة من السعودية | عيادة د. هيثم شرشر',
    description: 'اعرف إزاي ترتّب كشف الأسنان في القاهرة أثناء زيارة مصر، وإيه اللي بيحتاج فحص حضوري وإزاي تنسّق المتابعة بعد الرجوع.',
    intro: 'لو عندك زيارة لمصر بالفعل وعايز تراجع خطة خلع أو تركيبات أو زراعة، ابدأ بالسؤال عن موعد كشف يناسب زيارتك في زهراء المعادي.',
    sections: [
      { heading: 'قبل ما تسافر', text: 'اسأل عن المواعيد المتاحة، ورسم التقييم واللي بيشمله، وإيه السجلات الموجودة معاك اللي ممكن تجيبها. خلّي أول رسالة لترتيب الموعد من غير ملفات طبية أو بيانات مريض.' },
      { heading: 'أثناء وجودك في القاهرة', text: 'الكشف والسجلات المناسبة يساعدوا الطبيب يناقش معاك البدائل والوقت المتوقع لكل مرحلة بعد تحديدها. اتفق مع العيادة قبل ترتيب رحلة على أساس علاج بعينه.' },
      { heading: 'قبل ما ترجع', text: 'اطلب ملخّص الخيارات والخطوة الجاية. لو احتجت متابعة في السعودية، اتفق مين الطبيب اللي هيتابع وإيه المعلومات اللي يتشاركها مع عيادة القاهرة بموافقتك.' },
      { heading: 'لو محتاج رعاية عاجلة', text: 'اطلب المساعدة من طبيب أو خدمة طبية قريبة منك من غير انتظار السفر أو الرد على الرسالة.', urgent: true },
    ],
    links: [
      { label: 'الرأي التاني للحالات المعقّدة ونموذج الملخّص', href: '/ar' + assessmentPath },
      { label: 'عنوان العيادة وطرق الاتصال', href: '/ar/contact/' },
    ],
  },
  '/ar/about/': {
    heading: 'د. هيثم شرشر',
    title: 'عن د. هيثم شرشر | عيادة الأسنان في القاهرة',
    description: 'تعرف على د. هيثم شرشر في زهراء المعادي، ومجالات عمله في علاج اللثة وزراعة الأسنان وترميمها، وما يحدث في الزيارة الأولى.',
    intro: 'د. هيثم شرشر يقود فريق العيادة في زهراء المعادي بالقاهرة. من مجالات عمله علاج اللثة، وتخطيط زراعة الأسنان، وترميمات الأسنان التجميلية والفينير الخزفي، والعلاج التحفظي لمشكلات مفصل الفك وعضلات المضغ.',
    sections: [
      { heading: 'جراحات اللثة التجميلية وتصميم الابتسامة وعلاج الفك', text: 'يشمل عمل د. هيثم شرشر أيضًا جراحات اللثة التجميلية وتصميم الابتسامة الرقمي. ومع اضطرابات مفصل الفك وعضلات المضغ، يناقش خيارات العلاج التحفظي، وقد يقترح جهاز إطباق Neuro-Bite مصنوع على مقاس الأسنان لبعض الحالات بعد الكشف.' },
      { heading: 'إيه اللي يحصل في أول زيارة؟', text: 'الدكتور يسمع شكواك ويراجع تاريخك الصحي ويفحص الأسنان واللثة والفك. لو كانت هناك حاجة لأشعة أو صور أو سجلات أخرى، يشرح لك السبب. قبل الموافقة على العلاج، تقدر تسأل عن الخيارات والمخاطر والبدائل والوقت المتوقع والمتابعة.' },
      {
        heading: michiganSplintPublication.ar.heading,
        text: `${michiganSplintPublication.ar.description} ${michiganSplintPublication.ar.patientContext}`,
        reference: { label: michiganSplintPublication.ar.link, href: michiganSplintPublication.href, language: 'en' },
      },
      { heading: 'البحث والتعليم', text: 'شارك د. هيثم شرشر في تأليف دراسة منشورة عن استخدام الواقع الافتراضي في تدريب أطباء الأسنان على تحضير الأسنان للترميم. وللقراءة عن التخطيط للترميمات الأمامية، يمكنك الاطلاع على مقال مطابقة اللون المنشور على منصة Digital Dentistry Schoology.' },
    ],
    links: [
      { label: 'تخطيط زراعة الأسنان', href: '/ar/services/dental-implants/' },
      { label: 'علاج اللثة', href: '/ar/services/periodontal-treatment/' },
      { label: 'الفينير والترميمات', href: '/ar/services/porcelain-veneers/' },
      { label: 'العلاج التحفظي لألم الفك', href: '/ar/services/tmj-tmd-treatment/' },
      { label: 'دليل جهاز Neuro-Bite (بالإنجليزية)', href: '/services/neuro-bite-splint/', language: 'en' },
    ],
    sources: [
      { label: 'الدراسة المنشورة عن تدريب ترميم الأسنان (بالإنجليزية)', href: researchSource, language: 'en' },
      { label: 'مقال عن مطابقة لون الأسنان الأمامية (بالإنجليزية)', href: educationSource, language: 'en' },
    ],
  },
  '/ar/services/': {
    heading: 'خدمات الأسنان والتخطيط للعلاج',
    title: 'خدمات الأسنان في زهراء المعادي | عيادة هيثم شرشر',
    description: 'أدلة للمرضى عن زراعة الأسنان وعلاج اللثة والفينير وتقييم ألم الفك. تعرف على الخيارات واحجز موعدًا للكشف في زهراء المعادي.',
    intro: 'اختار الدليل الأقرب لسؤالك. الكشف يوضح سبب المشكلة، وإيه الخيارات المناسبة، وهل تحتاج سجلات أو صور تساعد في التخطيط.',
    sections: [{ heading: 'اختيار خطة العلاج', text: 'تناقش مع الطبيب حالة الأسنان واللثة والعضّة، والبدائل، ومخاطر كل اختيار، وما يحتاجه من عناية ومتابعة بعد العلاج.' }],
    links: [
      { label: 'مش مرتاح بعد التركيبات؟', href: '/ar/services/problems-after-dental-treatment/' },
      { label: 'تحليل الإطباق الرقمي', href: '/ar/services/digital-bite-assessment/' },
      { label: 'أحافظ على أسناني ولا أعمل زراعة؟', href: '/ar/services/save-teeth-or-implants/' },
      { label: 'إعادة تأهيل الفم بالكامل', href: '/ar/services/full-mouth-rehabilitation/' },
      { label: 'زراعة الفك بالكامل', href: '/ar/services/full-arch-rehabilitation/' },
      { label: 'تقييم الحالات المعقّدة ورأي تاني', href: '/ar' + assessmentPath },
      { label: 'تخطيط زراعة الأسنان', href: '/ar/services/dental-implants/' },
      { label: 'علاج اللثة', href: '/ar/services/periodontal-treatment/' },
      { label: 'الفينير وترميمات الأسنان التجميلية', href: '/ar/services/porcelain-veneers/' },
      { label: 'ألم الفك واضطرابات مفصل الفك', href: '/ar/services/tmj-tmd-treatment/' },
      { label: 'تصميم الابتسامة الرقمي (بالإنجليزية)', href: '/digital-smile-design/', language: 'en' },
    ],
  },
  '/ar/services/dental-implants/': {
    heading: 'تخطيط زراعة الأسنان',
    title: 'تخطيط زراعة الأسنان في القاهرة | عيادة هيثم شرشر',
    description: 'تعرف على تقييم اللثة والعظم والعضّة قبل زراعة الأسنان، والبدائل وخطوات العناية، وإيه اللي تناقشه مع الطبيب في الكشف.',
    intro: 'زرعة الأسنان جزء يثبت في عظم الفك لدعم سن بديل أو تركيبة. لو عندك سن مفقود أو أكثر، يساعد الكشف في تحديد ما إذا كانت الزراعة أو بديل آخر مناسبًا لك.',
    sections: [
      { heading: 'إيه اللي الطبيب بيفحصه قبل الزراعة؟', text: 'يفحص الطبيب اللثة والعظم والأسنان الموجودة وطريقة إطباق الأسنان، ويسألك عن صحتك والأدوية والتدخين. قد تساعد الأشعة عند الحاجة. لو عندك أشعة أو تقارير حديثة، خذها معك للكشف.' },
      { heading: 'صحة اللثة وشكل السن البديل', text: 'مكان السن المقترح وشكله مرتبطان بحالة اللثة والعظم والأسنان المجاورة. أحيانًا تحتاج اللثة لعلاج قبل الزراعة. تناقش مع الطبيب الخيارات الأخرى، مثل الجسر أو التركيبة المتحركة، ومدة العلاج المتوقعة واحتياجات الالتئام.' },
      { heading: 'العناية بعد التركيب', text: 'اسأل عن طريقة تنظيف المنطقة، والمتابعة اللازمة، ومتى تتواصل مع الطبيب لو لاحظت نزيفًا أو تورمًا أو حركة في التركيبة. المناقشة عن بُعد خطوة مبدئية، والقرار بعد الفحص.' },
    ],
    links: [{ label: 'فحص اللثة وعلاجها', href: '/ar/services/periodontal-treatment/' }],
  },
  '/ar/services/periodontal-treatment/': {
    heading: 'علاج اللثة والأنسجة الداعمة للأسنان',
    title: 'علاج اللثة في القاهرة | عيادة د. هيثم شرشر',
    description: 'متى يحتاج نزيف اللثة لكشف؟ تعرف على فحص اللثة وقياس الجيوب وخيارات العلاج والمتابعة ومتى تحتاج رعاية عاجلة.',
    intro: 'لو اللثة بتنزف أو بتتورم أو بتنكشف أجزاء من جذور الأسنان، احجز كشف أسنان. أمراض اللثة تصيب الأنسجة المحيطة بالأسنان وقد تؤثر على العظم اللي بيثبتها.',
    sections: [
      { heading: 'إمتى تكشف على اللثة؟', text: 'لو النزيف بيتكرر، أو اللثة حمرا أو متورمة، أو عندك رائحة فم مستمرة، أو سن بدأ يتحرك. ممكن المشكلة تتطور بألم بسيط، فاذكر أي تغيّر لاحظته.' },
      { heading: 'إيه اللي يحصل في كشف اللثة؟', text: 'الطبيب يسألك عن الأعراض والأدوية والحالة الصحية والتدخين، ويفحص اللثة. ممكن يقيس الفراغات حول الأسنان بأداة صغيرة، ويطلب أشعة لو محتاج يقيّم العظم الداعم.' },
      { heading: 'اختيار العلاج والمتابعة', text: 'حسب نتيجة الكشف، ممكن تحتاج تنظيف فوق أو تحت حافة اللثة، وتعديل طريقة التنظيف في البيت، وقياسات في زيارات المتابعة. بعض الحالات تحتاج علاج إضافي أو إحالة. الطبيب يحدد مواعيد المتابعة حسب حالتك.' },
      { heading: 'إمتى تطلب رعاية عاجلة؟', urgent: true, text: 'لو مع أعراض الأسنان فيه تورم مؤلم أو صديد أو حرارة، اطلب رعاية أسنان عاجلة. لو التورم مسبب صعوبة في التنفس أو البلع، توجّه للطوارئ.' },
    ],
    links: [{ label: 'دور صحة اللثة في تخطيط زراعة الأسنان', href: '/ar/services/dental-implants/' }],
    sources: [
      { label: 'دليل أمراض اللثة (بالإنجليزية)', href: gumSource, language: 'en' },
      { label: 'إرشادات خراج الأسنان والحالات العاجلة (بالإنجليزية)', href: urgentSource, language: 'en' },
    ],
  },
  '/ar/services/porcelain-veneers/': {
    heading: 'الفينير الخزفي وترميمات الأسنان التجميلية',
    title: 'الفينير الخزفي وترميمات الأسنان | عيادة هيثم شرشر',
    description: 'اعرف الفرق بين الفينير الخزفي والتاج، ومتى تناقش الحشوات التجميلية أو بدائل أخرى، وإيه المتوقع من التحضير والعناية والمتابعة.',
    intro: 'الفينير الخزفي قشرة بتغطي السطح الأمامي للسن. التاج، أو الطربوش، بيغطي جوانب السن وسطح المضغ. الطبيب يفحص السن واللثة والعضّة ويسألك عن التغيير اللي يهمك قبل اختيار النوع المناسب.',
    sections: [
      { heading: 'إمتى يكون كل اختيار مناسب؟', text: 'ممكن تناقش الفينير لتغييرات معينة في لون أو شكل الأسنان الأمامية، أو لإصلاح عيوب صغيرة. لو جزء أكبر من السن يحتاج ترميم، ممكن يكون التاج أحد الخيارات. قبل القرار، الطبيب يقيّم التسوس واللثة وتآكل الأسنان أو الضغط عليها.' },
      { heading: 'تحضير السن والبدائل', text: 'الفينير الخزفي غالبًا يحتاج إزالة جزء من مينا السن، والتاج عادةً يحتاج تحضير جزء أكبر. حسب الحالة، البدائل ممكن تشمل ترميم بالكمبوزيت، تبييض، تقويم، ترميم أصغر، أو ترك السن السليم زي ما هو. اسأل الطبيب عن مقدار التحضير المطلوب في كل اختيار.' },
      { heading: 'المخاطر والإصلاح والعناية', text: 'ممكن تحصل حساسية، أو شرخ أو كسر، أو يفك الترميم، أو يظهر تسوس عند الحواف. إمكانية الإصلاح تعتمد على الخامة وحجم التلف، وأحيانًا يلزم استبدال الترميم. حافظ على تنظيف الأسنان وما بينها والمتابعة، واسأل عن تأثير الضغط على الأسنان.' },
    ],
    links: [
      { label: 'دور تصميم الابتسامة الرقمي في التخطيط (بالإنجليزية)', href: '/digital-smile-design/', language: 'en' },
      { label: 'معرض حالات العيادة (بالإنجليزية)', href: '/gallery/', language: 'en' },
    ],
    sources: [{ label: 'دليل الجمعية الأمريكية لطب الأسنان عن الفينير (بالإنجليزية)', href: veneersSource, language: 'en' }],
  },
  '/ar/services/tmj-tmd-treatment/': {
    heading: 'تقييم ألم الفك واضطرابات مفصل الفك',
    title: 'تقييم ألم الفك ومفصل الفك | عيادة هيثم شرشر',
    description: 'تعرف على تقييم ألم مفصل الفك وعضلات المضغ، والخيارات التحفظية، وإمتى تناقش استخدام جهاز إطباق مخصص مع طبيب الأسنان.',
    intro: 'لو بتحس بألم مع المضغ، أو صعوبة في فتح الفم، أو إرهاق في عضلات الفك، اشرح للطبيب إمتى الأعراض بدأت وإيه اللي بيزودها. الكشف يساعد في التمييز بين مشكلات مفصل الفك وعضلات المضغ وأسباب أخرى.',
    sections: [
      { heading: 'الكشف واختيار الفحوصات', text: 'الطبيب يسأل عن الألم والعادات والإصابات وعلاجات سابقة، ويفحص حركة الفك والعضلات والأسنان. لو معك أشعة أو سجلات سابقة خذها معك. اختيار أي فحص إضافي يعتمد على الكشف.' },
      { heading: 'العلاج التحفظي', text: 'الخيارات ممكن تشمل تمارين الفك، وتعديل عادات الضغط على الأسنان، والعلاج الطبيعي، ودعم تغيير السلوك. جهاز الإطباق المتحرك ممكن يناسب بعض الحالات بعد الفحص. يحتاج ضبط ومتابعة، ولو الألم زاد أو حسيت بتغيّر في العضّة، أوقف استخدامه واتصل بطبيب الأسنان. الدليل على تخفيف الألم بالأجهزة ما زال محدودًا.' },
    ],
    links: [{ label: 'دليل جهاز Neuro-Bite المخصص (بالإنجليزية)', href: '/services/neuro-bite-splint/', language: 'en' }],
    sources: [{ label: 'دليل اضطرابات مفصل الفك (بالإنجليزية)', href: tmdSource, language: 'en' }],
  },
  '/ar/contact/': {
    heading: 'احجز موعدًا للكشف',
    title: 'احجز كشف أسنان في زهراء المعادي | عيادة هيثم شرشر',
    description: 'رقم حجز عيادة د. هيثم شرشر، وعنوانها في الشطر العاشر بزهراء المعادي، ومعلومات الوصول للمدخل الخاص في الدور الأرضي.',
    intro: 'اتصل بالعيادة للاستفسار عن المواعيد وترتيب الكشف. لو عندك أشعة أو تقارير سابقة، اسأل فريق العيادة إيه المناسب تجيبه معك.',
    sections: [],
  },
};
