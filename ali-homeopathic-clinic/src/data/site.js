// All clinic content lives here. Every text has Urdu (ur) and English (en).

export const site = {
  name: { ur: 'علی ہومیوپیتھک کلینک', en: 'Ali Homeopathic Clinic' },

  doctor: {
    name: { ur: 'ہومیوپیتھک ڈاکٹر عارف حسین', en: 'Dr Arif Hussain' },
    qualifications: { ur: 'ڈی ایچ ایم ایس، آر ایچ ایم پی', en: 'DHMS, RHMP' },
    registrations: ['NCH REG # 151101', 'PHC REG # R-97428'],
  },

  metaDescription:
    'علی ہومیوپیتھک کلینک، شادمان ٹاؤن راولپنڈی۔ ڈاکٹر عارف حسین سے مشورہ۔ | Ali Homeopathic Clinic in Shadman Town, Rawalpindi. Consultations with Dr Arif Hussain.',

  tagline: {
    ur: 'آپ اور آپ کے خاندان کے لیے نرم اور ذاتی ہومیوپیتھک علاج',
    en: 'Gentle, personal homeopathic care for you and your family',
  },
  intro: {
    ur: 'ہر مشورہ توجہ سے سننے سے شروع ہوتا ہے۔ علاج تجویز کرنے سے پہلے ہم آپ کی صحت کی تاریخ اور روزمرہ زندگی کو سمجھنے کے لیے پورا وقت دیتے ہیں۔',
    en: 'Every consultation starts with listening. We take the time to understand you, your health history and your daily life before suggesting a treatment plan.',
  },
  about: {
    ur: 'علی ہومیوپیتھک کلینک ہر عمر کے مریضوں کو خوش آمدید کہتا ہے۔ ہر ملاقات تفصیلی گفتگو سے شروع ہوتی ہے، اور بعد کی ملاقاتوں میں آپ کے علاج کو بہتر کیا جاتا ہے۔',
    en: 'Ali Homeopathic Clinic welcomes patients of all ages. Each visit begins with a detailed conversation, and follow-up visits let your plan change as you progress.',
  },

  phone: '0301 6939729',
  phoneHref: 'tel:+923016939729',
  whatsappNumber: '923303650893', // country code + number, no + or spaces
  whatsappDisplay: '0330 3650893',
  whatsappMessage: 'السلام علیکم، مجھے اپائنٹمنٹ چاہیے۔',

  address: {
    ur: 'لالہ زار 2، لین نمبر 17A، نزد جوڑیاں گراؤنڈ، شادمان ٹاؤن، راولپنڈی',
    en: 'Lalazar 2, Lane No. 17A, near Joriyan Ground, Shadman Town, Rawalpindi 46500',
    line1: 'Lalazar 2, Lane No. 17A, Shadman Town',
    city: 'Rawalpindi',
    postalCode: '46500',
    country: 'PK',
  },
  geo: { lat: 33.5475265, lng: 73.0295903 },
  mapsLink: 'https://maps.app.goo.gl/aMCU132dbSXoCGAq9?g_st=aw',

  // Shown on the page
  hours: [
    {
      days: { ur: 'پیر سے ہفتہ', en: 'Monday to Saturday' },
      time: {
        ur: 'صبح 9:00 بجے سے دوپہر 1:00 بجے تک، شام 5:00 بجے سے رات 9:00 بجے تک',
        en: '9:00 AM – 1:00 PM and 5:00 PM – 9:00 PM',
      },
    },
    { days: { ur: 'اتوار', en: 'Sunday' }, time: { ur: 'بند', en: 'Closed' } },
  ],
  // Used for Google (Monday to Saturday)
  schemaHours: [
    { open: '09:00', close: '13:00' },
    { open: '17:00', close: '21:00' },
  ],

  // From the clinic flyer: "Areas of consultation"
  conditions: [
    { ur: 'معدہ کے امراض، تیزابیت اور بدہضمی، بالخصوص H. pylori Infection', en: 'Stomach disorders, acidity and indigestion, especially H. pylori infection' },
    { ur: 'قبض اور بواسیر', en: 'Constipation and piles' },
    { ur: 'جوڑوں اور کمر کا درد', en: 'Joint and back pain' },
    { ur: 'سر درد اور مائیگرین', en: 'Headache and migraine' },
    { ur: 'پرانا نزلہ', en: 'Chronic cold' },
    { ur: 'الرجی اور ناک کی بندش', en: 'Allergy and nasal congestion' },
    { ur: 'کھانسی اور گلے کے مسائل', en: 'Cough and throat problems' },
    { ur: 'گردے اور پتے کی پتھری', en: 'Kidney and gallbladder stones' },
    { ur: 'فالج / لقوہ', en: 'Paralysis and facial palsy' },
    { ur: 'ڈینگی بخار', en: 'Dengue fever' },
    { ur: 'کیل مہاسے', en: 'Acne' },
    { ur: 'بچوں کا رونا اور بخار', en: "Children's crying and fever" },
    { ur: 'خواتین کے عمومی مسائل', en: "General women's health issues" },
  ],

  // From the clinic flyer: special notices
  notices: [
    {
      title: { ur: 'مفت ادویات', en: 'Free medicines' },
      text: {
        ur: 'یہاں مدرسے کے طلبہ، یتیموں اور ضرورت مند افراد کو مفت ادویات فراہم کی جاتی ہیں۔',
        en: 'Free medicines are provided to madrasa students, orphans and people in need.',
      },
    },
    {
      title: { ur: 'معذور مریضوں کے لیے معاونت', en: 'Help for disabled patients' },
      text: {
        ur: 'معذور مریضوں کو کلینک تک رسائی نہ ہونے کی صورت میں معاونت فراہم کی جاتی ہے۔',
        en: 'Assistance is provided to disabled patients who cannot reach the clinic.',
      },
    },
  ],

  steps: [
    { title: { ur: 'وقت لیں', en: 'Book a visit' }, text: { ur: 'کال یا واٹس ایپ پر اپنی سہولت کا وقت طے کریں۔', en: 'Call or message us to choose a time that suits you.' } },
    { title: { ur: 'اپنا حال بتائیں', en: 'Share your story' }, text: { ur: 'ہم آپ کی علامات، صحت کی تاریخ اور طرزِ زندگی تفصیل سے سنتے ہیں۔', en: 'We discuss your symptoms, history and lifestyle in detail.' } },
    { title: { ur: 'علاج پر عمل کریں', en: 'Follow your plan' }, text: { ur: 'آپ کو ذاتی علاج تجویز کیا جاتا ہے اور باقاعدہ جائزے کے لیے بلایا جاتا ہے۔', en: 'You receive a personal plan and return for regular reviews.' } },
  ],

  disclaimer: {
    ur: 'ہومیوپیتھی ایک تکمیلی طریقۂ علاج ہے اور ہنگامی یا روایتی طبی علاج کا متبادل نہیں۔ ہنگامی صورت میں قریبی ہسپتال جائیں۔',
    en: 'Homeopathy is a complementary approach and does not replace emergency or conventional medical care. In an emergency, go to the nearest hospital.',
  },
};

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`;