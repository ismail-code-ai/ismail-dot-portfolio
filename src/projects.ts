import type { Locale } from './content'

type Translation = Record<Locale, string>

export type Capture = {
  src: string
  width: number
  height: number
  alt: Translation
}

type Story = {
  summary: string
  introduction: string
  sections: { heading: string, text: string }[]
}

export type Project = {
  id: string
  path: string
  title: string
  tools: string[]
  cover: Capture
  detail?: Capture
  source?: string
  story: Record<Locale, Story>
}

export const projects: Project[] = [
  {
    id: 'dotify',
    path: '/work/dotify-studio',
    title: 'DOTIFY STUDIO',
    tools: ['React', 'TypeScript', 'Three.js', 'GSAP'],
    source: 'https://github.com/ismail-code-ai/dotify-studio',
    cover: {
      src: '/dotify.webp', width: 1536, height: 660,
      alt: {
        en: 'Orbital Bloom in the DOTIFY editor, with source presets on the left and particle controls on the right',
        ar: 'تصميم Orbital Bloom في محرّر DOTIFY، بين قائمة المصادر على اليسار وإعدادات النقط على اليمين',
      },
    },
    detail: {
      src: '/dotify-3d.webp', width: 1440, height: 900,
      alt: {
        en: 'White and orange points trace a knot in DOTIFY’s 3D workspace',
        ar: 'نقط بيضاء وبرتقالية كترسم عقدة داخل مساحة العمل ثلاثية الأبعاد في DOTIFY',
      },
    },
    story: {
      en: {
        summary: 'A particle editor for the browser. Turn a photo, a word or a 3D model into a moving image, then take it into a website.',
        introduction: 'How do you move thousands of dots from one image to another and still recognise both? I built a browser editor to compose, animate and export those points.',
        sections: [
          {
            heading: 'Start with a source',
            text: 'I gave photos, lettering and logos the same controls. Once the editor turns a source into points, I can change the density, size and colour, then drag a divider to compare the result with the original.',
          },
          {
            heading: 'Give every point a destination',
            text: 'I pair points from two sources and store their positions, sizes and colours in typed arrays. Moving backward through the timeline takes each point home along the same path.',
          },
          {
            heading: 'Take the motion into a page',
            text: 'I added a standalone HTML export and code packages for JavaScript, React, Three.js and GSAP. For video, the available formats depend on the browser’s encoder. The editable project stays in the browser unless you save a copy.',
          },
        ],
      },
      ar: {
        summary: 'محرّر للنقط كيخدم فالمتصفح. حوّل صورة أو كلمة أو مجسّم ثلاثي الأبعاد إلى مشهد متحرّك، واستعملو فموقعك.',
        introduction: 'كيفاش نحرّك آلاف النقط من صورة لصورة، وتبقى كل وحدة فيهم واضحة؟ بنيت محرّر فالمتصفح باش نركّب هاد النقط ونحرّكها ونصدّرها.',
        sections: [
          {
            heading: 'البداية من المصدر',
            text: 'صمّمت نفس أدوات التحكّم للصور والكتابة والشعارات. منين كيتحوّل المصدر لنقط، نقدر نضبط الكثافة والحجم واللون، ونجرّ الفاصل باش نقارن النتيجة بالأصل.',
          },
          {
            heading: 'لكل نقطة وجهة',
            text: 'كنربط كل نقطة من المصدر الأول بنقطة فالثاني، وكنخزّن المواقع والأحجام والألوان فمصفوفات رقمية. منين كنرجع فالخط الزمني، كل نقطة كترجع لبلاصتها من نفس المسار.',
          },
          {
            heading: 'من المحرّر للموقع',
            text: 'ضفت إمكانية تصدير صفحة HTML مستقلة أو كود باستعمال JavaScript وReact وThree.js وGSAP. صيغ الفيديو المتاحة كتختلف حسب المتصفح. المشروع القابل للتعديل كيبقى فالمتصفح إلا إذا حفظتي نسخة عندك.',
          },
        ],
      },
    },
  },
  {
    id: 'memoires',
    path: '/work/ww2-presentation',
    title: 'MÉMOIRES',
    tools: ['React', 'TypeScript', 'GSAP', 'HTML5 video'],
    cover: {
      src: '/memoires.webp', width: 1000, height: 563,
      alt: {
        en: 'The final chapter of MÉMOIRES, with a photograph, a map and a timeline of events in 1945',
        ar: 'الفصل الأخير من MÉMOIRES مع صورة وخريطة وخط زمني لأحداث 1945',
      },
    },
    story: {
      en: {
        summary: 'An educational documentary about the Second World War. Follow eight chapters by scrolling, or read the text edition at your own pace.',
        introduction: 'I turned a classroom presentation about 1939–1945 into a web documentary. A presenter can move between chapters while a reader can stop at a date, a map or a passage.',
        sections: [
          {
            heading: 'A timeline you can revisit',
            text: 'I arranged the story in eight chapters, each anchored to dates, places and events. Scrolling seeks through muted video, so moving back through the text also takes you back to the corresponding moment in the film.',
          },
          {
            heading: 'Three ways through the story',
            text: 'I built a chapter index and a presentation mode for the classroom. A separate reading edition keeps the full text available without motion, even when JavaScript is off.',
          },
          {
            heading: 'Where the images come from',
            text: 'The films use AI to reconstruct scenes. They are not archival footage. Photo sources in chapters one through seven still need verification.',
          },
        ],
      },
      ar: {
        summary: 'وثائقي تعليمي على الحرب العالمية الثانية. تنقّل بين ثمانية فصول بالتمرير، أو قرا النسخة النصّية بالوتيرة اللي تناسبك.',
        introduction: 'حوّلت عرضاً مدرسياً على الفترة بين 1939 و1945 لوثائقي تفاعلي. المقدم يقدر يتنقّل بين الفصول، والقارئ يقدر يوقف عند تاريخ أو خريطة أو فقرة.',
        sections: [
          {
            heading: 'خط زمني تقدر ترجع ليه',
            text: 'قسّمت الحكاية لثمانية فصول مرتبطة بالتواريخ والأماكن والأحداث. ربطت الفيديو الصامت بالتمرير، باش منين ترجع لفقرة سابقة ترجع معاها لنفس اللحظة فالفيلم.',
          },
          {
            heading: 'ثلاث طرق لمتابعة الحكاية',
            text: 'صمّمت فهرساً للفصول ووضعاً للعرض فالقسم. وضفت نسخة مستقلة للقراءة فيها النص كامل بلا حركة، حتى إلا كان JavaScript معطّل.',
          },
          {
            heading: 'مصادر الصور والأفلام',
            text: 'المشاهد فالأفلام تعاودات بالذكاء الاصطناعي وماشي لقطات من الأرشيف. مصادر الصور فالفصول من الأول للسابع ما زال خاصها التحقّق.',
          },
        ],
      },
    },
  },
  {
    id: 'pulseform',
    path: '/work/pulseform-js',
    title: 'Pulseform',
    tools: ['JavaScript', 'HTML', 'CSS'],
    cover: {
      src: '/pulseform.webp', width: 1000, height: 694,
      alt: {
        en: 'The Pulseform service selector with four controls around a gold hand',
        ar: 'واجهة اختيار الخدمات في Pulseform بأربع أدوات حول يد ذهبية',
      },
    },
    detail: {
      src: '/pulseform-mobile.webp', width: 390, height: 844,
      alt: {
        en: 'Pulseform on a phone with Web design selected below the illustration',
        ar: 'واجهة Pulseform على الهاتف مع اختيار تصميم المواقع تحت الرسم',
      },
    },
    story: {
      en: {
        summary: 'A concept for a design and motion studio. Four services orbit a hand, and visitors can save a project brief to their device.',
        introduction: 'I built a studio concept in plain JavaScript to explore how an illustration could work as a menu. The studio and the client projects shown here are fictional.',
        sections: [
          {
            heading: 'The hand is a menu',
            text: 'I mapped scroll progress to the position of four service controls. As one comes into focus, the light on the hand and the service description change together. I used CSS transforms and browser APIs for the movement.',
          },
          {
            heading: 'Choose a service directly',
            text: 'Each service is also a button. You can tap it, use the arrow keys or jump to either end with Home and End. With reduced motion, the choices stay in place.',
          },
          {
            heading: 'A brief you can keep',
            text: 'I made the form assemble the answers into a plain text file on the visitor’s device. The visitor can edit and share it later. The form sends nothing to a server or an inbox.',
          },
        ],
      },
      ar: {
        summary: 'تصوّر لموقع استوديو تصميم وحركة. أربع خدمات كيدورو حول يد، والزائر يقدر يحفظ ملخّص المشروع فجهازو.',
        introduction: 'بنيت هاد التصوّر بجافاسكريبت باش نجرّب كيفاش رسم يقدر يخدم كقائمة. الاستوديو ومشاريع العملاء اللي كيبانو فيه خياليين.',
        sections: [
          {
            heading: 'اليد هي القائمة',
            text: 'ربطت موضع أربعة أزرار ديال الخدمات بتقدّم التمرير. منين كتختار خدمة، كيتبدّل الضوء على اليد والوصف فنفس الوقت. استعملت تحويلات CSS وإمكانيات المتصفح للحركة.',
          },
          {
            heading: 'اختيار مباشر',
            text: 'كل خدمة عندها زر. تقدر تضغط عليه أو تستعمل أسهم لوحة المفاتيح، ومفتاحي Home وEnd باش تمشي للأول أو الأخير. مع تقليل الحركة كتبقى الاختيارات ثابتة.',
          },
          {
            heading: 'ملخّص يبقى عندك',
            text: 'صمّمت الاستمارة باش تجمع الأجوبة فملف نصّي على جهاز الزائر. يقدر يعدّلو ويشاركو من بعد. الاستمارة ما كترسل والو للسيرفر أو للبريد الإلكتروني.',
          },
        ],
      },
    },
  },
  {
    id: 'nova-cinema',
    path: '/work/nova-cinema',
    title: 'NOVA CINEMA',
    tools: ['Next.js', 'TypeScript', 'PostgreSQL', 'FFmpeg'],
    cover: {
      src: '/nova-cinema.webp', width: 1000, height: 1052,
      alt: {
        en: 'NOVA’s media bin, caption controls and timeline around a vertical clip of synthetic test footage',
        ar: 'مكتبة الوسائط وأدوات النص والخط الزمني في NOVA حول مقطع عمودي اصطناعي للاختبار',
      },
    },
    story: {
      en: {
        summary: 'A private video editor for cutting footage, adding captions and rendering MP4 files on a local machine.',
        introduction: 'I built a self-hosted workspace for footage I import myself. The editor and the render queue share a project, so I can keep cutting while an earlier version exports.',
        sections: [
          {
            heading: 'From a clip to a cut',
            text: 'I brought the media bin, clip inspector and timeline into one view. I can split and reorder clips, set the in and out points, then add a caption or a fade. The image shows synthetic footage used to test the editor.',
          },
          {
            heading: 'Keep each render stable',
            text: 'When I queue an export, the editor saves a snapshot of the cut in PostgreSQL. A local FFmpeg worker uses that snapshot to render an MP4 in landscape, portrait or square format. Later edits belong to the next export.',
          },
          {
            heading: 'What runs locally',
            text: 'The workflow needs local file storage, PostgreSQL and FFmpeg. I can preview individual clips. Continuous playback across the full timeline, additional tracks and transitions between clips are still unfinished.',
          },
        ],
      },
      ar: {
        summary: 'محرّر فيديو خاص لتقطيع المقاطع وإضافة النصوص وتصدير ملفات MP4 على جهاز محلي.',
        introduction: 'بنيت مساحة كنستضيفها محلياً باش نعدّل المقاطع اللي كنستورد بنفسي. المحرّر وقائمة التصدير كيستعملو نفس المشروع، ونقدر نكمل المونتاج ونسخة سابقة كتصدّر.',
        sections: [
          {
            heading: 'من المقطع للمونتاج',
            text: 'جمعت مكتبة الوسائط وإعدادات المقطع والخط الزمني فواجهة وحدة. نقدر نقسّم المقاطع ونرتّبها، نحدّد البداية والنهاية ونضيف نص أو تلاشي تدريجي. الفيديو اللي فالصورة اصطناعي واستعملتو للاختبار.',
          },
          {
            heading: 'نسخة ثابتة لكل تصدير',
            text: 'منين كنطلب التصدير، المحرّر كيحفظ نسخة من المونتاج في PostgreSQL. أداة FFmpeg كتستعمل هاد النسخة محلياً باش تخرّج ملف MP4 أفقي أو عمودي أو مربّع. التغييرات الجديدة كتبقى للتصدير الجاي.',
          },
          {
            heading: 'شنو كيخدم محلياً',
            text: 'الخدمة كتحتاج تخزين محلّي للملفات وPostgreSQL وFFmpeg. نقدر نعاين كل مقطع بوحدو. المعاينة المتواصلة للخط الزمني كامل والمسارات الإضافية والانتقالات بين المقاطع ما زال ما كملوش.',
          },
        ],
      },
    },
  },
]

export function projectAt(pathname: string) {
  const path = pathname.replace(/\/(index\.html)?$/, '')
  return projects.find(project => project.path === path)
}
