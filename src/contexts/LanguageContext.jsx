import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const translations = {
  en: {
    seo: {
      title: 'HidayaSoft — Digital Solutions for the Ummah',
      description: 'HidayaSoft builds modern, faith-conscious digital solutions for the Ummah — from Qard Hasan microfinance to school and business management tools.',
      keywords: 'HidayaSoft, Islamic software, Ummah technology, Amana Fund, Qard Hasan, microfinance, HidayaERP, school management system, HifzQalb, Quran memorization app, halal software',
    },
    nav: {
      home: 'Home',
      about: 'About',
      products: 'Products',
      impact: 'Impact',
      contact: 'Contact',
      getInTouch: 'Get in touch',
      menuLabel: 'Open menu',
    },
    hero: {
      eyebrow: 'Digital solutions for the Ummah',
      titleLine1: 'Technology with',
      titleLine2: 'barakah & purpose',
      subtitle:
        'HidayaSoft builds modern, trustworthy software that empowers the Ummah — from interest-free microfinance to school and business management, and tools that bring hearts closer to the Qur’an.',
      cta1: 'Explore our products',
      cta2: 'Our charity commitment',
      features: [
        { title: 'Modern & smooth', desc: 'Built with current tech and a polished, intuitive experience.' },
        { title: 'Trustworthy', desc: 'Privacy-first, ethical, and aligned with Islamic values.' },
        { title: 'Purpose-driven', desc: 'Part of our income flows to Amana Fund for charity.' },
      ],
      stats: [
        { value: '4+', label: 'Products for the Ummah' },
        { value: '100%', label: 'Faith-conscious' },
        { value: '∞', label: 'Sadaqah jariyah' },
      ],
    },
    about: {
      eyebrow: 'About HidayaSoft',
      titlePre: 'Building ',
      titleHighlight: 'digital solutions',
      titlePost: ' for the Ummah',
      intro:
        'HidayaSoft is a faith-conscious software studio. We craft modern tools that solve real problems for Muslim individuals, businesses, schools, and charities — and we channel part of our income back to the community through Amana Fund.',
      missionTitle: 'Our mission',
      missionP1Pre:
        'We believe technology should serve humanity while honouring divine guidance. Our journey began with ',
      missionP1Bold: 'Amana Fund',
      missionP1Post:
        ' — providing interest-free loans (Qard Hasan) to help families build sustainable sources of income. We built their website and management software, and we kept going.',
      missionP2:
        'Today we’re building tools for businesses, schools, and seekers of the Qur’an — each designed to be smooth, modern, and inspiring for the community it serves.',
      verseTrans: '“And that there is nothing for man except what he strives for.” — Qur’an 53:39',
      stats: [
        { v: '4+', l: 'Products in motion' },
        { v: '100%', l: 'Faith-conscious' },
        { v: '0%', l: 'Riba (interest)' },
        { v: '24/7', l: 'Dedication' },
      ],
      values: [
        { title: 'Faith-first', description: 'Every product is built to respect Islamic values and ethics — beneficial, halal, and sincere in intention.' },
        { title: 'Trust & privacy', description: 'We protect our users with privacy-first design and the highest standards of digital amanah (trust).' },
        { title: 'Excellence (Ihsan)', description: 'We pursue ihsan in craft — modern, smooth, and reliable software that people love to use.' },
        { title: 'For the Ummah', description: 'We build for real needs of the community, and give back through charity with every step forward.' },
      ],
    },
    products: {
      eyebrow: 'What we build',
      title: 'Software in service of faith and community.',
      learnMore: 'Learn more',
      status: { Live: 'Live', Building: 'Building', 'In progress': 'In progress' },
      items: [
        { title: 'Amana Fund', tagline: 'Interest-free micro-finance', description: 'Qard Hasan loans that help families build a lasting source of income. We built Amana’s website and management software.' },
        { title: 'HifzQalb', tagline: 'A friend for your hifz', description: 'For those memorizing the Qur’an and revising again and again — a companion that reminds you of the verses you forget.' },
        { title: 'HidayaERP', tagline: 'Stock & sales, simplified', description: 'Inventory, customers, suppliers, purchases, sales and payments, plus an optional hosted online shop with customisable templates, on a free hidayasoft.com subdomain or your own domain.' },
        { title: 'School Management', tagline: 'For schools & investors', description: 'Track teachers, students, staff and investor records — with attendance, expenses, and salary & tuition handling.' },
      ],
    },
    impact: {
      eyebrow: 'Sadaqah Jariyah',
      titlePre: 'A part of everything we build funds ',
      titleHighlight: 'Amana Fund.',
      body:
        'Amana Fund gives interest-free loans (Qard Hasan) to families in need — turning a moment of hardship into a lasting source of income. When you work with HidayaSoft, you help fund that work.',
      cta: 'About Amana Fund',
    },
    contact: {
      eyebrow: 'Get in touch',
      title: 'Let’s build something for the ummah.',
      subtitle:
        'Whether you’re an institution, an investor, or a cause that needs software done right — we’d love to hear from you.',
      cta: 'Start a conversation',
    },
    footer: {
      tagline: 'Digital solutions for the ummah.',
      note: 'A part of our income supports Amana Fund — interest-free loans for those in need.',
      facebookLabel: 'HidayaSoft on Facebook (opens in a new tab)',
      productsTitle: 'Products',
      connectTitle: 'Connect',
      copyright: 'HidayaSoft. Built with intention.',
      privacyLink: 'Privacy policy',
      hifzqalbPrivacyLink: 'HifzQalb privacy policy',
      items: {
        'Amana Fund': 'Amana Fund',
        HidayaERP: 'HidayaERP',
        'School Management': 'School Management',
        HifzQalb: 'HifzQalb',
        About: 'About',
        Impact: 'Impact',
        Contact: 'Contact',
      },
    },
    privacy: {
      eyebrow: 'Privacy policy',
      title: 'How we look after your information',
      lastUpdated: 'Last updated: 2 December 2026',
      backLink: 'Back to HidayaSoft',
      intro: 'This policy explains what personal data HidayaSoft collects on hidayasoft.com and in HidayaERP, why we collect it, who helps us process it, and how you can see, correct or delete it.',
      summaryTitle: 'At a glance',
      summary: [
        'No analytics, no ads and no tracking. We never sell personal data.',
        'Our website sets no cookies and has no forms. Your theme and language choices stay in your browser.',
        'HidayaERP keeps the account details needed to run your account. Sellers’ business and customer data belongs to the seller.',
        'HidayaSoft does not process payments. Buyers pay sellers directly.',
        'To delete your account, email us. We deactivate it immediately and permanently erase it within 30 days.',
      ],
      tocTitle: 'On this page',
      hifzqalbLink: 'Read the HifzQalb privacy policy',
      sections: [
        { id: 'who-we-are', heading: 'Who we are', paragraphs: [
          'HidayaSoft is run by Sifatul Islam as a sole proprietor based in Malaysia. This policy covers the hidayasoft.com website and HidayaERP, including the online stores that sellers create with it. HifzQalb has its own privacy policy.',
          'For website visitors and HidayaERP account holders, HidayaSoft decides how personal data is used (we are the "data controller"). For the business data that sellers keep in HidayaERP, including their customers’ and buyers’ details, the seller is in control and we process it only on their behalf.',
        ]},
        { id: 'website', heading: 'Visiting our website', paragraphs: [
          'The website has no analytics, no advertising and no forms, and we do not set cookies.',
          'Your theme (light or dark) and language choice are saved in your own browser’s local storage so the site remembers them. They are not sent to us.',
          'To deliver the pages, our hosting provider, Cloudflare, and Google Fonts receive technical details such as your IP address and browser type, as happens with any website. They handle this under their own privacy policies.',
          'If you contact us by WhatsApp, email or Facebook, we receive your message and the details you choose to share. These services are run by Meta and Google under their own terms. We use your message only to reply to you and, if you sign up, to set up your account.',
        ]},
        { id: 'account', heading: 'Your HidayaERP account', paragraphs: [
          'When you create an account, or your organization creates one for you, we collect:',
        ], items: [
          'Name, email address and phone number',
          'ID number and address, if you add them',
          'Profile photo, job title and role',
          'Your password, stored only as a one-way (bcrypt) hash that we cannot read',
          'If you sign in with Google or Facebook: the name, email address and profile photo they share with us',
          'Technical records: your IP address and browser type, in request logs and sign-in sessions',
        ], after: [
          'Sign-in tokens are kept in your browser’s local storage, not in cookies. Each access token lasts 15 minutes, and the token that renews it expires after 7 days.',
        ]},
        { id: 'business-data', heading: 'Business data and online stores', paragraphs: [
          'Sellers use HidayaERP to keep their organization details, tax ID, payout details (bank, bKash or Nagad), customers and suppliers (names, phone numbers, emails and addresses), sales, purchases, payments, invoices, expenses and attachments. This data belongs to the seller. We store and process it only to provide the service to them.',
          'When you order from a store built on HidayaERP, you give the seller your name, phone number, delivery address and any note you add. If you pay by bKash, Nagad or bank transfer, you also give the transaction ID, the sending number and a photo of your payment. Only the seller’s staff who have permission can see payment photos. Tracking an order by its reference number shows no personal details.',
          'HidayaSoft does not process payments. You pay the seller directly, and we never ask for your PIN or password.',
          'We do not send emails or SMS to store buyers. A seller may publish their own privacy policy on their store. If you have a question or request about your order details, please contact the seller first. If you contact us, we will pass your request on to them.',
        ]},
        { id: 'how-we-use', heading: 'How we use information', paragraphs: [], items: [
          'To create and run your account, sign you in and keep it secure',
          'To send account emails: email verification, password resets and team invitations',
          'To store and show sellers their business data, and to run their online stores',
          'To prevent abuse, fix problems and keep a record of changes (audit logs)',
          'To reply to your messages and give support',
        ], after: [
          'We do not use your data for advertising, we do not track you across other websites, and we never sell personal data.',
          'We process your data with your consent and because it is needed to provide the service you asked for. You can withdraw your consent at any time (see "Your rights"). This does not affect what was done before, but some features, or the account itself, may stop working.',
        ]},
        { id: 'service-providers', heading: 'Service providers we use', paragraphs: [
          'We share data only with the providers that help us run HidayaSoft, and only what each one needs:',
        ], items: [
          'Cloudflare: secure connections (HTTPS), protection from attacks, website hosting, and storage for images and attachments (Cloudflare R2)',
          'Render: runs our application servers',
          'Neon: hosts our database',
          'Brevo: sends account emails',
          'Google and Facebook: only if you choose to sign in with them',
          'Google Fonts: provides the fonts on our website and app',
          'Slack: internal alerts to our team about system events, containing only an organization’s name',
        ], after: [
          'We may also disclose information when the law requires us to.',
        ]},
        { id: 'where-stored', heading: 'Where your data is stored', paragraphs: [
          'Our application servers, database and file storage are in Singapore, outside Bangladesh and Malaysia. When you use HidayaSoft, your data is transferred to and stored there. Our website is delivered through Cloudflare’s global network. We use established providers that protect data under their own security commitments.',
        ]},
        { id: 'retention', heading: 'How long we keep it', paragraphs: [], items: [
          'Account and business data: while the account is active, then erased within 30 days of your deletion request',
          'Sign-in renewal tokens: expire after 7 days',
          'Request logs and audit logs: up to 12 months, then deleted',
          'Messages you send us: as long as needed to help you',
        ], after: [
          'We keep something longer only when the law requires it.',
        ]},
        { id: 'security', heading: 'How we protect it', paragraphs: [
          'Passwords and sign-in tokens are stored as one-way hashes. All traffic uses HTTPS through Cloudflare. We limit repeated requests to slow down attacks. Each organization’s data is kept separate, and what each person can see depends on their role.',
          'No system is perfectly secure. If a breach affects your personal data, we will tell you and the relevant authorities as the law requires.',
        ]},
        { id: 'your-rights', heading: 'Your rights', paragraphs: [
          'You can ask us to:',
        ], items: [
          'Show you the personal data we hold about you',
          'Correct anything that is wrong or out of date',
          'Delete your personal data',
          'Stop using your data, by withdrawing your consent',
        ], after: [
          'You can change many details yourself in your HidayaERP profile. For anything else, email us from the address on your account or message us on WhatsApp. We may ask you to confirm who you are. We reply within 21 days.',
          'If you are a store buyer or a seller’s customer, please contact the seller first, because they control that data. We will help them respond to you.',
        ]},
        { id: 'delete-account', heading: 'Deleting your account', paragraphs: [
          'Email hidayasoft@gmail.com from the address on your account and ask us to delete it. We deactivate the account immediately and permanently erase it within 30 days.',
          'If you own an organization, tell us whether its business data should be deleted too. If you need a copy of anything, ask us before it is erased.',
          'If you signed in with Google or Facebook, you can also remove HidayaSoft’s access in your Google or Facebook account settings.',
        ]},
        { id: 'children', heading: 'Children', paragraphs: [
          'HidayaERP is for people running a business. It is not meant for anyone under 18, and we do not knowingly collect personal data from children. If you think a child has given us personal data, contact us and we will delete it.',
        ]},
        { id: 'complaints', heading: 'Complaints', paragraphs: [
          'Please contact us first. We want to put things right.',
          'In Malaysia, you can also complain to the Personal Data Protection Commissioner (Jabatan Perlindungan Data Peribadi). In Bangladesh, you can complain to the authority set up under the Personal Data Protection Act 2026, once it is established.',
        ]},
        { id: 'changes', heading: 'Changes to this policy', paragraphs: [
          'When we change this policy, we update the date at the top. If a change is significant, we will email account holders before it takes effect.',
        ]},
        { id: 'contact', heading: 'Contact us', paragraphs: [
          'HidayaSoft (Sifatul Islam, sole proprietor), Malaysia.',
        ], emailLabel: 'Email', whatsappLabel: 'WhatsApp' },
      ],
      amanah: {
        heading: 'A note on amanah',
        arabic: 'إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا',
        quote: '“Indeed, Allāh commands you to render trusts to whom they are due.”',
        cite: 'Qur’an 4:58 (Sahih International)',
        text: 'We treat the information you trust us with as an amanah. This note describes our intention. Our commitments are the ones set out in this policy.',
      },
    },
    hifzqalb: {
      nav: {
        why: 'Why HifzQalb',
        how: 'How it works',
        paths: 'Paths',
        getTheApp: 'Get the app',
      },
      hero: {
        bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        badge: '100% free · Web & Android',
        titleLine1: 'Carry the Qur\'an',
        titleLine2: 'in your heart,',
        titleLine3: 'verse by verse.',
        subtitle: 'HifzQalb guides you through short, daily sessions — learn a new verse, revisit what\'s fading, and prove it from memory. A gentle, beautiful companion for your hifz journey.',
        downloadAndroid: 'Download for',
        android: 'Android',
        openWebApp: 'Open the web app',
        noAds: 'No ads · No sign-up wall · No cost, ever',
      },
      stats: {
        guidedPaths: 'Guided paths',
        surahsToRead: 'Surahs to read',
        freeForever: 'Free, forever',
        platforms: 'Platforms · Web & Android',
      },
      why: {
        eyebrow: 'Why HifzQalb',
        title: 'Memorizing is hard. Forgetting is harder. We built for both.',
        subtitle: 'Every feature exists to do one thing — help the verses you learn stay learned, without overwhelming you.',
        features: [
          {
            title: 'Smart, spaced review',
            description: 'HifzQalb brings each verse back just before you\'d forget it — so what you memorize actually sticks for life.',
          },
          {
            title: 'Short daily sessions',
            description: 'Learn → review → recall in about nine minutes. Small, sustainable steps you can keep up between salah.',
          },
          {
            title: 'Active recall, not re-reading',
            description: 'Fill-in-the-blank verse tiles make you retrieve the words from memory — the single most effective way to retain them.',
          },
          {
            title: 'A path for every life',
            description: 'From the short surahs of daily prayer to full hifz — pick a goal that fits your time, and change course whenever you need.',
          },
          {
            title: 'A mushaf you\'ll love to read',
            description: 'Uthmani, Naskh and IndoPak scripts, adjustable text size, and calm cream, sepia and night themes for any time of day.',
          },
          {
            title: 'Yours, offline & private',
            description: 'No account needed. Your progress lives on your device and keeps working without a connection. No ads, no tracking.',
          },
        ],
      },
      how: {
        eyebrow: 'How it works',
        title: 'Three steps. A few minutes a day.',
        step1: {
          eyebrow: 'Choose your path',
          title: 'Start where you are.',
          description: 'Pick a goal that fits your life — the nine surahs of daily prayer, the whole of Juz ʿAmma, the beloved spiritual chapters, or full hifz. Each path is paced and sequenced for you.',
          features: [
            'See exactly what each path holds before you commit',
            'Change course anytime, your progress carries over',
          ],
          screenTitle: 'Where will you begin?',
          path1: 'Juz ʿAmma Mastery',
          path1Desc: 'Master the final juz, one surah at a time.',
          path2: 'Daily Prayer Surahs',
          path2Desc: 'The nine you recite in every salah.',
          path3: 'Spiritual Surahs',
        },
        step2: {
          eyebrow: 'Your daily session',
          title: 'Learn a verse. Slowly.',
          description: 'Each new ayah arrives with its transliteration, meaning and recitation. Listen, repeat aloud, and take it in — one verse at a time, never a wall of text.',
          features: [
            'Clear recitation audio for every verse',
            'Transliteration and meaning, toggle on or off',
          ],
          badge: 'A new verse to memorise',
          surahVerse: 'Al-Ikhlāṣ · Verse 1',
          arabicText: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
          transliteration: 'Qul huwa-llāhu aḥad',
          translation: 'Say: He is God, the One.',
          instruction: 'Listen, then repeat aloud three times.',
          button: 'I\'ve learnt it',
        },
        step3: {
          eyebrow: 'Active recall',
          title: 'Prove it from memory.',
          description: 'Words drop out of the verse and you fill the gaps from memory. A small, honest test that turns reading into real retention — and tells HifzQalb when to bring a verse back.',
          features: [
            'Tell the app how well you knew it',
            'Struggled verses come back sooner, automatically',
          ],
          badge: 'Fill in from memory',
          surahVerse: 'An-Naṣr · Verse 1',
          cue: 'Cue',
          cueText: 'When the help of God and the victory come,',
          instruction: 'Tap each blank as you recall it',
        },
      },
      mushaf: {
        eyebrow: 'The mushaf',
        title: 'A reading experience that honours the words.',
        description: 'Read any surah in full, mark each verse as memorized, and make the page truly yours — choose the script, the size, and a theme that\'s easy on the eyes from fajr to ʿishāʾ.',
        scripts: ['Uthmani', 'Naskh', 'IndoPak', 'Cream', 'Sepia', 'Night'],
        surahInfo: 'Sincerity · Meccan · 4 verses',
        memorized: 'Memorized',
        verse1Translation: 'Say: He is God, the One.',
        verse2Translation: 'God, the Eternal Refuge.',
      },
      paths: {
        eyebrow: 'Choose your path',
        title: 'Find the journey that fits your life.',
        subtitle: 'Whether you have five minutes or a lifetime, there\'s a path paced for you.',
        prayer: {
          title: 'Daily Prayer Surahs',
          subtitle: '9 surahs · the ones you recite',
          description: 'Memorise the short surahs you recite in every salah — the perfect first step.',
          duration: '~5 min · 3 weeks',
          difficulty: 'Gentle',
        },
        juz: {
          title: 'Juz ʿAmma Mastery',
          subtitle: '37 surahs · the 30th juz',
          description: 'The juz every ḥāfiẓ begins with — short, rhythmic, sequenced from the easiest surahs upward.',
          duration: '~12 min · 5 months',
          difficulty: 'Steady',
        },
        spiritual: {
          title: 'Selected Spiritual Surahs',
          subtitle: '4 surahs · the beloved chapters',
          description: 'Yā-Sīn, Al-Kahf, Ar-Raḥmān and Al-Mulk — taken slowly, broken into gentle passages.',
          duration: '~15 min · 8 months',
          difficulty: 'Deep',
        },
        full: {
          title: 'Full Hifz',
          subtitle: '114 surahs · the whole Qur\'an',
          description: 'The journey of a lifetime — new memorisation scheduled against constant review, so nothing slips away.',
          duration: '~25 min · paced with you',
          difficulty: 'Lifelong',
        },
      },
      cta: {
        eyebrow: 'Free, for the sake of Allah',
        title: 'Begin your hifz today.',
        description: 'HifzQalb is completely free — no ads, no subscriptions, no sign-up. A portion of HidayaSoft\'s income flows to interest-free loans through Amana Fund, so every use is a small sadaqah jariyah.',
        downloadAndroid: 'Download for',
        android: 'Android',
        openWebApp: 'Open the web app',
        features: [
          'No account required',
          'Works offline',
          'No ads, ever',
        ],
      },
      footer: {
        tagline: 'A gentle companion for memorising and revising the Qur\'an — built with iḥsān by HidayaSoft, digital solutions for the Ummah.',
        verse: 'وَأَنْ لَيْسَ لِلْإِنْسَانِ إِلَّا مَا سَعَىٰ',
        verseTranslation: '"And there is nothing for man except what he strives for." — Qur\'an 53:39',
        productsTitle: 'App',
        hidayasoftTitle: 'HidayaSoft',
        copyright: '© 2026 HidayaSoft · Built with iḥsān for the Ummah',
        free: 'Free · Web & Android',
        privacyLink: 'Privacy Policy',
      },
      privacy: {
        eyebrow: 'Privacy Policy',
        title: 'Your privacy, respected.',
        lastUpdated: 'Last updated: 18 July 2026',
        intro:
          'HifzQalb ("the app") is built and maintained by HidayaSoft. This policy explains what information HifzQalb collects, how it is used, and how you can control or delete it. HifzQalb is designed to work fully offline and does not require an account to use.',
        sections: [
          {
            heading: 'Information we collect',
            paragraphs: [
              'HifzQalb does not require you to create an account. Your memorization progress, settings, and preferences are stored locally on your device by default.',
              'If you choose to sign in with Google to back up or sync your progress across devices, we receive only your name and email address from your Google account. We do not receive or store your Google password.',
              'The app may use Firebase (a Google service) for basic, aggregated diagnostics — such as crash reports and anonymous usage analytics — to help us fix bugs and improve the app. This diagnostic data is not linked to your name or email.',
            ],
          },
          {
            heading: 'How we use your information',
            paragraphs: [
              'Your name and email (for Google sign-in users) are used only to identify your account and sync your memorization progress across your devices.',
              'We do not sell, rent, or share your personal information with third parties for advertising or marketing purposes. HifzQalb has no ads.',
            ],
          },
          {
            heading: 'Deleting your information',
            paragraphs: [
              'If you signed in with Google, the name and email we store for your account can be permanently deleted at any time, directly from within the app — no need to contact us.',
              'Open the app, go to Settings, scroll to the bottom of the page, and tap the Delete Account button. This permanently removes your stored name and email from our systems.',
              'If you never signed in with Google, we do not hold any account information about you — your progress lives only on your device, and you can remove it at any time by clearing the app\'s data or uninstalling the app.',
            ],
          },
          {
            heading: 'Data storage and security',
            paragraphs: [
              'Account data (name and email) for Google sign-in users is stored securely using Firebase Authentication, a service operated by Google, with industry-standard safeguards.',
              'We take reasonable technical and organisational measures to protect your information from unauthorised access, alteration, or disclosure.',
            ],
          },
          {
            heading: 'Children\'s privacy',
            paragraphs: [
              'HifzQalb is suitable for all ages, including children, as a Qur\'an memorization companion. We do not knowingly collect more information from children than described in this policy, and Google sign-in is optional and intended to be used with a parent or guardian\'s awareness.',
            ],
          },
          {
            heading: 'Changes to this policy',
            paragraphs: [
              'We may update this privacy policy from time to time to reflect changes in the app or applicable law. Material changes will be reflected by updating the "Last updated" date above.',
            ],
          },
          {
            heading: 'Contact us',
            paragraphs: [
              'If you have any questions about this privacy policy or how your data is handled, reach out to us at hidayasoft@gmail.com.',
            ],
          },
        ],
      },
    },
    hidayaerp: {
      nav: {
        features: 'Features',
        storefront: 'Online shop',
        roles: 'Team & roles',
        pricing: 'Pricing',
        cta: 'Start free trial',
        ctaShort: 'Free trial',
        byHidayaSoft: 'by HidayaSoft',
        backToHidayaSoft: 'HidayaSoft home',
        menuLabel: 'Open menu',
        whatsappPrefill: "Assalamu alaikum, I'd like to start the free one-month trial of HidayaERP.",
      },
      hero: {
        badge: 'FOR FACEBOOK, INSTAGRAM & TIKTOK SELLERS',
        title: 'One system for your stock, sales and purchases — online or in your shop.',
        subtitle: "Whether you sell gadgets, clothing, cosmetics or attar, HidayaERP keeps your inventory, orders, payments and team in sync. When you're ready, add your own online shop linked to the same stock.",
        emailUs: 'Email us',
        whatsappUs: 'WhatsApp us',
        builtFor: 'BUILT FOR SELLERS OF:',
        tags: ['Gadgets & electronics', 'Fashion & clothing', 'Cosmetics & beauty', 'Jewellery & accessories', 'Perfume, attar & decants', 'Wholesale & distribution'],
        trialNote: 'Try it free for one month. No payment until you decide to continue.',
      },
      features: {
        eyebrow: 'FEATURES',
        title: 'Everything your back office needs',
        subtitle: 'Replace spreadsheets and scattered notebooks with one system your whole team can trust.',
        items: [
          { title: 'Inventory Management', description: 'Real-time stock levels, low-stock alerts, and live inventory valuation across every item.' },
          { title: 'Sales, Refunds & Returns', description: 'Sales orders, invoices, partial payments, refunds and returns, with your own delivery charges, VAT/tax and rounding applied.' },
          { title: 'Purchases & Suppliers', description: 'Purchase orders, supplier ledgers and payables so you always know what you owe.' },
          { title: 'Buy in Bulk, Sell by the Piece', description: 'Buy in one unit, sell in another — cartons to pieces, bottles to millilitres, rolls to yards.' },
          { title: 'Team Roles & Permissions', description: 'Give owners, managers and staff exactly the access they need — nothing more.' },
          { title: 'Reports & Insights', description: 'Daily, weekly and monthly reports on sales, profit and inventory movement.' },
        ],
      },
      storefront: {
        eyebrow: 'YOUR ONLINE SHOP',
        title: 'Sell from your own website, not just the inbox.',
        subtitle: 'Selling on Facebook, Instagram, TikTok or WhatsApp? Share one link where customers browse your products and order by themselves. Every order comes straight into HidayaERP, with stock updated.',
        items: [
          { title: 'Your shop, your address', description: 'We host it for you. Start on a free yourshop.hidayasoft.com address, or connect your own domain.' },
          { title: 'Pick a template, make it yours', description: 'Choose from several templates, then customise the look and layout to match your brand.' },
          { title: 'In Bangla and English', description: 'Your shop can be shown in Bangla or English, so every customer reads it comfortably.' },
          { title: 'Quick checkout, no sign-up', description: 'Customers order with just their name, phone, address and a note. Your delivery charge, VAT/tax and rounding are added automatically.' },
          { title: 'bKash, Nagad or bank, checked by you', description: 'Customers pay you, then enter the transaction ID and upload a payment screenshot. You review every payment yourself.' },
          { title: 'Orders and stock in one place', description: 'Online orders arrive in your ERP and stock updates automatically. No more copying orders from the inbox into a notebook.' },
        ],
        alsoIncluded: 'Also included: customers track their order by reference number, and you publish your own shop policies.',
        planNote: 'Part of the ERP + Storefront plan. First month free.',
        pricingLink: 'See pricing',
      },
      unitConversion: {
        eyebrow: 'UNIT CONVERSION',
        title: 'Buy by the carton. Sell by the piece.',
        description: 'Many businesses buy stock in one unit and sell it in another: a carton of chargers sold one by one, a bottle of attar sold by the millilitre, a roll of fabric sold by the yard. HidayaERP converts automatically, so your stock count is always right.',
        points: [
          'Set a purchase unit and a separate sales unit for any item — carton vs. piece, dozen vs. piece, bottle vs. millilitre, roll vs. yard.',
          'Stock is tracked and deducted in the base unit automatically, no matter which unit a sale is made in.',
          'Useful for wholesale cartons, fabric, perfume and attar, honey, oil and anything sold loose or by measure. Selling only whole items? You can leave it off.',
        ],
      },
      transactionDetail: {
        eyebrow: 'TRANSACTION DETAIL',
        title: 'Every order tells the full story.',
        description: 'Open any sale or purchase to see items sold, delivery and payment terms, expenses, business insights and party details — all in one page, with refund and return actions right where you need them.',
        points: [
          'Customisable delivery charges, VAT/tax and rounding, plus partial payments and balance due, all calculated automatically.',
          'One-click refund, return, duplicate and printable invoice from every order.',
          'Net profit and margin calculated per order from real cost and expense data.',
        ],
      },
      roles: {
        eyebrow: 'ROLES & TEAM',
        title: 'Your shop, your roles',
        subtitle: 'Create a role for every job in your shop and choose exactly what it can view, edit or delete. Or use the three ready-made roles as they are.',
        items: [
          { tag: 'CUSTOM', title: 'Make your own roles', description: 'Create a "Delivery staff" role that can see and update sales orders, but not your purchases, expenses or reports. Set view, edit or delete for each area.' },
          { tag: 'OWNER', title: 'Organization Admin', description: 'Full control: shop settings, team, roles and every module.' },
          { tag: 'OVERSIGHT', title: 'Manager', description: "Runs daily work, sees reports and the activity log, and can approve below-cost sales. Can't change shop settings or roles." },
          { tag: 'DAY-TO-DAY', title: 'Staff', description: "Records sales, purchases, stock, payments and expenses. Can't delete records, open reports or manage the team." },
        ],
        note: 'Need one person to have a little more or less access? Change it for them alone, without a new role. Running several shops or branches? Each has its own data, team and roles.',
      },
      pricing: {
        eyebrow: 'PRICING',
        title: 'Simple, transparent pricing',
        subtitle: 'Try either plan free for one month, with no payment. If you continue, pay a one-time ৳5,000 setup fee, then monthly or yearly. Prices in BDT.',
        trialTitle: 'First month free',
        trialText: 'on both plans. No payment during the trial, and everything you set up is kept if you continue.',
        monthlyLabel: 'Monthly',
        yearlyLabel: 'Yearly',
        plans: [
          {
            name: 'ERP Only',
            badge: '',
            monthly: { price: '৳1,000', period: 'per month' },
            yearly: { price: '৳8,000', period: 'per year', compare: '৳12,000', compareSr: '৳12,000 if paid monthly.', save: 'Save ৳4,000 a year' },
            description: 'Run your stock, sales and purchases in one place.',
            features: [
              'Exact stock counts, even when you buy by the carton and sell by the piece',
              'Your delivery charge, VAT/tax and rounding added to every order automatically',
              'See profit, customer dues and supplier payments at a glance, no more notebooks',
            ],
          },
          {
            name: 'ERP + Storefront',
            badge: 'FOR SELLING ONLINE',
            monthly: { price: '৳2,000', period: 'per month' },
            yearly: { price: '৳20,000', period: 'per year', compare: '৳24,000', compareSr: '৳24,000 if paid monthly.', save: 'Save ৳4,000 a year' },
            description: 'Everything in ERP Only, plus your own online shop.',
            features: [
              'Your own online shop: pick a template and customise the look',
              'Hosted by us on a free yourshop.hidayasoft.com address, or your own domain',
              'Checkout adds your delivery, VAT/tax and rounding, and orders arrive in your ERP with stock updated automatically',
            ],
          },
        ],
        notes: [
          'The ৳5,000 setup fee is charged once, only if you continue after the free month. No setup fee again while your service stays active.',
          'Both plans include 2 users (1 admin + 1 staff). Need more users? Contact us.',
        ],
        includesTitle: 'Every plan includes',
        includes: [
          'Full ERP platform access',
          'Regular security & version updates',
          'Standard business-hours technical support',
          'Bug fixes & system guidance',
          'Automatic basic data backup',
        ],
        flexibleTitle: 'Flexible plans',
        flexible: [
          'No minimum term on monthly: cancel any time.',
          'Switch from monthly to yearly whenever you like.',
          'Add the storefront later, or move back to ERP Only at renewal.',
        ],
      },
      contact: {
        title: 'Ready to get your business organized?',
        subtitle: "Reach out and we'll help you get set up in days, not weeks.",
        emailCta: 'hidayasoft@gmail.com',
        whatsappCta: 'WhatsApp +60 11-2415 3417',
        trialNote: 'Your first month is free, and everything you set up is kept if you continue.',
      },
    },
  },
  bn: {
    seo: {
      title: 'হিদায়াসফট — উম্মাহর জন্য আধুনিক ডিজিটাল সমাধান',
      description: 'হিদায়াসফট উম্মাহর জন্য আধুনিক ও ঈমান-সচেতন ডিজিটাল সমাধান তৈরি করছে—সুদমুক্ত ঋণ (করজে হাসানা) থেকে শুরু করে স্কুল ও ব্যবসা ব্যবস্থাপনা টুলস পর্যন্ত।',
      keywords: 'হিদায়াসফট, ইসলামিক সফটওয়্যার, আমানাহ ফান্ড, সুদমুক্ত ঋণ, করজে হাসানা, মাইক্রোফাইন্যান্স, হিফজুল কলব, কুরআন মুখস্থ করার অ্যাপ, হালাল সফটওয়্যার, HidayaSoft',
    },
    nav: {
      home: 'হোম',
      about: 'আমাদের কথা',
      products: 'পণ্যসমূহ',
      impact: 'আমাদের প্রভাব',
      contact: 'যোগাযোগ',
      getInTouch: 'যোগাযোগ করুন',
      menuLabel: 'মেনু খুলুন',
    },
    hero: {
      eyebrow: 'উম্মাহর জন্য ডিজিটাল সমাধান',
      titleLine1: 'প্রযুক্তি হোক',
      titleLine2: 'বরকতময় ও উদ্দেশ্যপূর্ণ',
      subtitle:
        'হিদায়াসফট তৈরি করছে আধুনিক ও নির্ভরযোগ্য সফটওয়্যার যা মুসলিম উম্মাহর কল্যাণে নিবেদিত—সুদমুক্ত ঋণ থেকে শুরু করে স্কুল ও ব্যবসা ব্যবস্থাপনা, আর এমন সব ডিজিটাল মাধ্যম যা আমাদের হৃদয়কে কুরআনের আরও কাছে নিয়ে যায়।',
      cta1: 'আমাদের কাজগুলো দেখুন',
      cta2: 'আমাদের সামাজিক অঙ্গীকার',
      features: [
        { title: 'আধুনিক ও সহজ', desc: 'সর্বাধুনিক প্রযুক্তিতে তৈরি, যা ব্যবহারে আপনি পাবেন এক সহজ ও সুন্দর অভিজ্ঞতা।' },
        { title: 'নির্ভরযোগ্য', desc: 'তথ্য সুরক্ষা ও গোপনীয়তাকে আমরা সর্বোচ্চ গুরুত্ব দেই এবং ইসলামি মূল্যবোধ মেনে চলি।' },
        { title: 'কল্যাণকর', desc: 'আমাদের আয়ের একটি নির্দিষ্ট অংশ সরাসরি আমানা ফান্ডের মাধ্যমে সামাজিক কাজে ব্যয় হয়।' },
      ],
      stats: [
        { value: '৪+', label: 'উম্মাহর জন্য টুলস' },
        { value: '১০০%', label: 'ঈমান-সচেতন' },
        { value: '∞', label: 'সদকায়ে জারিয়া' },
      ],
    },
    about: {
      eyebrow: 'হিদায়াসফট সম্পর্কে',
      titlePre: 'উম্মাহর জন্য ',
      titleHighlight: 'ডিজিটাল সমাধান',
      titlePost: ' তৈরি করছি',
      intro:
        'হিদায়াসফট একটি ঈমান-সচেতন সফটওয়্যার স্টুডিও। আমরা এমন সব আধুনিক ডিজিটাল মাধ্যম তৈরি করি যা মুসলিম উম্মাহর বিভিন্ন ব্যক্তি, ব্যবসা, স্কুল ও দাতব্য প্রতিষ্ঠানের বাস্তব সমস্যার সমাধান দেয়—পাশাপাশি আমাদের আয়ের একটি অংশ আমানা ফান্ডের মাধ্যমে আমরা সমাজে ফিরিয়ে দেই।',
      missionTitle: 'আমাদের লক্ষ্য',
       missionP1Pre:
        'আমরা বিশ্বাস করি যে, প্রযুক্তি মানুষের কল্যাণে কাজ করবে এবং একই সাথে তা ঐশ্বরিক নির্দেশনাকে মেনে চলবে। আমাদের যাত্রা শুরু হয়েছিল ',
      missionP1Bold: 'আমানাহ ফান্ড',
      missionP1Post:
        ' (Amana Fund) এর মাধ্যমে—যা পরিবারগুলোকে স্বাবলম্বী আয়ের উৎস তৈরি করতে সুদমুক্ত ঋণ (করজে হাসানা) প্রদান করে। আমরা তাদের ওয়েবসাইট এবং ম্যানেজমেন্ট সফটওয়্যার তৈরি করেছি, এবং আমাদের এই পথচলা এখনও চলছে।',
      missionP2:
        'আজ আমরা ব্যবসা প্রতিষ্ঠান, শিক্ষাপ্রতিষ্ঠান এবং পবিত্র কুরআন অন্বেষণকারীদের জন্য বিভিন্ন ডিজিটাল টুলস বা মাধ্যম তৈরি করছি—যার প্রতিটিই এমনভাবে ডিজাইন করা হয়েছে যেন তা সংশ্লিষ্ট কমিউনিটির জন্য সহজ, আধুনিক এবং অনুপ্রেরণাদায়ক হয়।',
      verseTrans: '"আর মানুষের জন্য তা-ই থাকে, যার জন্য সে চেষ্টা করে।" — কুরআন ৫৩:৩৯',
      stats: [
        { v: '৪+', l: 'চলমান প্রজেক্ট' },
        { v: '১০০%', l: 'ঈমান-সচেতন' },
        { v: '০%', l: 'রিবা (সুদ)' },
        { v: '২৪/৭', l: 'নিষ্ঠা' },
      ],
      values: [
        { title: 'ঈমান সবার আগে', description: 'আমাদের প্রতিটি কাজ ইসলামি মূল্যবোধ ও নৈতিকতা মেনে তৈরি—যা মানুষের উপকার করে এবং যার নেপথ্যে থাকে সঠিক নিয়ত।' },
        { title: 'আস্থা ও আমানত', description: 'আমরা ব্যবহারকারীর তথ্যের সুরক্ষাকে সর্বোচ্চ গুরুত্ব দিয়ে থাকি এবং ডিজিটাল আমানতদারিতার আদর্শ মেনে চলি।' },
        { title: 'কাজে শ্রেষ্ঠত্ব (ইহসান)', description: 'আমরা প্রতিটি কাজে "ইহসান" বা শ্রেষ্ঠত্ব অর্জনের চেষ্টা করি—যাতে আমাদের সফটওয়্যারগুলো আধুনিক ও নির্ভরযোগ হয়।' },
        { title: 'উম্মাহর কল্যাণ', description: 'উম্মাহর বাস্তব প্রয়োজনগুলো পূরণ করাই আমাদের লক্ষ্য এবং প্রতিটি সাফল্যে আমরা সমাজের প্রতি আমাদের দায়িত্ব পালন করি।' },
      ],
    },
    products: {
      eyebrow: 'আমাদের কাজ',
      title: 'ঈমান ও উম্মাহর সেবায় আধুনিক সফটওয়্যার।',
      learnMore: 'বিস্তারিত দেখুন',
      status: { Live: 'সক্রিয়', Building: 'নির্মাণাধীন', 'In progress': 'চলমান' },
      items: [
        { title: 'আমানাহ ফান্ড', tagline: 'সুদমুক্ত ঋণ সুবিধা', description: 'করজে হাসানা ঋণের মাধ্যমে পরিবারগুলোকে স্বাবলম্বী হওয়ার সুযোগ করে দেয়। আমরা তাদের ওয়েবসাইট ও সফটওয়্যার পার্টনার হিসেবে কাজ করি।' },
        { title: 'HifzQalb', tagline: 'কুরআন হিফজের সাথী', description: 'পবিত্র কুরআন মুখস্থকারী ও রিভিশনকারীদের জন্য এক অনন্য অ্যাপ, যা আপনাকে আপনার ভুলগুলো শুধরে নিতে সাহায্য করবে।' },
        { title: 'HidayaERP', tagline: 'স্টক ও বিক্রির হিসাব সহজ', description: 'স্টক, কাস্টমার, সাপ্লায়ার ও কেনা-বেচার হিসাব এক জায়গায়, সাথে ঐচ্ছিক হোস্টেড অনলাইন শপ: কাস্টমাইজযোগ্য টেমপ্লেট, ফ্রি hidayasoft.com সাবডোমেইনে বা আপনার নিজের ডোমেইনে।' },
        { title: 'স্কুল ম্যানেজমেন্ট', tagline: 'শিক্ষাপ্রতিষ্ঠানের জন্য', description: 'শিক্ষার্থী, শিক্ষক ও কর্মীদের তথ্য এবং বেতন-খরচের হিসাব রাখার এক সম্পূর্ণ ডিজিটাল সিস্টেম।' },
      ],
    },
    impact: {
      eyebrow: 'সদকায়ে জারিয়া',
      titlePre: 'আমাদের প্রতিটি কাজের একটি অংশ অর্থায়ন করে ',
      titleHighlight: 'আমানাহ ফান্ড।',
      body:
        'আমানাহ ফান্ড অভাবী পরিবারগুলোকে সুদমুক্ত ঋণ দিয়ে তাদের স্বাবলম্বী আয়ের উৎস খুঁজে পেতে সাহায্য করে। আপনি যখন হিদায়াসফটের সাথে কাজ করেন, আপনি মূলত এই পবিত্র ও মহান কাজের অংশীদার হন।',
      cta: 'আমানাহ ফান্ড সম্পর্কে জানুন',
    },
    contact: {
      eyebrow: 'যোগাযোগ করুন',
      title: 'আসুন উম্মাহর জন্য বিশেষ কিছু করি।',
      subtitle:
        'আপনি যদি কোনো প্রতিষ্ঠান বা উদ্যোগের জন্য মানসম্মত ও আধুনিক সফটওয়্যার সমাধান খুঁজে থাকেন, তবে আমরা আপনার পাশে আছি।',
      cta: 'আলোচনা শুরু করুন',
    },
    footer: {
      tagline: 'উম্মাহর জন্য আধুনিক ডিজিটাল সমাধান।',
      note: 'আমাদের আয়ের একটি অংশ সরাসরি আমানা ফান্ডকে সহায়তা করে—অভাবীদের জন্য সুদমুক্ত ঋণের মাধ্যমে।',
      facebookLabel: 'ফেসবুকে হিদায়াসফট (নতুন ট্যাবে খোলে)',
      productsTitle: 'আমাদের পণ্যসমূহ',
      connectTitle: 'যুক্ত থাকুন',
      copyright: 'হিদায়াসফট। নিষ্ঠা ও ভালোবাসার সাথে নির্মিত।',
      privacyLink: 'গোপনীয়তা নীতি',
      hifzqalbPrivacyLink: 'হিফজকলব গোপনীয়তা নীতি',
      items: {
        'Amana Fund': 'আমানাহ ফান্ড',
        HidayaERP: 'HidayaERP',
        'School Management': 'স্কুল ম্যানেজমেন্ট',
        HifzQalb: 'HifzQalb',
        About: 'পরিচিতি',
        Impact: 'আমাদের প্রভাব',
        Contact: 'যোগাযোগ',
      },
    },
    privacy: {
      eyebrow: 'গোপনীয়তা নীতি',
      title: 'আমরা আপনার তথ্য কীভাবে সুরক্ষিত রাখি',
      lastUpdated: 'সর্বশেষ হালনাগাদ: ২ ডিসেম্বর ২০২৬',
      backLink: 'হিদায়াসফট-এ ফিরে যান',
      intro: 'এই নীতিতে বলা হয়েছে, hidayasoft.com ওয়েবসাইট ও হিদায়াERP-তে হিদায়াসফট কী ব্যক্তিগত তথ্য সংগ্রহ করে, কেন করে, কারা আমাদের এই তথ্য প্রক্রিয়ায় সাহায্য করে, এবং আপনি কীভাবে তা দেখতে, সংশোধন করতে বা মুছে ফেলতে পারেন।',
      summaryTitle: 'এক নজরে',
      summary: [
        'কোনো অ্যানালিটিক্স, বিজ্ঞাপন বা ট্র্যাকিং নেই। আমরা কখনো ব্যক্তিগত তথ্য বিক্রি করি না।',
        'আমাদের ওয়েবসাইট কোনো কুকি রাখে না, কোনো ফর্মও নেই। আপনার থিম ও ভাষার পছন্দ আপনার ব্রাউজারেই থাকে।',
        'হিদায়াERP শুধু আপনার অ্যাকাউন্ট চালাতে প্রয়োজনীয় তথ্য রাখে। বিক্রেতার ব্যবসা ও গ্রাহকের তথ্যের মালিক বিক্রেতা নিজেই।',
        'হিদায়াসফট কোনো পেমেন্ট প্রক্রিয়া করে না। ক্রেতা সরাসরি বিক্রেতাকে টাকা পাঠান।',
        'অ্যাকাউন্ট মুছতে আমাদের ইমেইল করুন। আমরা সঙ্গে সঙ্গে তা নিষ্ক্রিয় করি এবং ৩০ দিনের মধ্যে স্থায়ীভাবে মুছে ফেলি।',
      ],
      tocTitle: 'এই পাতায়',
      hifzqalbLink: 'হিফজকলবের গোপনীয়তা নীতি পড়ুন',
      sections: [
        { id: 'who-we-are', heading: 'আমরা কারা', paragraphs: [
          'হিদায়াসফট পরিচালনা করেন সিফাতুল ইসলাম, মালয়েশিয়াভিত্তিক একক মালিকানাধীন প্রতিষ্ঠান হিসেবে। এই নীতি hidayasoft.com ওয়েবসাইট এবং হিদায়াERP-এর জন্য প্রযোজ্য, এর মধ্যে বিক্রেতারা হিদায়াERP দিয়ে যে অনলাইন স্টোর তৈরি করেন সেগুলোও আছে। হিফজকলবের জন্য আলাদা গোপনীয়তা নীতি রয়েছে।',
          'ওয়েবসাইটের ভিজিটর এবং হিদায়াERP অ্যাকাউন্টধারীদের ব্যক্তিগত তথ্য কীভাবে ব্যবহার হবে, তা হিদায়াসফট ঠিক করে (অর্থাৎ আমরা "ডেটা কন্ট্রোলার")। বিক্রেতারা হিদায়াERP-তে যে ব্যবসায়িক তথ্য রাখেন, তাদের গ্রাহক ও ক্রেতার তথ্যসহ, তার নিয়ন্ত্রণ বিক্রেতার হাতে। আমরা শুধু তাদের পক্ষে সেই তথ্য প্রক্রিয়া করি।',
        ]},
        { id: 'website', heading: 'আমাদের ওয়েবসাইট ভিজিট করলে', paragraphs: [
          'ওয়েবসাইটে কোনো অ্যানালিটিক্স, বিজ্ঞাপন বা ফর্ম নেই, এবং আমরা কোনো কুকি রাখি না।',
          'আপনার থিম (লাইট বা ডার্ক) ও ভাষার পছন্দ আপনার নিজের ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত থাকে, যাতে সাইটটি তা মনে রাখতে পারে। এগুলো আমাদের কাছে পাঠানো হয় না।',
          'পেজ দেখানোর জন্য আমাদের হোস্টিং প্রদানকারী Cloudflare এবং গুগল ফন্টস আপনার আইপি ঠিকানা ও ব্রাউজারের ধরনের মতো কিছু প্রযুক্তিগত তথ্য পায়, যেমনটা যেকোনো ওয়েবসাইটের ক্ষেত্রেই হয়। তারা এই তথ্য নিজেদের গোপনীয়তা নীতি অনুযায়ী পরিচালনা করে।',
          'আপনি হোয়াটসঅ্যাপ, ইমেইল বা ফেসবুকে যোগাযোগ করলে আমরা আপনার বার্তা এবং আপনি যে তথ্য দিতে চান তা পাই। এই সেবাগুলো মেটা ও গুগল নিজেদের শর্তে পরিচালনা করে। আমরা আপনার বার্তা শুধু উত্তর দিতে এবং আপনি সাইন আপ করলে অ্যাকাউন্ট তৈরি করতে ব্যবহার করি।',
        ]},
        { id: 'account', heading: 'আপনার হিদায়াERP অ্যাকাউন্ট', paragraphs: [
          'আপনি নিজে অ্যাকাউন্ট খুললে, বা আপনার প্রতিষ্ঠান আপনার জন্য অ্যাকাউন্ট খুললে, আমরা সংগ্রহ করি:',
        ], items: [
          'নাম, ইমেইল ঠিকানা ও ফোন নম্বর',
          'পরিচয়পত্র নম্বর ও ঠিকানা, যদি আপনি দেন',
          'প্রোফাইল ছবি, পদবি ও রোল',
          'আপনার পাসওয়ার্ড, যা শুধু একমুখী (bcrypt) হ্যাশ হিসেবে রাখা হয় এবং আমরা তা পড়তে পারি না',
          'গুগল বা ফেসবুক দিয়ে সাইন ইন করলে: তারা আমাদের সাথে যে নাম, ইমেইল ঠিকানা ও প্রোফাইল ছবি শেয়ার করে',
          'প্রযুক্তিগত রেকর্ড: রিকোয়েস্ট লগ ও সাইন-ইন সেশনে আপনার আইপি ঠিকানা ও ব্রাউজারের ধরন',
        ], after: [
          'সাইন-ইন টোকেন কুকিতে নয়, আপনার ব্রাউজারের লোকাল স্টোরেজে থাকে। প্রতিটি অ্যাক্সেস টোকেন ১৫ মিনিট কাজ করে, আর সেটি নবায়নের টোকেনের মেয়াদ ৭ দিনে শেষ হয়।',
        ]},
        { id: 'business-data', heading: 'ব্যবসায়িক তথ্য ও অনলাইন স্টোর', paragraphs: [
          'বিক্রেতারা হিদায়াERP-তে তাদের প্রতিষ্ঠানের তথ্য, ট্যাক্স আইডি, পেমেন্ট গ্রহণের তথ্য (ব্যাংক, বিকাশ বা নগদ), গ্রাহক ও সাপ্লায়ারের তথ্য (নাম, ফোন নম্বর, ইমেইল ও ঠিকানা), বিক্রয়, ক্রয়, পেমেন্ট, ইনভয়েস, খরচ ও সংযুক্ত ফাইল রাখেন। এই তথ্যের মালিক বিক্রেতা। আমরা শুধু তাদের সেবা দেওয়ার জন্য তা সংরক্ষণ ও প্রক্রিয়া করি।',
          'হিদায়াERP দিয়ে তৈরি কোনো স্টোর থেকে অর্ডার করলে আপনি বিক্রেতাকে আপনার নাম, ফোন নম্বর, ডেলিভারির ঠিকানা এবং চাইলে একটি নোট দেন। বিকাশ, নগদ বা ব্যাংক ট্রান্সফারে পেমেন্ট করলে ট্রানজ্যাকশন আইডি, যে নম্বর থেকে পাঠিয়েছেন সেটি এবং পেমেন্টের একটি ছবিও দেন। পেমেন্টের ছবি শুধু বিক্রেতার অনুমতিপ্রাপ্ত স্টাফরা দেখতে পারেন। রেফারেন্স নম্বর দিয়ে অর্ডার ট্র্যাক করলে কোনো ব্যক্তিগত তথ্য দেখা যায় না।',
          'হিদায়াসফট কোনো পেমেন্ট প্রক্রিয়া করে না। আপনি সরাসরি বিক্রেতাকে টাকা পাঠান, এবং আমরা কখনো আপনার পিন বা পাসওয়ার্ড চাই না।',
          'আমরা স্টোরের ক্রেতাদের কোনো ইমেইল বা এসএমএস পাঠাই না। বিক্রেতা চাইলে নিজের স্টোরে নিজস্ব গোপনীয়তা নীতি প্রকাশ করতে পারেন। আপনার অর্ডারের তথ্য নিয়ে কোনো প্রশ্ন বা অনুরোধ থাকলে আগে বিক্রেতার সাথে যোগাযোগ করুন। আমাদের কাছে লিখলে আমরা আপনার অনুরোধ বিক্রেতার কাছে পৌঁছে দেব।',
        ]},
        { id: 'how-we-use', heading: 'আমরা তথ্য কীভাবে ব্যবহার করি', paragraphs: [], items: [
          'আপনার অ্যাকাউন্ট তৈরি ও পরিচালনা, সাইন ইন করানো এবং অ্যাকাউন্ট সুরক্ষিত রাখতে',
          'অ্যাকাউন্ট সংক্রান্ত ইমেইল পাঠাতে: ইমেইল যাচাই, পাসওয়ার্ড রিসেট ও টিমের আমন্ত্রণ',
          'বিক্রেতাদের ব্যবসায়িক তথ্য সংরক্ষণ ও দেখাতে, এবং তাদের অনলাইন স্টোর চালাতে',
          'অপব্যবহার ঠেকাতে, সমস্যা সমাধান করতে এবং পরিবর্তনের রেকর্ড (অডিট লগ) রাখতে',
          'আপনার বার্তার উত্তর দিতে ও সহায়তা করতে',
        ], after: [
          'আমরা আপনার তথ্য বিজ্ঞাপনের জন্য ব্যবহার করি না, অন্য ওয়েবসাইটে আপনাকে ট্র্যাক করি না, এবং কখনো ব্যক্তিগত তথ্য বিক্রি করি না।',
          'আমরা আপনার সম্মতিতে এবং আপনি যে সেবা চেয়েছেন তা দেওয়ার প্রয়োজনে আপনার তথ্য প্রক্রিয়া করি। আপনি যেকোনো সময় সম্মতি প্রত্যাহার করতে পারেন ("আপনার অধিকার" অংশ দেখুন)। এতে আগে যা করা হয়েছে তার ওপর প্রভাব পড়বে না, তবে কিছু ফিচার বা পুরো অ্যাকাউন্টই আর কাজ নাও করতে পারে।',
        ]},
        { id: 'service-providers', heading: 'আমরা যেসব সেবাদাতা ব্যবহার করি', paragraphs: [
          'হিদায়াসফট চালাতে যারা সাহায্য করে, শুধু তাদের সাথেই আমরা তথ্য শেয়ার করি, এবং প্রত্যেকের যতটুকু প্রয়োজন শুধু ততটুকু:',
        ], items: [
          'Cloudflare: নিরাপদ সংযোগ (HTTPS), আক্রমণ থেকে সুরক্ষা, ওয়েবসাইট হোস্টিং, এবং ছবি ও সংযুক্ত ফাইল সংরক্ষণ (Cloudflare R2)',
          'Render: আমাদের অ্যাপ্লিকেশন সার্ভার চালায়',
          'Neon: আমাদের ডেটাবেস হোস্ট করে',
          'Brevo: অ্যাকাউন্ট সংক্রান্ত ইমেইল পাঠায়',
          'গুগল ও ফেসবুক: শুধু আপনি তাদের মাধ্যমে সাইন ইন করলে',
          'গুগল ফন্টস: আমাদের ওয়েবসাইট ও অ্যাপের ফন্ট সরবরাহ করে',
          'Slack: সিস্টেমের ঘটনা নিয়ে আমাদের টিমের অভ্যন্তরীণ সতর্কবার্তা, যাতে শুধু প্রতিষ্ঠানের নাম থাকে',
        ], after: [
          'আইন অনুযায়ী প্রয়োজন হলে আমরা তথ্য প্রকাশ করতে পারি।',
        ]},
        { id: 'where-stored', heading: 'আপনার তথ্য কোথায় সংরক্ষিত থাকে', paragraphs: [
          'আমাদের অ্যাপ্লিকেশন সার্ভার, ডেটাবেস ও ফাইল সংরক্ষণ সিঙ্গাপুরে, বাংলাদেশ ও মালয়েশিয়ার বাইরে। হিদায়াসফট ব্যবহার করলে আপনার তথ্য সেখানে পাঠানো ও সংরক্ষণ করা হয়। আমাদের ওয়েবসাইট Cloudflare-এর বৈশ্বিক নেটওয়ার্কের মাধ্যমে দেখানো হয়। আমরা প্রতিষ্ঠিত সেবাদাতা ব্যবহার করি, যারা নিজেদের নিরাপত্তা অঙ্গীকার অনুযায়ী তথ্য সুরক্ষিত রাখে।',
        ]},
        { id: 'retention', heading: 'আমরা কতদিন তথ্য রাখি', paragraphs: [], items: [
          'অ্যাকাউন্ট ও ব্যবসায়িক তথ্য: অ্যাকাউন্ট সক্রিয় থাকা পর্যন্ত, তারপর মুছে ফেলার অনুরোধের ৩০ দিনের মধ্যে মুছে ফেলা হয়',
          'সাইন-ইন নবায়নের টোকেন: ৭ দিনে মেয়াদ শেষ হয়',
          'রিকোয়েস্ট লগ ও অডিট লগ: সর্বোচ্চ ১২ মাস, তারপর মুছে ফেলা হয়',
          'আমাদের কাছে পাঠানো বার্তা: আপনাকে সাহায্য করতে যতদিন প্রয়োজন',
        ], after: [
          'আইন অনুযায়ী প্রয়োজন হলেই কেবল আমরা কোনো তথ্য এর চেয়ে বেশিদিন রাখি।',
        ]},
        { id: 'security', heading: 'আমরা কীভাবে তথ্য সুরক্ষিত রাখি', paragraphs: [
          'পাসওয়ার্ড ও সাইন-ইন টোকেন একমুখী হ্যাশ হিসেবে রাখা হয়। সব যোগাযোগ Cloudflare-এর মাধ্যমে HTTPS-এ হয়। আক্রমণ ধীর করতে আমরা বারবার রিকোয়েস্ট পাঠানো সীমিত করি। প্রতিটি প্রতিষ্ঠানের তথ্য আলাদা রাখা হয়, এবং কে কী দেখতে পারবেন তা তার রোলের ওপর নির্ভর করে।',
          'কোনো সিস্টেমই শতভাগ নিরাপদ নয়। কোনো নিরাপত্তা লঙ্ঘনে আপনার ব্যক্তিগত তথ্য ক্ষতিগ্রস্ত হলে আমরা আইন অনুযায়ী আপনাকে ও সংশ্লিষ্ট কর্তৃপক্ষকে জানাব।',
        ]},
        { id: 'your-rights', heading: 'আপনার অধিকার', paragraphs: [
          'আপনি আমাদের কাছে অনুরোধ করতে পারেন:',
        ], items: [
          'আপনার সম্পর্কে আমাদের কাছে থাকা ব্যক্তিগত তথ্য দেখাতে',
          'ভুল বা পুরোনো তথ্য সংশোধন করতে',
          'আপনার ব্যক্তিগত তথ্য মুছে ফেলতে',
          'সম্মতি প্রত্যাহার করে আপনার তথ্যের ব্যবহার বন্ধ করতে',
        ], after: [
          'অনেক তথ্য আপনি নিজেই হিদায়াERP প্রোফাইল থেকে বদলাতে পারেন। অন্য কিছুর জন্য অ্যাকাউন্টের ইমেইল ঠিকানা থেকে আমাদের ইমেইল করুন অথবা হোয়াটসঅ্যাপে বার্তা পাঠান। আমরা আপনার পরিচয় নিশ্চিত করতে বলতে পারি। আমরা ২১ দিনের মধ্যে উত্তর দিই।',
          'আপনি যদি কোনো স্টোরের ক্রেতা বা বিক্রেতার গ্রাহক হন, আগে বিক্রেতার সাথে যোগাযোগ করুন, কারণ ওই তথ্যের নিয়ন্ত্রণ তার হাতে। উত্তর দিতে আমরা তাকে সাহায্য করব।',
        ]},
        { id: 'delete-account', heading: 'অ্যাকাউন্ট মুছে ফেলা', paragraphs: [
          'অ্যাকাউন্টের ইমেইল ঠিকানা থেকে hidayasoft@gmail.com-এ লিখে অ্যাকাউন্ট মুছে ফেলার অনুরোধ করুন। আমরা সঙ্গে সঙ্গে অ্যাকাউন্ট নিষ্ক্রিয় করি এবং ৩০ দিনের মধ্যে স্থায়ীভাবে মুছে ফেলি।',
          'আপনি কোনো প্রতিষ্ঠানের মালিক হলে জানান, প্রতিষ্ঠানের ব্যবসায়িক তথ্যও মুছতে হবে কি না। কোনো তথ্যের কপি দরকার হলে মুছে ফেলার আগেই আমাদের জানান।',
          'গুগল বা ফেসবুক দিয়ে সাইন ইন করে থাকলে, আপনার গুগল বা ফেসবুক অ্যাকাউন্টের সেটিংস থেকেও হিদায়াসফট-এর অ্যাক্সেস সরিয়ে দিতে পারেন।',
        ]},
        { id: 'children', heading: 'শিশু', paragraphs: [
          'হিদায়াERP ব্যবসা পরিচালনাকারীদের জন্য তৈরি। এটি ১৮ বছরের কম বয়সী কারও জন্য নয়, এবং আমরা জেনেশুনে শিশুদের ব্যক্তিগত তথ্য সংগ্রহ করি না। কোনো শিশু আমাদের ব্যক্তিগত তথ্য দিয়েছে বলে মনে হলে আমাদের জানান, আমরা তা মুছে ফেলব।',
        ]},
        { id: 'complaints', heading: 'অভিযোগ', paragraphs: [
          'অনুগ্রহ করে আগে আমাদের জানান। আমরা বিষয়টি ঠিক করতে চাই।',
          'মালয়েশিয়ায় আপনি ব্যক্তিগত তথ্য সুরক্ষা কমিশনারের (Jabatan Perlindungan Data Peribadi) কাছেও অভিযোগ করতে পারেন। বাংলাদেশে ব্যক্তিগত উপাত্ত সুরক্ষা আইন, ২০২৬-এর অধীনে কর্তৃপক্ষ গঠিত হলে তার কাছে অভিযোগ করতে পারবেন।',
        ]},
        { id: 'changes', heading: 'এই নীতির পরিবর্তন', paragraphs: [
          'এই নীতি পরিবর্তন করলে আমরা ওপরের তারিখ হালনাগাদ করি। বড় কোনো পরিবর্তন হলে তা কার্যকর হওয়ার আগে অ্যাকাউন্টধারীদের ইমেইলে জানাব।',
        ]},
        { id: 'contact', heading: 'যোগাযোগ', paragraphs: [
          'হিদায়াসফট (সিফাতুল ইসলাম, একক মালিকানা), মালয়েশিয়া।',
        ], emailLabel: 'ইমেইল', whatsappLabel: 'হোয়াটসঅ্যাপ' },
      ],
      amanah: {
        heading: 'আমানত প্রসঙ্গে',
        arabic: 'إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا',
        quote: '“নিশ্চয় আল্লাহ তোমাদেরকে নির্দেশ দিচ্ছেন আমানত তার হকদারকে ফিরিয়ে দিতে।”',
        cite: 'সূরা আন-নিসা ৪:৫৮ (অনুবাদ: ড. আবু বকর মুহাম্মাদ যাকারিয়া)',
        text: 'আপনি আমাদের কাছে যে তথ্য রাখেন, আমরা তাকে আমানত হিসেবে দেখি। এই কথাটি আমাদের নিয়তের প্রকাশ। আমাদের অঙ্গীকারগুলো এই নীতিতেই লেখা আছে।',
      },
    },
    hifzqalb: {
      nav: {
        why: 'হিফজকলব কেন',
        how: 'কিভাবে কাজ করে',
        paths: 'পথসমূহ',
        getTheApp: 'অ্যাপটি নিন',
      },
      hero: {
        bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        badge: '১০০% ফ্রি · ওয়েব ও অ্যান্ড্রয়েড',
        titleLine1: 'কুরআনকে ধারণ করুন',
        titleLine2: 'আপনার হৃদয়ে,',
        titleLine3: 'আয়াত আয়াত করে।',
        subtitle: 'হিফজকলব আপনাকে ছোট ছোট দৈনিক অধিবেশনের মাধ্যমে গাইড করে — নতুন আয়াত শিখুন, যা ভুলে যাচ্ছেন তা পুনরায় দেখুন, এবং স্মৃতি থেকে প্রমাণ করুন। আপনার হিফজ যাত্রার এক নমনীয়, সুন্দর সঙ্গী।',
        downloadAndroid: 'ডাউনলোড করুন',
        android: 'অ্যান্ড্রয়েড',
        openWebApp: 'ওয়েব অ্যাপ খুলুন',
        noAds: 'কোনো বিজ্ঞাপন নেই · কোনো সাইন-আপ নেই · কোনো খরচ নেই',
      },
      stats: {
        guidedPaths: 'গাইডেড পথ',
        surahsToRead: 'সূরা পড়ার জন্য',
        freeForever: 'চিরকাল ফ্রি',
        platforms: 'প্ল্যাটফর্ম · ওয়েব ও অ্যান্ড্রয়েড',
      },
      why: {
        eyebrow: 'হিফজকলব কেন',
        title: 'মুখস্থ করা কঠিন। ভুলে যাওয়া আরও কঠিন। আমরা উভয়ের জন্য তৈরি করেছি।',
        subtitle: 'প্রতিটি ফিচারের একটি উদ্দেশ্য — আপনার শেখা আয়াতগুলো শেখা থাকুক, কোনো চাপ ছাড়াই।',
        features: [
          {
            title: 'স্মার্ট, স্পেসড রিভিউ',
            description: 'হিফজকলব প্রতিটি আয়াত ঠিক তখনই ফিরিয়ে আনে যখন আপনি ভুলে যাওয়ার আগে — যাতে আপনার মুখস্থ করা আয়াতগুলো আজীবন থাকে।',
          },
          {
            title: 'ছোট দৈনিক অধিবেশন',
            description: 'শিখুন → রিভিউ করুন → স্মরণ করুন — মাত্র নয় মিনিটে। সালাতের মাঝে রাখা যায় এমন ছোট, টেকসই পদক্ষেপ।',
          },
          {
            title: 'অ্যাক্টিভ রিকল, পুনঃপঠন নয়',
            description: 'ফিল-ইন-দ্য-ব্ল্যাঙ্ক আয়াত টাইলস আপনাকে স্মৃতি থেকে শব্দ উদ্ধার করতে বাধ্য করে — এটিই সবচেয়ে কার্যকর উপায়।',
          },
          {
            title: 'প্রতিটি জীবনের জন্য একটি পথ',
            description: 'দৈনিক সালাতের ছোট সূরা থেকে শুরু করে পূর্ণ হিফজ — আপনার সময়ের সাথে মিলে এমন লক্ষ্য বেছে নিন, এবং যখনই প্রয়োজন পথ পরিবর্তন করুন।',
          },
          {
            title: 'একটি মুশাফ যা পড়তে ভালো লাগবে',
            description: 'উসমানি, নাসখ এবং ইন্দোপাক লিপি, সামঞ্জস্যপূর্ণ টেক্সট সাইজ, এবং শান্ত ক্রিম, সেপিয়া এবং নাইট থিম — যেকোনো সময়ের জন্য।',
          },
          {
            title: 'আপনার, অফলাইন ও ব্যক্তিগত',
            description: 'কোনো অ্যাকাউন্টের প্রয়োজন নেই। আপনার অগ্রগতি আপনার ডিভাইসে থাকে এবং কোনো সংযোগ ছাড়াই কাজ করে। কোনো বিজ্ঞাপন, কোনো ট্র্যাকিং নেই।',
          },
        ],
      },
      how: {
        eyebrow: 'কিভাবে কাজ করে',
        title: 'তিনটি ধাপ। দিনে কয়েক মিনিট।',
        step1: {
          eyebrow: 'আপনার পথ বেছে নিন',
          title: 'যেখান থেকে শুরু করুন।',
          description: 'আপনার জীবনের সাথে মিলে এমন লক্ষ্য বেছে নিন — দৈনিক সালাতের নয়টি সূরা, সম্পূর্ণ জুজ আম্মা, প্রিয় আধ্যাত্মিক সূরাগুলো, অথবা পূর্ণ হিফজ। প্রতিটি পথ আপনার জন্য গতি ও ক্রমানুসারে সাজানো।',
          features: [
            'প্রতিটি পথে কী আছে তা আগে দেখুন',
            'যেকোনো সময় পথ পরিবর্তন করুন, আপনার অগ্রগতি সাথে থাকবে',
          ],
          screenTitle: 'কোথায় শুরু করবেন?',
          path1: 'জুজ আম্মা মাস্টারি',
          path1Desc: 'শেষ জুজটি মাস্টার করুন, এক সূরা এক সূরা করে।',
          path2: 'দৈনিক সালাত সূরা',
          path2Desc: 'প্রতিটি সালাতে আপনি যে নয়টি সূরা পড়েন।',
          path3: 'আধ্যাত্মিক সূরা',
        },
        step2: {
          eyebrow: 'আপনার দৈনিক অধিবেশন',
          title: 'একটি আয়াত শিখুন। ধীরে ধীরে।',
          description: 'প্রতিটি নতুন আয়াত তার উচ্চারণ, অর্থ এবং তিলাওয়াত সহ আসে। শুনুন, জোরে পুনরাবৃত্তি করুন, এবং গ্রহণ করুন — একটি আয়াত একটি আয়াত করে, কখনও একসাথে অনেকগুলো নয়।',
          features: [
            'প্রতিটি আয়াতের জন্য পরিষ্কার তিলাওয়াত অডিও',
            'উচ্চারণ এবং অর্থ, চালু বা বন্ধ করুন',
          ],
          badge: 'মুখস্থ করার জন্য নতুন আয়াত',
          surahVerse: 'আল-ইখলাস · আয়াত ১',
          arabicText: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
          transliteration: 'কুল হুওয়াল্লাহু আহাদ',
          translation: 'বলুন: তিনি আল্লাহ, এক।',
          instruction: 'শুনুন, তারপর তিনবার জোরে পুনরাবৃত্তি করুন।',
          button: 'আমি শিখে ফেলেছি',
        },
        step3: {
          eyebrow: 'অ্যাক্টিভ রিকল',
          title: 'স্মৃতি থেকে প্রমাণ করুন।',
          description: 'আয়াত থেকে শব্দগুলো বাদ পড়ে যায় এবং আপনি স্মৃতি থেকে ফাঁকা স্থানগুলো পূরণ করেন। পঠনকে বাস্তব ধারণে পরিণত করে এমন একটি ছোট, সৎ পরীক্ষা — এবং হিফজকলবকে জানায় কখন আয়াত ফিরিয়ে আনা হবে।',
          features: [
            'অ্যাপকে জানান আপনি কতটা ভালো জানতেন',
            'কঠিন আয়াতগুলো স্বয়ংক্রিয়ভাবে আগে ফিরে আসে',
          ],
          badge: 'স্মৃতি থেকে পূরণ করুন',
          surahVerse: 'আন-নাসর · আয়াত ১',
          cue: 'ইঙ্গিত',
          cueText: 'যখন আল্লাহর সাহায্য ও বিজয় আসে,',
          instruction: 'প্রতিটি ফাঁকা স্থানে ট্যাপ করুন যখন আপনি স্মরণ করতে পারবেন',
        },
      },
      mushaf: {
        eyebrow: 'মুশাফ',
        title: 'একটি পাঠন অভিজ্ঞতা যা শব্দগুলোর সম্মান করে।',
        description: 'যেকোনো সূরা সম্পূর্ণ পড়ুন, প্রতিটি আয়াত মুখস্থ হিসেবে চিহ্নিত করুন, এবং পেজটিকে সত্যিই আপনার করুন — লিপি, সাইজ, এবং একটি থিম বেছে নিন যা ফজর থেকে ইশার জন্য চোখের জন্য সহজ।',
        scripts: ['উসমানি', 'নাসখ', 'ইন্দোপাক', 'ক্রিম', 'সেপিয়া', 'নাইট'],
        surahInfo: 'ইখলাস · মক্কি · ৪ আয়াত',
        memorized: 'মুখস্থ',
        verse1Translation: 'বলুন: তিনি আল্লাহ, এক।',
        verse2Translation: 'আল্লাহ, চিরন্তন আশ্রয়।',
      },
      paths: {
        eyebrow: 'আপনার পথ বেছে নিন',
        title: 'আপনার জীবনের সাথে মিলে এমন যাত্রা খুঁজুন।',
        subtitle: 'আপনার হাতে পাঁচ মিনিট হোক বা আজীবন, আপনার জন্য একটি পথ আছে।',
        prayer: {
          title: 'দৈনিক সালাত সূরা',
          subtitle: '৯ সূরা · যা আপনি পড়েন',
          description: 'প্রতিটি সালাতে আপনি যে ছোট সূরাগুলো পড়েন তা মুখস্থ করুন — সঠিক প্রথম ধাপ।',
          duration: '~৫ মিনিট · ৩ সপ্তাহ',
          difficulty: 'নমনীয়',
        },
        juz: {
          title: 'জুজ আম্মা মাস্টারি',
          subtitle: '৩৭ সূরা · ৩০তম জুজ',
          description: 'যে জুজ দিয়ে প্রতিটি হাফেজ শুরু করে — ছোট, ছন্দময়, সবচেয়ে সহজ সূরা থেকে শুরু করে ক্রমানুসারে সাজানো।',
          duration: '~১২ মিনিট · ৫ মাস',
          difficulty: 'স্থির',
        },
        spiritual: {
          title: 'নির্বাচিত আধ্যাত্মিক সূরা',
          subtitle: '৪ সূরা · প্রিয় অধ্যায়',
          description: 'ইয়া-সিন, আল-কাহফ, আর-রাহমান এবং আল-মুলক — ধীরে ধীরে, নমনীয় অংশে ভাগ করা।',
          duration: '~১৫ মিনিট · ৮ মাস',
          difficulty: 'গভীর',
        },
        full: {
          title: 'পূর্ণ হিফজ',
          subtitle: '১১৪ সূরা · সম্পূর্ণ কুরআন',
          description: 'আজীবনের যাত্রা — নতুন মুখস্থকরণ ধ্রুবক রিভিউ সহ নির্ধারিত, যাতে কিছুই হারিয়ে না যায়।',
          duration: '~২৫ মিনিট · আপনার সাথে গতি',
          difficulty: 'আজীবন',
        },
      },
      cta: {
        eyebrow: 'আল্লাহর জন্য ফ্রি',
        title: 'আজ থেকেই আপনার হিফজ শুরু করুন।',
        description: 'হিফজকলব সম্পূর্ণ ফ্রি — কোনো বিজ্ঞাপন, কোনো সাবস্ক্রিপশন, কোনো সাইন-আপ নেই। হিদায়াসফটের আয়ের একটি অংশ আমানা ফান্ডের মাধ্যমে সুদমুক্ত ঋণে যায়, তাই প্রতিটি ব্যবহার একটি ছোট সদকায়ে জারিয়া।',
        downloadAndroid: 'ডাউনলোড করুন',
        android: 'অ্যান্ড্রয়েড',
        openWebApp: 'ওয়েব অ্যাপ খুলুন',
        features: [
          'কোনো অ্যাকাউন্টের প্রয়োজন নেই',
          'অফলাইনে কাজ করে',
          'কখনও কোনো বিজ্ঞাপন নেই',
        ],
      },
      footer: {
        tagline: 'কুরআন মুখস্থ ও রিভিশনের জন্য এক নমনীয় সঙ্গী — হিদায়াসফট দ্বারা ইহসানের সাথে তৈরি, উম্মাহর জন্য ডিজিটাল সমাধান।',
        verse: 'وَأَنْ لَيْسَ لِلْإِنْسَانِ إِلَّا مَا سَعَىٰ',
        verseTranslation: '"আর মানুষের জন্য তা-ই থাকে, যার জন্য সে চেষ্টা করে।" — কুরআন ৫৩:৩৯',
        productsTitle: 'অ্যাপ',
        hidayasoftTitle: 'হিদায়াসফট',
        copyright: '© ২০২৬ হিদায়াসফট · উম্মাহর জন্য ইহসানের সাথে নির্মিত',
        free: 'ফ্রি · ওয়েব ও অ্যান্ড্রয়েড',
        privacyLink: 'গোপনীয়তা নীতি',
      },
      privacy: {
        eyebrow: 'গোপনীয়তা নীতি',
        title: 'আপনার গোপনীয়তা, সম্মানিত।',
        lastUpdated: 'সর্বশেষ হালনাগাদ: ১৮ জুলাই ২০২৬',
        intro:
          'হিফজকলব ("অ্যাপ") হিদায়াসফট দ্বারা তৈরি ও পরিচালিত। এই নীতিতে ব্যাখ্যা করা হয়েছে হিফজকলব কী তথ্য সংগ্রহ করে, তা কীভাবে ব্যবহৃত হয়, এবং আপনি কীভাবে তা নিয়ন্ত্রণ বা মুছে ফেলতে পারেন। হিফজকলব সম্পূর্ণ অফলাইনে কাজ করার জন্য তৈরি এবং ব্যবহারের জন্য কোনো অ্যাকাউন্টের প্রয়োজন নেই।',
        sections: [
          {
            heading: 'আমরা যে তথ্য সংগ্রহ করি',
            paragraphs: [
              'হিফজকলব ব্যবহারের জন্য অ্যাকাউন্ট তৈরির প্রয়োজন নেই। আপনার মুখস্থের অগ্রগতি, সেটিংস এবং পছন্দসমূহ ডিফল্টভাবে আপনার ডিভাইসে স্থানীয়ভাবে সংরক্ষিত হয়।',
              'আপনি যদি আপনার অগ্রগতি ব্যাকআপ বা বিভিন্ন ডিভাইসে সিঙ্ক করার জন্য গুগল দিয়ে সাইন ইন করা বেছে নেন, তাহলে আমরা শুধুমাত্র আপনার গুগল অ্যাকাউন্ট থেকে আপনার নাম ও ইমেইল ঠিকানা পাই। আমরা আপনার গুগল পাসওয়ার্ড গ্রহণ বা সংরক্ষণ করি না।',
              'অ্যাপটি মৌলিক, সমষ্টিগত ডায়াগনস্টিকসের জন্য ফায়ারবেস (একটি গুগল সেবা) ব্যবহার করতে পারে — যেমন ক্র্যাশ রিপোর্ট ও অজ্ঞাতনামা ব্যবহার-সংক্রান্ত অ্যানালিটিক্স — যা আমাদের বাগ ঠিক করতে ও অ্যাপ উন্নত করতে সাহায্য করে। এই ডায়াগনস্টিক তথ্য আপনার নাম বা ইমেইলের সাথে যুক্ত থাকে না।',
            ],
          },
          {
            heading: 'আমরা আপনার তথ্য কীভাবে ব্যবহার করি',
            paragraphs: [
              'আপনার নাম ও ইমেইল (গুগল সাইন-ইন ব্যবহারকারীদের জন্য) শুধুমাত্র আপনার অ্যাকাউন্ট শনাক্ত করতে ও বিভিন্ন ডিভাইসে আপনার মুখস্থের অগ্রগতি সিঙ্ক করতে ব্যবহৃত হয়।',
              'আমরা বিজ্ঞাপন বা মার্কেটিংয়ের উদ্দেশ্যে আপনার ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি, ভাড়া বা শেয়ার করি না। হিফজকলবে কোনো বিজ্ঞাপন নেই।',
            ],
          },
          {
            heading: 'আপনার তথ্য মুছে ফেলা',
            paragraphs: [
              'আপনি যদি গুগল দিয়ে সাইন ইন করে থাকেন, তাহলে আমাদের সংরক্ষিত আপনার নাম ও ইমেইল যেকোনো সময় স্থায়ীভাবে মুছে ফেলা যায়, সরাসরি অ্যাপের ভেতর থেকেই — আমাদের সাথে যোগাযোগ করার প্রয়োজন নেই।',
              'অ্যাপটি খুলুন, সেটিংসে যান, পৃষ্ঠার একেবারে নিচে স্ক্রল করুন, এবং "অ্যাকাউন্ট ডিলিট করুন" বাটনে ট্যাপ করুন। এটি আমাদের সিস্টেম থেকে আপনার সংরক্ষিত নাম ও ইমেইল স্থায়ীভাবে সরিয়ে দেয়।',
              'আপনি যদি কখনো গুগল দিয়ে সাইন ইন না করে থাকেন, তাহলে আমরা আপনার সম্পর্কে কোনো অ্যাকাউন্ট তথ্য রাখি না — আপনার অগ্রগতি শুধুমাত্র আপনার ডিভাইসে থাকে, এবং আপনি যেকোনো সময় অ্যাপের ডেটা মুছে বা অ্যাপটি আনইনস্টল করে তা সরিয়ে ফেলতে পারেন।',
            ],
          },
          {
            heading: 'তথ্য সংরক্ষণ ও নিরাপত্তা',
            paragraphs: [
              'গুগল সাইন-ইন ব্যবহারকারীদের অ্যাকাউন্ট তথ্য (নাম ও ইমেইল) গুগল পরিচালিত একটি সেবা, ফায়ারবেস অথেন্টিকেশন ব্যবহার করে, শিল্প-মানের সুরক্ষা ব্যবস্থাসহ নিরাপদে সংরক্ষিত হয়।',
              'আমরা আপনার তথ্যকে অননুমোদিত প্রবেশাধিকার, পরিবর্তন বা প্রকাশ থেকে রক্ষা করতে যুক্তিসঙ্গত প্রযুক্তিগত ও সাংগঠনিক ব্যবস্থা গ্রহণ করি।',
            ],
          },
          {
            heading: 'শিশুদের গোপনীয়তা',
            paragraphs: [
              'কুরআন মুখস্থের সঙ্গী হিসেবে হিফজকলব সকল বয়সের জন্য, শিশুদের সহ, উপযোগী। এই নীতিতে বর্ণিত তথ্যের চেয়ে বেশি কোনো তথ্য আমরা জেনেশুনে শিশুদের কাছ থেকে সংগ্রহ করি না, এবং গুগল সাইন-ইন ঐচ্ছিক এবং পিতামাতা বা অভিভাবকের সচেতনতার সাথে ব্যবহারের উদ্দেশ্যে তৈরি।',
            ],
          },
          {
            heading: 'এই নীতিতে পরিবর্তন',
            paragraphs: [
              'অ্যাপ বা প্রযোজ্য আইনের পরিবর্তন প্রতিফলিত করতে আমরা সময়ে সময়ে এই গোপনীয়তা নীতি হালনাগাদ করতে পারি। উল্লেখযোগ্য পরিবর্তনগুলো উপরের "সর্বশেষ হালনাগাদ" তারিখ পরিবর্তনের মাধ্যমে প্রতিফলিত হবে।',
            ],
          },
          {
            heading: 'যোগাযোগ করুন',
            paragraphs: [
              'এই গোপনীয়তা নীতি বা আপনার তথ্য কীভাবে পরিচালিত হয় সে সম্পর্কে কোনো প্রশ্ন থাকলে, hidayasoft@gmail.com-এ আমাদের সাথে যোগাযোগ করুন।',
            ],
          },
        ],
      },
    },
    hidayaerp: {
      nav: {
        features: 'ফিচার',
        storefront: 'অনলাইন শপ',
        roles: 'টিম ও রোল',
        pricing: 'মূল্য',
        cta: 'ফ্রি ট্রায়াল শুরু করুন',
        ctaShort: 'ফ্রি ট্রায়াল',
        byHidayaSoft: 'হিদায়াসফট-এর পণ্য',
        backToHidayaSoft: 'হিদায়াসফট হোম',
        menuLabel: 'মেনু খুলুন',
        whatsappPrefill: 'আসসালামু আলাইকুম, আমি হিদায়াERP-এর এক মাসের ফ্রি ট্রায়াল শুরু করতে চাই।',
      },
      hero: {
        badge: 'ফেসবুক, ইনস্টাগ্রাম ও টিকটক বিক্রেতাদের জন্য',
        title: 'স্টক, বিক্রয় ও ক্রয় — অনলাইনে হোক বা দোকানে, সব এক সিস্টেমে।',
        subtitle: 'গ্যাজেট, পোশাক, কসমেটিকস বা আতর — যা-ই বিক্রি করুন, হিদায়াERP আপনার স্টক, অর্ডার, পেমেন্ট ও টিমকে এক জায়গায় মিলিয়ে রাখে। প্রস্তুত হলে একই স্টকের সাথে যুক্ত নিজের অনলাইন শপও চালু করতে পারবেন।',
        emailUs: 'ইমেইল করুন',
        whatsappUs: 'হোয়াটসঅ্যাপ করুন',
        builtFor: 'যেসব ব্যবসার জন্য তৈরি:',
        tags: ['গ্যাজেট ও ইলেকট্রনিক্স', 'পোশাক ও ফ্যাশন', 'কসমেটিকস ও বিউটি', 'জুয়েলারি ও অ্যাক্সেসরিজ', 'পারফিউম, আতর ও ডিক্যান্ট', 'পাইকারি ও ডিস্ট্রিবিউশন'],
        trialNote: 'এক মাস বিনামূল্যে ব্যবহার করে দেখুন। চালিয়ে যাওয়ার সিদ্ধান্ত না নেওয়া পর্যন্ত কোনো পেমেন্ট নেই।',
      },
      features: {
        eyebrow: 'ফিচার',
        title: 'আপনার ব্যাক অফিসের জন্য প্রয়োজনীয় সবকিছু',
        subtitle: 'স্প্রেডশিট ও এলোমেলো খাতার বদলে এমন একটি সিস্টেম ব্যবহার করুন যার উপর পুরো টিম ভরসা করতে পারে।',
        items: [
          { title: 'ইনভেন্টরি ম্যানেজমেন্ট', description: 'প্রতিটি পণ্যের রিয়েল-টাইম স্টক লেভেল, লো-স্টক অ্যালার্ট এবং লাইভ ইনভেন্টরি ভ্যালুয়েশন।' },
          { title: 'বিক্রয়, রিফান্ড ও রিটার্ন', description: 'বিক্রয় অর্ডার, ইনভয়েস, আংশিক পেমেন্ট, রিফান্ড ও রিটার্ন, সাথে আপনার নিজের ডেলিভারি চার্জ, ভ্যাট/ট্যাক্স ও রাউন্ডিং।' },
          { title: 'ক্রয় ও সাপ্লায়ার', description: 'পারচেজ অর্ডার, সাপ্লায়ার লেজার ও পেমেন্ট বকেয়া — কার পাওনা কত তা সবসময় জানা থাকবে।' },
          { title: 'বাল্কে কিনুন, পিসে বিক্রি করুন', description: 'এক ইউনিটে কিনুন, আরেক ইউনিটে বিক্রি করুন — কার্টন থেকে পিস, বোতল থেকে মিলিলিটার, রোল থেকে গজ।' },
          { title: 'টিম রোল ও পারমিশন', description: 'মালিক, ম্যানেজার ও স্টাফকে ঠিক যতটুকু প্রয়োজন ততটুকু অ্যাক্সেস দিন — এর বেশি নয়।' },
          { title: 'রিপোর্ট ও ইনসাইট', description: 'বিক্রয়, মুনাফা ও ইনভেন্টরি চলাচলের দৈনিক, সাপ্তাহিক ও মাসিক রিপোর্ট।' },
        ],
      },
      storefront: {
        eyebrow: 'নিজের অনলাইন শপ',
        title: 'শুধু ইনবক্সে নয়, নিজের ওয়েবসাইটেও বিক্রি করুন।',
        subtitle: 'ফেসবুক, ইনস্টাগ্রাম, টিকটক বা হোয়াটসঅ্যাপে বিক্রি করেন? একটি লিংক শেয়ার করুন, কাস্টমার নিজেই পণ্য দেখে অর্ডার করবেন। প্রতিটি অর্ডার সরাসরি হিদায়াERP-তে আসে, স্টকও আপডেট হয়।',
        items: [
          { title: 'আপনার শপ, আপনার ঠিকানা', description: 'হোস্টিং আমাদের। শুরু করুন ফ্রি yourshop.hidayasoft.com ঠিকানায়, অথবা যুক্ত করুন নিজের ডোমেইন।' },
          { title: 'টেমপ্লেট বেছে নিন, সাজান নিজের মতো', description: 'একাধিক টেমপ্লেট থেকে বেছে নিন, তারপর আপনার ব্র্যান্ড অনুযায়ী ডিজাইন ও লেআউট সাজিয়ে নিন।' },
          { title: 'বাংলা ও ইংরেজিতে', description: 'আপনার শপ বাংলা বা ইংরেজিতে দেখানো যায়, যাতে প্রত্যেক কাস্টমার স্বচ্ছন্দে পড়তে পারেন।' },
          { title: 'সহজ চেকআউট, অ্যাকাউন্ট লাগে না', description: 'কাস্টমার শুধু নাম, ফোন, ঠিকানা ও একটি নোট দিয়েই অর্ডার করেন। আপনার ডেলিভারি চার্জ, ভ্যাট/ট্যাক্স ও রাউন্ডিং স্বয়ংক্রিয়ভাবে যোগ হয়।' },
          { title: 'বিকাশ, নগদ বা ব্যাংক — যাচাই আপনার হাতে', description: 'কাস্টমার আপনাকে পেমেন্ট করে ট্রানজ্যাকশন আইডি দেন ও পেমেন্টের স্ক্রিনশট আপলোড করেন। প্রতিটি পেমেন্ট আপনি নিজে যাচাই করেন।' },
          { title: 'অর্ডার ও স্টক এক জায়গায়', description: 'অনলাইন অর্ডার সরাসরি আপনার ERP-তে আসে, স্টকও আপডেট হয় স্বয়ংক্রিয়ভাবে। ইনবক্স থেকে অর্ডার আর খাতায় তুলতে হবে না।' },
        ],
        alsoIncluded: 'আরও থাকছে: রেফারেন্স নম্বর দিয়ে কাস্টমার নিজেই অর্ডার ট্র্যাক করতে পারেন, আর আপনি নিজের লেখা শপ পলিসি প্রকাশ করতে পারেন।',
        planNote: 'ERP + স্টোরফ্রন্ট প্ল্যানে অন্তর্ভুক্ত। প্রথম মাস বিনামূল্যে।',
        pricingLink: 'মূল্য দেখুন',
      },
      unitConversion: {
        eyebrow: 'ইউনিট কনভার্সন',
        title: 'কার্টনে কিনুন। পিসে বিক্রি করুন।',
        description: 'অনেক ব্যবসা এক ইউনিটে স্টক কেনে আর আরেক ইউনিটে বিক্রি করে: কার্টনভর্তি চার্জার বিক্রি হয় একটি একটি করে, আতরের বোতল বিক্রি হয় মিলিলিটারে, কাপড়ের রোল বিক্রি হয় গজে। হিদায়াERP স্বয়ংক্রিয়ভাবে রূপান্তর করে, তাই আপনার স্টকের হিসাব সবসময় সঠিক থাকে।',
        points: [
          'যেকোনো পণ্যের জন্য আলাদা পারচেজ ইউনিট ও সেলস ইউনিট সেট করুন — কার্টন বনাম পিস, ডজন বনাম পিস, বোতল বনাম মিলিলিটার, রোল বনাম গজ।',
          'যে ইউনিটেই বিক্রি হোক না কেন, স্টক স্বয়ংক্রিয়ভাবে বেস ইউনিটে ট্র্যাক ও কর্তন হয়।',
          'পাইকারি কার্টন, কাপড়, পারফিউম ও আতর, মধু, তেল এবং খোলা বা মেপে বিক্রি হয় এমন যেকোনো পণ্যের জন্য উপযোগী। শুধু গোটা পণ্য বিক্রি করলে এটি ব্যবহার না করলেও চলবে।',
        ],
      },
      transactionDetail: {
        eyebrow: 'লেনদেনের বিবরণ',
        title: 'প্রতিটি অর্ডারে থাকে পূর্ণাঙ্গ তথ্য।',
        description: 'যেকোনো বিক্রয় বা ক্রয় খুলে দেখুন বিক্রিত পণ্য, ডেলিভারি ও পেমেন্ট শর্ত, খরচ, বিজনেস ইনসাইট এবং পার্টির তথ্য — সব এক পৃষ্ঠায়, ঠিক যেখানে দরকার সেখানেই রিফান্ড ও রিটার্নের অপশনসহ।',
        points: [
          'কাস্টমাইজযোগ্য ডেলিভারি চার্জ, ভ্যাট/ট্যাক্স ও রাউন্ডিং, সাথে আংশিক পেমেন্ট ও বকেয়া ব্যালেন্স, সবই স্বয়ংক্রিয়ভাবে হিসাব হয়।',
          'প্রতিটি অর্ডার থেকে এক ক্লিকে রিফান্ড, রিটার্ন, ডুপ্লিকেট ও প্রিন্টযোগ্য ইনভয়েস।',
          'প্রকৃত খরচ ও ব্যয়ের তথ্য থেকে প্রতি অর্ডারের নিট মুনাফা ও মার্জিন হিসাব হয়।',
        ],
      },
      roles: {
        eyebrow: 'রোল ও টিম',
        title: 'আপনার দোকান, আপনার নিয়মে রোল',
        subtitle: 'দোকানের প্রতিটি কাজের জন্য আলাদা রোল তৈরি করুন, আর ঠিক করে দিন কে কী দেখতে, এডিট করতে বা মুছতে পারবে। চাইলে তৈরি থাকা তিনটি রোলও সরাসরি ব্যবহার করতে পারেন।',
        items: [
          { tag: 'নিজস্ব রোল', title: 'নিজের মতো রোল বানান', description: '"ডেলিভারি স্টাফ" নামে একটি রোল বানান, যে বিক্রয় অর্ডার দেখতে ও আপডেট করতে পারবে, কিন্তু আপনার ক্রয়, খরচ বা রিপোর্ট দেখতে পাবে না। প্রতিটি অংশে দেখা, এডিট ও মোছার অনুমতি আলাদা করে দিন।' },
          { tag: 'মালিক', title: 'অর্গানাইজেশন অ্যাডমিন', description: 'পূর্ণ নিয়ন্ত্রণ — দোকানের সেটিংস, টিম, রোল ও প্রতিটি মডিউল।' },
          { tag: 'তদারকি', title: 'ম্যানেজার', description: 'দৈনন্দিন কাজ চালান, রিপোর্ট ও কার্যক্রমের লগ দেখেন, খরচের চেয়ে কম দামে বিক্রি অনুমোদন করতে পারেন। দোকানের সেটিংস বা রোল বদলাতে পারেন না।' },
          { tag: 'দৈনন্দিন', title: 'স্টাফ', description: 'বিক্রয়, ক্রয়, স্টক, পেমেন্ট ও খরচ এন্ট্রি করেন। কোনো রেকর্ড মুছতে, রিপোর্ট দেখতে বা টিম সামলাতে পারেন না।' },
        ],
        note: 'কারও জন্য একটু বেশি বা কম অনুমতি দরকার? নতুন রোল না বানিয়েই শুধু তার অ্যাক্সেস বদলে দিন। একাধিক দোকান বা শাখা? প্রতিটির ডেটা, টিম ও রোল আলাদা।',
      },
      pricing: {
        eyebrow: 'মূল্য',
        title: 'সহজ, স্বচ্ছ মূল্য কাঠামো',
        subtitle: 'যেকোনো প্ল্যান এক মাস বিনামূল্যে ব্যবহার করে দেখুন, কোনো পেমেন্ট ছাড়াই। চালিয়ে গেলে একবারই ৳৫,০০০ সেটআপ ফি, তারপর মাসিক বা বার্ষিক পেমেন্ট। মূল্য টাকায় (BDT)।',
        trialTitle: 'প্রথম মাস বিনামূল্যে',
        trialText: 'দুই প্ল্যানেই। ট্রায়ালের সময় কোনো পেমেন্ট নেই, আর চালিয়ে গেলে আপনার সব সেটআপ ও ডেটা থেকে যাবে।',
        monthlyLabel: 'মাসিক',
        yearlyLabel: 'বার্ষিক',
        plans: [
          {
            name: 'শুধু ERP',
            badge: '',
            monthly: { price: '৳১,০০০', period: 'প্রতি মাসে' },
            yearly: { price: '৳৮,০০০', period: 'প্রতি বছরে', compare: '৳১২,০০০', compareSr: 'মাসিক দিলে ৳১২,০০০।', save: 'বছরে ৳৪,০০০ সাশ্রয়' },
            description: 'স্টক, বিক্রয় ও ক্রয় এক জায়গা থেকে পরিচালনা করুন।',
            features: [
              'কার্টনে কিনে পিসে বিক্রি করলেও স্টকের হিসাব থাকে নির্ভুল',
              'প্রতিটি অর্ডারে আপনার ডেলিভারি চার্জ, ভ্যাট/ট্যাক্স ও রাউন্ডিং স্বয়ংক্রিয়ভাবে যোগ হয়',
              'মুনাফা, কাস্টমারের বকেয়া ও সাপ্লায়ারের পাওনা এক নজরে, খাতা ছাড়াই',
            ],
          },
          {
            name: 'ERP + স্টোরফ্রন্ট',
            badge: 'অনলাইনে বিক্রির জন্য',
            monthly: { price: '৳২,০০০', period: 'প্রতি মাসে' },
            yearly: { price: '৳২০,০০০', period: 'প্রতি বছরে', compare: '৳২৪,০০০', compareSr: 'মাসিক দিলে ৳২৪,০০০।', save: 'বছরে ৳৪,০০০ সাশ্রয়' },
            description: 'শুধু ERP প্ল্যানের সবকিছু, সাথে নিজের অনলাইন শপ।',
            features: [
              'নিজের অনলাইন শপ: টেমপ্লেট বেছে নিন, ডিজাইন সাজান নিজের মতো',
              'আমরা হোস্ট করি: ফ্রি yourshop.hidayasoft.com ঠিকানা, অথবা আপনার নিজের ডোমেইন',
              'চেকআউটে আপনার ডেলিভারি চার্জ, ভ্যাট/ট্যাক্স ও রাউন্ডিং যোগ হয়, আর অর্ডার সরাসরি ERP-তে আসে, স্টকও স্বয়ংক্রিয়ভাবে আপডেট হয়',
            ],
          },
        ],
        notes: [
          '৳৫,০০০ সেটআপ ফি একবারই নেওয়া হয়, শুধু ফ্রি মাসের পর চালিয়ে গেলে। সার্ভিস সক্রিয় থাকলে আর সেটআপ ফি লাগবে না।',
          'দুই প্ল্যানেই ২ জন ইউজার অন্তর্ভুক্ত (১ অ্যাডমিন + ১ স্টাফ)। আরও ইউজার লাগলে আমাদের সাথে যোগাযোগ করুন।',
        ],
        includesTitle: 'প্রতিটি প্ল্যানে থাকছে',
        includes: [
          'সম্পূর্ণ ERP প্ল্যাটফর্ম অ্যাক্সেস',
          'নিয়মিত সিকিউরিটি ও ভার্সন আপডেট',
          'স্ট্যান্ডার্ড বিজনেস-আওয়ার টেকনিক্যাল সাপোর্ট',
          'বাগ ফিক্স ও সিস্টেম গাইডেন্স',
          'অটোমেটিক বেসিক ডেটা ব্যাকআপ',
        ],
        flexibleTitle: 'নমনীয় প্ল্যান',
        flexible: [
          'মাসিক প্ল্যানে কোনো ন্যূনতম মেয়াদ নেই: যেকোনো সময় বাতিল করুন।',
          'যেকোনো সময় মাসিক থেকে বার্ষিকে যেতে পারবেন।',
          'পরে স্টোরফ্রন্ট যোগ করুন, অথবা রিনিউয়ালের সময় শুধু ERP-তে ফিরে আসুন।',
        ],
      },
      contact: {
        title: 'আপনার ব্যবসাকে গুছিয়ে নিতে প্রস্তুত?',
        subtitle: 'যোগাযোগ করুন, আমরা কয়েক সপ্তাহ নয়, কয়েক দিনেই আপনাকে সেটআপ করে দেব।',
        emailCta: 'hidayasoft@gmail.com',
        whatsappCta: 'হোয়াটসঅ্যাপ +৬০ ১১-২৪১৫ ৩৪১৭',
        trialNote: 'প্রথম মাস বিনামূল্যে, আর চালিয়ে গেলে আপনার সব সেটআপ ও ডেটা থেকে যাবে।',
      },
    },
  },
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // 1. Check URL parameters first (good for SEO crawling)
    const params = new URLSearchParams(window.location.search)
    const langParam = params.get('lang')
    if (langParam === 'bn' || langParam === 'en') return langParam

    // 2. Check local storage
    const saved = localStorage.getItem('hidayasoft-lang')
    if (saved === 'bn' || saved === 'en') return saved

    // 3. Check browser language
    const browserLang = navigator.language || navigator.userLanguage
    if (browserLang.startsWith('bn')) return 'bn'

    return 'en'
  })

  useEffect(() => {
    localStorage.setItem('hidayasoft-lang', language)
    const root = document.documentElement
    root.setAttribute('lang', language)
    root.classList.toggle('lang-bn', language === 'bn')

    // Update URL if needed for consistent crawling, or just leave it
    // We don't want to force ?lang=en on everyone, but ?lang=bn is useful
  }, [language])

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'bn' : 'en'))
  }

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    isBangla: language === 'bn',
    t: translations[language],
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
