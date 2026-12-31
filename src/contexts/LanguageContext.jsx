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
      contact: 'Contact',
      getInTouch: 'Get in touch',
      menuLabel: 'Open menu',
    },
    hero: {
      eyebrow: 'Digital solutions for the Ummah',
      titleLine1: 'Technology with',
      titleLine2: 'barakah & purpose',
      subtitle:
        'Trustworthy software for the Ummah — interest-free finance, business, schools and the Qur’an.',
      cta1: 'Explore our products',
      cta2: 'HidayaERP for sellers',
      features: [
        { title: 'Modern & smooth', desc: 'Polished and intuitive.' },
        { title: 'Trustworthy', desc: 'Privacy-first and ethical.' },
        { title: 'Purpose-driven', desc: 'Part of our income supports Amana Fund.' },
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
        'We’re a faith-conscious software studio. We began by building Amana Fund’s website and software for Qard Hasan loans — now we build for businesses, schools and Qur’an learners.',
      verseTrans: '“And that there is nothing for man except what he strives for.” — Qur’an 53:39',
      stats: [
        { v: '4+', l: 'Products in motion' },
        { v: '100%', l: 'Faith-conscious' },
        { v: '0%', l: 'Riba (interest)' },
      ],
      values: [
        { title: 'Faith-first', description: 'Halal, beneficial, sincere in intention.' },
        { title: 'Trust & privacy', description: 'Privacy-first design, digital amanah.' },
        { title: 'Excellence (Ihsan)', description: 'Modern, smooth, reliable software.' },
        { title: 'For the Ummah', description: 'Built for real community needs.' },
      ],
    },
    products: {
      eyebrow: 'What we build',
      title: 'Software in service of faith and community.',
      learnMore: 'Learn more',
      talkToUs: 'Talk to us about it',
      status: { Live: 'Live', Building: 'Building', 'In progress': 'In progress' },
      items: [
        { title: 'HidayaERP', tagline: 'Stock & sales, simplified', description: 'Stock, sales and purchases in one place, plus an optional online shop.', screenAlt: 'Studio Noor, an online clothing shop built with HidayaERP' },
        { title: 'Amana Fund', tagline: 'Interest-free micro-finance', description: 'Qard Hasan loans for families. We built their website and software.', screenAlt: 'The Amana Fund website in Bangla, showing Qard Hasan, institutional zakat and hybrid financing' },
        { title: 'HifzQalb', tagline: 'A friend for your hifz', description: 'A companion that reminds you of the verses you forget.', screenAlt: 'hifzQalb open at Surah Al-Mulk, with Bangla meaning and a Listen button' },
        { title: 'School Management', tagline: 'For schools & investors', description: 'Teacher, student and investor records, attendance, salary and tuition.' },
      ],
    },
    contact: {
      eyebrow: 'Get in touch',
      title: 'Let’s build something for the ummah.',
      subtitle: 'Institution, investor or cause — let’s talk.',
      cta: 'Start a conversation',
      whatsappCta: 'WhatsApp us',
      whatsappPrefill: 'Assalamu alaikum, I’d like to talk to HidayaSoft.',
    },
    footer: {
      tagline: 'Digital solutions for the ummah.',
      note: 'We believe in doing business with purpose. A portion of our revenue goes towards Sadaqah and charitable initiatives to serve the Ummah.',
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
        Careers: 'Careers',
        About: 'About',
        Contact: 'Contact',
      },
    },
    privacy: {
      eyebrow: 'Privacy policy',
      title: 'How we look after your information',
      lastUpdated: 'Last updated: 21 December 2026',
      backLink: 'Back to HidayaSoft',
      intro: 'This policy explains what personal data HidayaSoft collects on hidayasoft.com and in HidayaERP, why we collect it, who helps us process it, and how you can see, correct or delete it.',
      summaryTitle: 'At a glance',
      summary: [
        'We use Google Analytics (through Google Tag Manager) to count visits and button clicks. No ads, and we never sell personal data.',
        'Analytics sets cookies but receives no names, phone numbers or emails. We have no forms. Your theme and language choices stay in your browser.',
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
          'We use Google Analytics, loaded through Google Tag Manager, to see which pages are visited and which buttons are clicked, so we can improve the site. It sets cookies and receives your IP address and browser details. We do not send it your name, phone number, email or message text. The website has no advertising and no forms. You can block these cookies in your browser or with a content blocker, and the site still works.',
          'Your theme (light or dark) and language choice are saved in your own browser’s local storage so the site remembers them. They are not sent to us.',
          'To deliver the pages, our hosting provider, Cloudflare, Google Fonts and Google (Analytics, via Tag Manager) receive technical details such as your IP address and browser type, as happens with any website. They handle this under their own privacy policies.',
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
      seo: {
        title: 'hifzQalb: Memorize the Quran, One Verse at a Time | HidayaSoft',
        ogTitle: 'Carry the Quran in your heart, one verse at a time',
        description: 'hifzQalb is a free app to memorize the Quran a few minutes a day. Listen, recite from memory and revise the verses you find hard. In English and Bangla, no ads, no account.',
        imageAlt: 'hifzQalb, an app to read, listen to and memorize the Quran',
      },
      nav: {
        label: 'Menu',
        open: 'Open menu',
        close: 'Close menu',
        memorize: 'Memorize',
        progress: 'Progress',
        read: 'Read and listen',
        questions: 'Questions',
        by: 'by HidayaSoft',
        also: 'Also from HidayaSoft',
        openApp: 'Open hifzQalb',
      },
      hero: {
        title: 'Carry the Quran in your heart, one verse at a time',
        text: 'Give it a few minutes a day, and let it fill your prayers, your quiet moments and your whole life.',
        cta: 'Start my first verse',
        note: 'A free app to memorize the Quran, in English and Bangla. No ads, and no account needed.',
      },
      daily: {
        title: 'Small steps, every day',
        hadithBefore: 'The Prophet',
        hadithAfter: 'said that the deeds Allah loves most are the most constant ones, even if they are few.',
        source: 'Sahih al-Bukhari 6464',
        steps: [
          'Hear it',
          'Say it from memory',
          'Keep it',
        ],
      },
      steps: [
        {
          title: 'Meet your first verse today',
          text: 'Hear it, say it aloud three times, and feel it begin to settle in your heart.',
          alt: 'A verse lit up while it is being recited',
        },
        {
          title: 'Say it without looking',
          text: 'Recite it from memory, and enjoy the moment it becomes yours.',
          alt: 'A lesson that hides the next verse and asks you to say it aloud',
        },
        {
          title: 'Keep what you worked for',
          text: 'The verses you find hard come back sooner, so you can stand in prayer with confidence.',
          alt: 'A list of strong, fair and weak verses with buttons to revise them',
        },
      ],
      progress: {
        title: 'Watch your seed become a garden',
        text: 'Even a small day moves you forward, and you can see it.',
        points: {
          title: 'Every verse counts',
          text: 'Each one you learn helps your garden grow.',
          alt: 'A score of 480 points, with the milestones reached and the next one',
        },
        ranking: {
          title: 'You are not alone',
          text: 'See who is just ahead, and come back tomorrow.',
          alt: 'The ranking: your place, with the people just above and below you',
        },
      },
      read: {
        title: 'On busy days, just read or listen',
        text: 'Large letters for tired eyes, and a verse that lights up as you listen, so no day passes without the Quran.',
        alt: 'hifzQalb on a computer, playing Surah Al-Mulk with the verse being recited highlighted',
        phoneAlt: 'Surah Al-Mulk in hifzQalb with an English translation',
      },
      questions: {
        title: 'Before you start',
        items: [
          {
            q: 'I have very little time. Can I do this?',
            a: 'Yes. A lesson takes only a few minutes, and one verse today is one more than yesterday.',
          },
          {
            q: 'I forget quickly. Will it stay with me?',
            a: 'Forgetting is normal. The verses you struggle with return sooner, so you can strengthen them again.',
          },
          {
            q: 'I already know some surahs. Do I start again?',
            a: 'No. Take a short test on a surah you know, and carry on from where you are.',
          },
          {
            q: 'Is it really free?',
            a: 'Yes, for the sake of Allah. There are no ads and nothing to buy.',
          },
          {
            q: 'Can I keep it on my phone?',
            a: 'Yes. Open it in your browser and choose “Add to Home Screen”. You can save the text to read offline. Listening needs a connection.',
          },
          {
            q: 'Do I still need a teacher?',
            a: 'A teacher hears mistakes that you can’t. Let hifzQalb keep you going between lessons.',
          },
        ],
      },
      end: {
        title: 'Your first verse is waiting',
        text: 'One verse today, another tomorrow. Years from now, you will be glad you began.',
      },
      footer: {
        contact: 'Contact',
        privacy: 'Privacy policy',
      },
      privacy: {
        eyebrow: 'Privacy Policy',
        title: 'Your privacy, respected.',
        lastUpdated: 'Last updated: 31 December 2026',
        analyticsNote: 'This website also uses Google Analytics through Google Tag Manager.',
        analyticsLink: 'Read our main privacy policy',
        deleteLink: 'Delete your account or data',
        intro:
          'hifzQalb ("the app") is built and maintained by HidayaSoft. This policy explains what information the app collects on Android and on the web, how it is used, and how you can delete it. You can use the app without signing in. It has no ads.',
        sections: [
          {
            heading: 'Information we collect',
            paragraphs: [
              'Without signing in: your progress and settings are saved on your device. The app also creates a profile with a random ID on our server and saves a copy of your progress there: the verses you have memorized and how well you know them, your streak, your lesson plan and your milestones. This profile does not contain your name or email.',
              'If you sign in with Google: we also receive your name, email address and Google account ID, and connect them to your profile, so that your progress is safe and appears on your other devices. Your app settings and your points are saved with it, and we note the type of browser or app you signed in from. We never receive your Google password.',
              'If you join the ranking: the name you pick there and your points are saved on our server, and other people in the ranking can see them. You can leave the ranking at any time in the app.',
              'Usage and crash reports: the app uses Google\'s Firebase Analytics, and on Android also Firebase Crashlytics. They receive events such as opening the app, memorizing a verse, finishing a quiz or changing a setting, together with technical details about your device. These reports carry the ID of your profile, but not your name or email. We do not use your device\'s advertising ID.',
            ],
          },
          {
            heading: 'How we use your information',
            paragraphs: [
              'We use your progress to plan your lessons and revision and to keep it safe, your name and email to recognise your account, and the reports to fix problems and improve the app.',
              'We do not sell or rent your personal information, or share it for advertising or marketing.',
            ],
          },
          {
            id: 'delete',
            heading: 'Deleting your account or data',
            paragraphs: [
              'By email, without the app: write to hidayasoft@gmail.com from the email address of your account and ask us to delete your hifzQalb account. We delete your account and everything saved with it, including your sign-in record at Firebase, within 30 days.',
              'In the app: open Settings, choose "Erase progress or account", then "Delete my account". This removes your profile from our server at once: your name, email, progress, settings, points and place in the ranking. Your sign-in record at Firebase, with your name and email, is not removed by this button. Email us if you want that deleted too.',
              'To delete your progress but keep your account, choose "Erase my progress" on the same page. This also works if you never signed in. Please do it before you uninstall the app: without a name or email we usually cannot tell afterwards which profile was yours.',
              'Usage and crash reports already sent to Google are not deleted with your account. Google removes them after a limited time.',
            ],
            email: { label: 'Ask us to delete your account', subject: 'Delete my hifzQalb account' },
          },
          {
            heading: 'Where your information is kept',
            paragraphs: [
              'Your profile is kept on our own server, which runs at a hosting provider. Signing in, usage reports and crash reports are handled by Google Firebase. Recitations are downloaded directly from the services that host them, such as Quran.com. Like any website, these services receive your IP address.',
              'The app connects to our server over an encrypted connection. We take reasonable technical and organisational measures to protect your information from unauthorised access, alteration, or disclosure.',
            ],
          },
          {
            heading: 'Children\'s privacy',
            paragraphs: [
              'hifzQalb is suitable for all ages, including children. We collect the same information from children as described in this policy, and nothing more. Signing in with Google is optional and should be done together with a parent or guardian. In the ranking, people who are not signed in can only use one of our made-up names.',
            ],
          },
          {
            heading: 'Changes to this policy',
            paragraphs: [
              'We may update this policy when the app or the law changes. We then change the "Last updated" date at the top.',
            ],
          },
          {
            heading: 'Contact us',
            paragraphs: [
              'If you have any questions about this policy or your information, write to us at hidayasoft@gmail.com.',
            ],
          },
        ],
      },
    },
    hidayaerp: {
      nav: {
        features: 'Features',
        storefront: 'Your website',
        pricing: 'Pricing',
        careers: 'Careers',
        cta: 'Start 1-month trial',
        byHidayaSoft: 'by HidayaSoft',
        backToHidayaSoft: 'HidayaSoft home',
        menuLabel: 'Open menu',
        whatsappPrefill: "Assalamu alaikum, I'd like to start the free one-month trial of HidayaERP.",
      },
      hero: {
        badge: 'For Facebook, Instagram & TikTok sellers in Bangladesh',
        titleStart: 'Run your whole shop from ',
        titleAccent: 'one app.',
        subtitle: 'Stock, orders, payments, delivery and your own website. No more notebooks, no more lost inbox orders.',
        startTrial: 'Start 1-month trial',
        chatWhatsapp: 'Chat on WhatsApp',
        ticks: ['No card needed', 'We set it up for you', 'Then from ৳1,000/month'],
        mockLabel: "HidayaERP on a phone: today's sales, orders, dues and a low-stock alert",
        builtFor: 'Made for sellers of',
        tags: ['Perfume & attar', 'Fashion & clothing', 'Gadgets', 'Cosmetics & beauty', 'Jewellery'],
      },
      familiar: {
        title: 'Sound familiar?',
        subtitle: 'Every growing page hits these. HidayaERP fixes them.',
        beforeLabel: 'Before:',
        afterLabel: 'After:',
        items: [
          { problem: 'Orders lost in Messenger', fix: 'Every order in one list' },
          { problem: 'Notebook says 10, shelf has 4', fix: 'Stock updates after every sale' },
          { problem: '“Who still owes me money?”', fix: 'Dues & profit, auto-calculated' },
        ],
      },
      features: {
        title: 'Everything your shop needs. ',
        titleAccent: "Nothing it doesn't.",
        subtitle: 'Works on your phone and computer. Bangla or English.',
        items: [
          { title: 'Live stock', description: 'Low-stock alerts before you run out' },
          { title: 'Invoices in one tap', description: 'Partial payments, returns, VAT' },
          { title: 'bKash, Nagad, bank', description: 'Every payment tracked' },
          { title: 'Book the courier', description: 'Tracking ID saved on the order' },
          { title: 'Buy by carton, sell by piece', description: 'Or by bottle and ml' },
          { title: 'Staff see only their part', description: 'Owner, manager, staff roles' },
          { title: 'Daily profit report', description: 'Sales, expenses, stock value' },
          { title: 'Many shops, one login', description: 'Each with its own stock & team' },
        ],
      },
      storefront: {
        mockAlt: 'Example online shop made with HidayaERP',
        mockShop: 'Perfume House',
        mockCart: 'Cart · 2',
        mockPay: 'Pay with *bKash*, *Nagad* or bank',
        mockOrder: 'Order now',
        mockProducts: [
          { name: 'Mahd Al Dhahab', unit: '10ml', price: '৳1,250' },
          { name: 'Hawas Ice', unit: '10ml', price: '৳650' },
          { name: 'Elixir Addict', unit: '10ml', price: '৳900' },
          { name: 'Dior Homme Intense', unit: '10ml', price: '৳2,200' },
        ],
        badge: 'ERP + Website plan',
        title: 'Your own website. Customers order by themselves.',
        subtitle: 'Share one link instead of replying to every “price?”. Orders and stock land in your ERP.',
        points: [
          'Pick a template, add your colours',
          'Free web address, or use your own domain',
          'Quick checkout, no sign-up for buyers',
          'Found on Google and AI search',
        ],
      },
      regulars: {
        title: 'Turn one-time buyers into regulars',
        label: 'Included with ERP + Website',
        items: [
          { title: 'Discount coupons', description: 'Create a code in seconds. Set the discount, end date and limit.' },
          { title: 'Reward points', description: 'Customers earn points on delivered website orders and spend them on the next one.' },
          { title: 'Know which ads work', description: 'Connect Meta Pixel and Google Analytics to your website.' },
        ],
        email: { title: 'Email offers', badge: 'Early access', description: 'Bring back customers who haven’t ordered in 90 days.', cta: 'Message us to join.' },
      },
      couriers: {
        title: 'Book delivery straight from the order:',
      },
      howItWorks: {
        title: 'Up and running in minutes',
        steps: [
          { title: 'Message us', description: 'Start your 1-month trial. No card.' },
          { title: 'We set it up with you', description: 'Products, stock, team and website.' },
          { title: 'Start selling', description: 'From your inbox, shop or website.' },
        ],
      },
      pricing: {
        offer: {
          title: 'Free setup for our first 5 sellers',
          description: 'We’ll add your first 100 products with you. You save ৳5,000.',
          cta: 'Claim free setup on WhatsApp',
          whatsappPrefill: 'Assalamu alaikum, I\'d like to claim the free setup offer for HidayaERP.',
        },
        title: 'Try everything with a 1-month trial',
        subtitle: 'Keep going only if it helps. Everything you set up stays.',
        billingLabel: 'Billing period',
        monthlyLabel: 'Monthly',
        yearlyLabel: 'Yearly',
        saveBadge: 'Save ৳4,000',
        footnote: 'One-time ৳5,000 setup fee, only if you continue after the trial. Monthly has no minimum term — cancel any time.',
        startCta: 'Start trial',
        plans: [
          {
            id: 'erp_only',
            name: 'ERP',
            badge: '',
            monthly: { price: '৳1,000', period: '/ month' },
            yearly: { price: '৳8,000', period: '/ year' },
            description: 'Sell from inbox or a physical shop',
            whatsappPrefill: "Assalamu alaikum, I'd like to start the free month of HidayaERP on the ERP plan.",
            features: ['Stock, sales, purchases', 'Invoices, dues, profit', '2 users included'],
          },
          {
            id: 'erp_storefront',
            name: 'ERP + Website',
            badge: 'Best for online sellers',
            monthly: { price: '৳2,000', period: '/ month' },
            yearly: { price: '৳20,000', period: '/ year' },
            description: 'Everything in ERP, plus your online shop',
            whatsappPrefill: "Assalamu alaikum, I'd like to start the free month of HidayaERP on the ERP + Website plan.",
            features: ['Your website, your template', 'Steadfast, Pathao, RedX booking', 'Website orders update stock', '5 users included', 'Coupons and reward points', 'Meta Pixel and Google Analytics'],
          },
        ],
        faq: [
          { question: 'What does the setup fee cover?', answer: ['We set up your first 100 products, stock and staff roles with you, plus your website if your plan includes one. You pay once.'] },
          { question: 'Need more users?', answer: ['ERP includes 2 users and ERP + Website includes 5. Message us if you need more.'] },
          { question: 'Can I switch plans later?', answer: ["Any time. Move from monthly to yearly, or add the website when you're ready."] },
        ],
      },
      contact: {
        title: 'Ready to stop counting by hand?',
        subtitle: 'Message us. We reply in Bangla or English.',
        whatsappCta: 'WhatsApp +60 11-2415 3417',
      },
      hiring: {
        label: 'We are hiring',
        title: 'We’re hiring a Sales Assistant.',
        subtitle: 'Part-time (4 days a week), fully remote, commission on every confirmed sale.',
        cta: 'See the job',
      },
      careers: {
        seo: {
          title: 'Sales Assistant (Remote, Part-Time) | Careers at HidayaSoft',
          description: 'Join HidayaSoft as a part-time Sales Assistant. Work from home 4 days a week with flexible hours: ৳6,000 monthly basic salary, commission on every confirmed sale and an Eid-ul-Fitr bonus.',
        },
        breadcrumbLabel: 'Breadcrumb',
        applyCta: 'Apply by email',
        hero: {
          titleStart: 'Sales ',
          titleAccent: 'Assistant',
          subtitle: 'Talk to online sellers, show them how HidayaERP helps, and earn commission on every confirmed sale. All from your own home.',
          facts: ['Fully remote', 'Flexible hours', 'Freshers welcome', '3-month probation', 'Part-time, 4 days a week'],
        },
        pay: {
          title: 'What you earn',
          salary: '৳6,000',
          salaryNote: 'basic salary a month, for 4 working days a week',
          extras: [
            { title: '+ Commission', note: 'on every confirmed sale' },
            { title: '+ Eid bonus', note: 'at Eid-ul-Fitr' },
          ],
        },
        duties: {
          title: 'What you’ll do',
          items: [
            { title: 'Talk to sellers', description: 'Reach out to potential customers and find out how they run their shop today.' },
            { title: 'Show them HidayaERP', description: 'Explain how it handles stock, orders, payments and delivery, and answer their questions.' },
            { title: 'Confirm the sale', description: 'Follow up until they decide. Every confirmed sale earns you commission.' },
          ],
        },
        product: {
          title: 'You’ll be selling HidayaERP',
          subtitle: 'Our app for people who sell on Facebook, Instagram and TikTok in Bangladesh. These are the conversations you’ll have.',
          cta: 'Explore HidayaERP',
          sellerLabel: 'The seller says',
          youLabel: 'You show them',
        },
        requirements: {
          title: 'You’re a good fit if you have',
          items: ['Excellent communication skills, written and spoken', 'Confidence in talking to potential customers', 'A proactive, responsible, self-motivated way of working'],
          noteTitle: 'Freshers are welcome to apply.',
          note: 'If communication is your strength, we’d love to hear from you.',
        },
        benefits: {
          title: 'What you get besides pay',
          items: ['Work from home, fully remote', 'Flexible working hours', 'Opportunities for professional growth', 'Work alongside experienced professionals with multinational company backgrounds'],
          noteTitle: 'Three-month probation.',
          note: 'The job starts with a three-month probation period. We then confirm the role based on your performance.',
        },
        process: {
          title: 'How it works',
          steps: [
            { title: 'Email us', description: 'Tell us about yourself and why you would be good at this, in your own words.' },
            { title: 'We review applications', description: 'Only shortlisted applicants will receive a reply, by email.' },
            { title: 'Start your probation', description: 'The first three months are a probation period.' },
            { title: 'Get confirmed', description: 'We confirm the role based on your performance in those three months.' },
          ],
        },
        apply: {
          title: 'Send your application to',
          cta: 'Apply by email',
          noteTitle: 'Please write it yourself.',
          note: 'We value genuine communication and original thinking. Don’t send generic, AI-generated or ChatGPT copy-paste applications.',
          copyEmail: 'Copy email address',
          copied: 'Copied',
        },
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
      contact: 'যোগাযোগ',
      getInTouch: 'যোগাযোগ করুন',
      menuLabel: 'মেনু খুলুন',
    },
    hero: {
      eyebrow: 'উম্মাহর জন্য ডিজিটাল সমাধান',
      titleLine1: 'প্রযুক্তি হোক',
      titleLine2: 'বরকতময় ও উদ্দেশ্যপূর্ণ',
      subtitle:
        'উম্মাহর জন্য নির্ভরযোগ্য সফটওয়্যার — সুদমুক্ত অর্থায়ন, ব্যবসা, স্কুল ও কুরআন।',
      cta1: 'আমাদের কাজগুলো দেখুন',
      cta2: 'বিক্রেতাদের জন্য হিদায়াERP',
      features: [
        { title: 'আধুনিক ও সহজ', desc: 'পরিপাটি ও সহজবোধ্য।' },
        { title: 'নির্ভরযোগ্য', desc: 'গোপনীয়তা-প্রথম, নৈতিক।' },
        { title: 'কল্যাণকর', desc: 'আয়ের অংশ আমানা ফান্ডে।' },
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
        'আমরা একটি ঈমান-সচেতন সফটওয়্যার স্টুডিও। আমানাহ ফান্ডের করজে হাসানা ঋণের ওয়েবসাইট ও সফটওয়্যার দিয়ে শুরু — এখন ব্যবসা, স্কুল ও কুরআন শিক্ষার্থীদের জন্য কাজ করছি।',
      verseTrans: '"আর মানুষের জন্য তা-ই থাকে, যার জন্য সে চেষ্টা করে।" — কুরআন ৫৩:৩৯',
      stats: [
        { v: '৪+', l: 'চলমান প্রজেক্ট' },
        { v: '১০০%', l: 'ঈমান-সচেতন' },
        { v: '০%', l: 'রিবা (সুদ)' },
      ],
      values: [
        { title: 'ঈমান সবার আগে', description: 'হালাল, উপকারী, সঠিক নিয়তে।' },
        { title: 'আস্থা ও আমানত', description: 'গোপনীয়তা-প্রথম ডিজাইন, ডিজিটাল আমানত।' },
        { title: 'কাজে শ্রেষ্ঠত্ব (ইহসান)', description: 'আধুনিক, সহজ, নির্ভরযোগ্য সফটওয়্যার।' },
        { title: 'উম্মাহর কল্যাণ', description: 'উম্মাহর বাস্তব প্রয়োজনে তৈরি।' },
      ],
    },
    products: {
      eyebrow: 'আমাদের কাজ',
      title: 'ঈমান ও উম্মাহর সেবায় আধুনিক সফটওয়্যার।',
      learnMore: 'বিস্তারিত দেখুন',
      talkToUs: 'এ বিষয়ে কথা বলুন',
      status: { Live: 'সক্রিয়', Building: 'নির্মাণাধীন', 'In progress': 'চলমান' },
      items: [
        { title: 'HidayaERP', tagline: 'স্টক ও বিক্রির হিসাব সহজ', description: 'স্টক, কেনা-বেচা এক জায়গায়, সাথে ঐচ্ছিক অনলাইন শপ।', screenAlt: 'হিদায়াERP দিয়ে তৈরি অনলাইন পোশাকের দোকান Studio Noor' },
        { title: 'আমানাহ ফান্ড', tagline: 'সুদমুক্ত ঋণ সুবিধা', description: 'পরিবারের জন্য করজে হাসানা ঋণ। ওয়েবসাইট ও সফটওয়্যার আমাদের তৈরি।', screenAlt: 'আমানাহ ফান্ডের ওয়েবসাইট: করজে হাসানা, প্রাতিষ্ঠানিক যাকাত ও হাইব্রিড ফাইন্যান্সিং' },
        { title: 'HifzQalb', tagline: 'কুরআন হিফজের সাথী', description: 'ভুলে যাওয়া আয়াত মনে করিয়ে দেওয়া হিফজের সাথী।', screenAlt: 'hifzQalb অ্যাপে সূরা আল-মুলক, বাংলা অর্থ ও শোনার বোতামসহ' },
        { title: 'স্কুল ম্যানেজমেন্ট', tagline: 'শিক্ষাপ্রতিষ্ঠানের জন্য', description: 'শিক্ষক, শিক্ষার্থী ও বিনিয়োগকারীর তথ্য, উপস্থিতি, বেতন ও টিউশন।' },
      ],
    },
    contact: {
      eyebrow: 'যোগাযোগ করুন',
      title: 'আসুন উম্মাহর জন্য বিশেষ কিছু করি।',
      subtitle: 'প্রতিষ্ঠান, বিনিয়োগকারী বা উদ্যোগ — কথা বলি।',
      cta: 'আলোচনা শুরু করুন',
      whatsappCta: 'হোয়াটসঅ্যাপ করুন',
      whatsappPrefill: 'আসসালামু আলাইকুম, আমি হিদায়াসফটের সাথে কথা বলতে চাই।',
    },
    footer: {
      tagline: 'উম্মাহর জন্য আধুনিক ডিজিটাল সমাধান।',
      note: 'আমরা উদ্দেশ্য নিয়ে ব্যবসা করায় বিশ্বাসী। আমাদের আয়ের একটি অংশ সদকাহ ও উম্মাহর সেবায় দাতব্য কাজে ব্যয় হয়।',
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
        Careers: 'ক্যারিয়ার',
        About: 'পরিচিতি',
        Contact: 'যোগাযোগ',
      },
    },
    privacy: {
      eyebrow: 'গোপনীয়তা নীতি',
      title: 'আমরা আপনার তথ্য কীভাবে সুরক্ষিত রাখি',
      lastUpdated: 'সর্বশেষ হালনাগাদ: ২১ ডিসেম্বর ২০২৬',
      backLink: 'হিদায়াসফট-এ ফিরে যান',
      intro: 'এই নীতিতে বলা হয়েছে, hidayasoft.com ওয়েবসাইট ও হিদায়াERP-তে হিদায়াসফট কী ব্যক্তিগত তথ্য সংগ্রহ করে, কেন করে, কারা আমাদের এই তথ্য প্রক্রিয়ায় সাহায্য করে, এবং আপনি কীভাবে তা দেখতে, সংশোধন করতে বা মুছে ফেলতে পারেন।',
      summaryTitle: 'এক নজরে',
      summary: [
        'ভিজিট ও বাটন ক্লিক গোনার জন্য আমরা গুগল অ্যানালিটিক্স (গুগল ট্যাগ ম্যানেজারের মাধ্যমে) ব্যবহার করি। কোনো বিজ্ঞাপন নেই, আর আমরা কখনো ব্যক্তিগত তথ্য বিক্রি করি না।',
        'অ্যানালিটিক্স কুকি ব্যবহার করে, তবে আপনার নাম, ফোন নম্বর বা ইমেইল পায় না। আমাদের কোনো ফর্ম নেই। থিম ও ভাষার পছন্দ আপনার ব্রাউজারেই থাকে।',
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
          'সাইট উন্নত করতে কোন পাতা দেখা হয় ও কোন বাটনে ক্লিক হয় তা জানতে আমরা গুগল ট্যাগ ম্যানেজারের মাধ্যমে গুগল অ্যানালিটিক্স ব্যবহার করি। এটি কুকি ব্যবহার করে এবং আপনার আইপি ঠিকানা ও ব্রাউজারের তথ্য পায়। আপনার নাম, ফোন নম্বর, ইমেইল বা বার্তা আমরা এতে পাঠাই না। ওয়েবসাইটে কোনো বিজ্ঞাপন বা ফর্ম নেই। ব্রাউজার বা কনটেন্ট ব্লকার দিয়ে এই কুকি বন্ধ করতে পারেন, তাতেও সাইট ঠিকমতো চলবে।',
          'আপনার থিম (লাইট বা ডার্ক) ও ভাষার পছন্দ আপনার নিজের ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত থাকে, যাতে সাইটটি তা মনে রাখতে পারে। এগুলো আমাদের কাছে পাঠানো হয় না।',
          'পেজ দেখানোর জন্য আমাদের হোস্টিং প্রদানকারী Cloudflare, গুগল ফন্টস এবং গুগল (ট্যাগ ম্যানেজারের মাধ্যমে অ্যানালিটিক্স) আপনার আইপি ঠিকানা ও ব্রাউজারের ধরনের মতো কিছু প্রযুক্তিগত তথ্য পায়, যেমনটা যেকোনো ওয়েবসাইটের ক্ষেত্রেই হয়। তারা এই তথ্য নিজেদের গোপনীয়তা নীতি অনুযায়ী পরিচালনা করে।',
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
      seo: {
        title: 'hifzQalb: কুরআন মুখস্থ করুন, একটি একটি আয়াত করে | HidayaSoft',
        ogTitle: 'কুরআন থাকুক আপনার হৃদয়ে, একটি একটি আয়াত করে',
        description: 'প্রতিদিন কয়েক মিনিটে কুরআন মুখস্থ করার ফ্রি হিফজ অ্যাপ hifzQalb। শুনুন, না দেখে বলুন, আর কঠিন আয়াতগুলো ঝালিয়ে নিন। বাংলা ও ইংরেজিতে, বিজ্ঞাপন নেই, অ্যাকাউন্ট লাগে না।',
        imageAlt: 'hifzQalb, কুরআন পড়া, শোনা ও মুখস্থ করার অ্যাপ',
      },
      nav: {
        label: 'মেনু',
        open: 'মেনু খুলুন',
        close: 'মেনু বন্ধ করুন',
        memorize: 'মুখস্থ',
        progress: 'অগ্রগতি',
        read: 'পড়া ও শোনা',
        questions: 'প্রশ্ন',
        by: 'HidayaSoft-এর তৈরি',
        also: 'HidayaSoft-এর আরও কাজ',
        openApp: 'hifzQalb খুলুন',
      },
      hero: {
        title: 'কুরআন থাকুক আপনার হৃদয়ে, একটি একটি আয়াত করে',
        text: 'প্রতিদিন কয়েকটি মিনিট দিন। কুরআন ভরে তুলুক আপনার নামাজ, আপনার নীরব মুহূর্ত, আপনার পুরো জীবন।',
        cta: 'প্রথম আয়াত শুরু করি',
        note: 'কুরআন মুখস্থ করার ফ্রি অ্যাপ, বাংলা ও ইংরেজিতে। বিজ্ঞাপন নেই, অ্যাকাউন্টও লাগে না।',
      },
      daily: {
        title: 'প্রতিদিন ছোট ছোট পা',
        hadithBefore: 'নবীজি',
        hadithAfter: 'বলেছেন, আল্লাহর কাছে সবচেয়ে প্রিয় আমল হলো যা নিয়মিত করা হয়, পরিমাণে অল্প হলেও।',
        source: 'সহিহ বুখারি ৬৪৬৪',
        steps: [
          'শুনুন',
          'না দেখে বলুন',
          'ধরে রাখুন',
        ],
      },
      steps: [
        {
          title: 'আজই হোক প্রথম আয়াত',
          text: 'শুনুন, তিনবার জোরে বলুন, আর অনুভব করুন আয়াতটি হৃদয়ে জায়গা করে নিচ্ছে।',
          alt: 'তিলাওয়াতের সময় আলাদা রঙে দেখানো একটি আয়াত',
        },
        {
          title: 'এবার না দেখে বলুন',
          text: 'স্মৃতি থেকে তিলাওয়াত করুন, আর উপভোগ করুন আয়াতটি নিজের হয়ে যাওয়ার মুহূর্ত।',
          alt: 'একটি পাঠ, যেখানে পরের আয়াতটি লুকিয়ে জোরে বলতে বলা হচ্ছে',
        },
        {
          title: 'যা শিখেছেন, ধরে রাখুন',
          text: 'কঠিন আয়াতগুলো তাড়াতাড়ি ফিরে আসে, যেন নামাজে আত্মবিশ্বাস নিয়ে দাঁড়াতে পারেন।',
          alt: 'মজবুত, মোটামুটি ও দুর্বল আয়াতের তালিকা, ঝালিয়ে নেওয়ার বোতামসহ',
        },
      ],
      progress: {
        title: 'আপনার বীজ হয়ে উঠুক একটি বাগান',
        text: 'অল্প করলেও আপনি এগিয়ে যান, আর তা নিজের চোখেই দেখতে পান।',
        points: {
          title: 'প্রতিটি আয়াত মূল্যবান',
          text: 'একেকটি আয়াত শিখলে আপনার বাগান বড় হয়।',
          alt: '৪৮০ পয়েন্টের স্কোর, যেসব মাইলফলক পার হয়েছে এবং পরেরটি',
        },
        ranking: {
          title: 'আপনি একা নন',
          text: 'দেখুন কে একটু সামনে, আর কাল আবার আসুন।',
          alt: 'র‍্যাংকিং: আপনার স্থান, ঠিক আগে ও পরে যাঁরা আছেন',
        },
      },
      read: {
        title: 'ব্যস্ত দিনে শুধু পড়ুন বা শুনুন',
        text: 'ক্লান্ত চোখের জন্য বড় লেখা, আর শোনার সঙ্গে সঙ্গে আলাদা রঙে দেখা যায় আয়াত, যেন একটি দিনও কুরআন ছাড়া না কাটে।',
        alt: 'কম্পিউটারে hifzQalb, সূরা আল-মুলক বাজছে, যে আয়াত পড়া হচ্ছে সেটি আলাদা রঙে',
        phoneAlt: 'hifzQalb অ্যাপে বাংলা অনুবাদসহ সূরা আল-মুলক',
      },
      questions: {
        title: 'শুরু করার আগে',
        items: [
          {
            q: 'আমার সময় খুব কম। আমি কি পারব?',
            a: 'পারবেন। একটি পাঠে লাগে মাত্র কয়েক মিনিট, আর আজকের একটি আয়াত মানে গতকালের চেয়ে একটি বেশি।',
          },
          {
            q: 'আমি তাড়াতাড়ি ভুলে যাই। মনে থাকবে তো?',
            a: 'ভুলে যাওয়া স্বাভাবিক। যে আয়াতে কষ্ট হয়, সেটি তাড়াতাড়ি ফিরে আসে, যেন আবার পাকা করে নিতে পারেন।',
          },
          {
            q: 'কিছু সূরা আগে থেকেই মুখস্থ। আবার শুরু করতে হবে?',
            a: 'না। জানা সূরাটির ওপর ছোট একটি পরীক্ষা দিন, তারপর যেখানে আছেন সেখান থেকেই এগিয়ে যান।',
          },
          {
            q: 'সত্যিই কি ফ্রি?',
            a: 'হ্যাঁ, আল্লাহর সন্তুষ্টির জন্য। কোনো বিজ্ঞাপন নেই, কিছু কিনতেও হয় না।',
          },
          {
            q: 'ফোনে রাখা যাবে?',
            a: 'যাবে। ব্রাউজারে খুলে “Add to Home Screen” বেছে নিন। লেখা সেভ করে ইন্টারনেট ছাড়াই পড়তে পারবেন। শোনার জন্য ইন্টারনেট লাগবে।',
          },
          {
            q: 'তবুও কি শিক্ষক লাগবে?',
            a: 'শিক্ষক এমন ভুল ধরতে পারেন, যা নিজে ধরা যায় না। দুই ক্লাসের মাঝে আপনাকে চালিয়ে নিতে সঙ্গে থাকুক hifzQalb।',
          },
        ],
      },
      end: {
        title: 'প্রথম আয়াতটি আপনার অপেক্ষায়',
        text: 'আজ একটি আয়াত, কাল আরেকটি। কয়েক বছর পর ভাববেন, ভাগ্যিস শুরু করেছিলাম।',
      },
      footer: {
        contact: 'যোগাযোগ',
        privacy: 'গোপনীয়তা নীতি',
      },
      privacy: {
        eyebrow: 'গোপনীয়তা নীতি',
        title: 'আপনার গোপনীয়তা, সম্মানিত।',
        lastUpdated: 'সর্বশেষ হালনাগাদ: ৩১ ডিসেম্বর ২০২৬',
        analyticsNote: 'এই ওয়েবসাইটও গুগল ট্যাগ ম্যানেজারের মাধ্যমে গুগল অ্যানালিটিক্স ব্যবহার করে।',
        analyticsLink: 'আমাদের মূল গোপনীয়তা নীতি পড়ুন',
        deleteLink: 'আপনার অ্যাকাউন্ট বা তথ্য মুছুন',
        intro:
          'hifzQalb ("অ্যাপ") হিদায়াসফট তৈরি ও পরিচালনা করে। অ্যান্ড্রয়েড ও ওয়েবে অ্যাপটি কী তথ্য সংগ্রহ করে, তা কীভাবে ব্যবহৃত হয় এবং আপনি কীভাবে তা মুছে ফেলতে পারেন, এই নীতিতে তা বলা হয়েছে। সাইন ইন না করেও অ্যাপটি ব্যবহার করা যায়। এতে কোনো বিজ্ঞাপন নেই।',
        sections: [
          {
            heading: 'আমরা যে তথ্য সংগ্রহ করি',
            paragraphs: [
              'সাইন ইন না করলে: আপনার অগ্রগতি ও সেটিংস আপনার ডিভাইসে থাকে। অ্যাপটি আমাদের সার্ভারে একটি এলোমেলো আইডি দিয়ে একটি প্রোফাইলও তৈরি করে এবং সেখানে আপনার অগ্রগতির একটি কপি রাখে: কোন আয়াত মুখস্থ করেছেন ও কতটা ভালো মনে আছে, আপনার ধারাবাহিকতা, পাঠের পরিকল্পনা ও মাইলফলক। এই প্রোফাইলে আপনার নাম বা ইমেইল থাকে না।',
              'গুগল দিয়ে সাইন ইন করলে: আমরা আপনার নাম, ইমেইল ঠিকানা ও গুগল অ্যাকাউন্ট আইডিও পাই এবং আপনার প্রোফাইলের সাথে যুক্ত করি, যাতে আপনার অগ্রগতি নিরাপদ থাকে ও আপনার অন্য ডিভাইসেও পাওয়া যায়। এর সাথে অ্যাপের সেটিংস ও পয়েন্টও থাকে, এবং কোন ধরনের ব্রাউজার বা অ্যাপ থেকে সাইন ইন করেছেন তা আমরা লিখে রাখি। আপনার গুগল পাসওয়ার্ড আমরা কখনো পাই না।',
              'র‍্যাংকিংয়ে যোগ দিলে: সেখানে বেছে নেওয়া নাম ও আপনার পয়েন্ট আমাদের সার্ভারে থাকে, এবং র‍্যাংকিংয়ের অন্যরা তা দেখতে পারে। অ্যাপ থেকে যেকোনো সময় র‍্যাংকিং ছেড়ে যেতে পারেন।',
              'ব্যবহার ও ক্র্যাশ রিপোর্ট: অ্যাপটি গুগলের ফায়ারবেস অ্যানালিটিক্স এবং অ্যান্ড্রয়েডে ফায়ারবেস ক্র্যাশলিটিক্সও ব্যবহার করে। অ্যাপ খোলা, আয়াত মুখস্থ করা, কুইজ শেষ করা বা সেটিংস বদলানোর মতো ঘটনা এবং আপনার ডিভাইসের কিছু কারিগরি তথ্য সেখানে যায়। এসব রিপোর্টে আপনার প্রোফাইলের আইডি থাকে, কিন্তু নাম বা ইমেইল থাকে না। আপনার ডিভাইসের বিজ্ঞাপন আইডি আমরা ব্যবহার করি না।',
            ],
          },
          {
            heading: 'আমরা আপনার তথ্য কীভাবে ব্যবহার করি',
            paragraphs: [
              'আপনার অগ্রগতি আমরা ব্যবহার করি পাঠ ও রিভিশন সাজাতে এবং তা নিরাপদ রাখতে, নাম ও ইমেইল ব্যবহার করি আপনার অ্যাকাউন্ট চিনতে, আর রিপোর্টগুলো ব্যবহার করি সমস্যা ঠিক করতে ও অ্যাপ উন্নত করতে।',
              'আমরা আপনার ব্যক্তিগত তথ্য বিক্রি করি না, ভাড়া দিই না, এবং বিজ্ঞাপন বা মার্কেটিংয়ের জন্য শেয়ার করি না।',
            ],
          },
          {
            id: 'delete',
            heading: 'আপনার অ্যাকাউন্ট বা তথ্য মুছে ফেলা',
            paragraphs: [
              'অ্যাপ ছাড়া, ইমেইলে: আপনার অ্যাকাউন্টের ইমেইল ঠিকানা থেকে hidayasoft@gmail.com-এ লিখে আপনার hifzQalb অ্যাকাউন্ট মুছতে বলুন। ৩০ দিনের মধ্যে আমরা আপনার অ্যাকাউন্ট ও তার সাথে রাখা সবকিছু মুছে ফেলি, ফায়ারবেসে থাকা আপনার সাইন-ইন তথ্যসহ।',
              'অ্যাপ থেকে: সেটিংস খুলে "অগ্রগতি বা অ্যাকাউন্ট মুছুন", তারপর "আমার অ্যাকাউন্ট মুছুন" বেছে নিন। এতে আমাদের সার্ভার থেকে আপনার প্রোফাইল সঙ্গে সঙ্গে মুছে যায়: নাম, ইমেইল, অগ্রগতি, সেটিংস, পয়েন্ট ও র‍্যাংকিংয়ে আপনার স্থান। ফায়ারবেসে থাকা আপনার সাইন-ইন তথ্য (নাম ও ইমেইল) এই বাটনে মোছে না। সেটিও মুছতে চাইলে আমাদের ইমেইল করুন।',
              'অ্যাকাউন্ট রেখে শুধু অগ্রগতি মুছতে একই পাতায় "আমার অগ্রগতি মুছুন" বেছে নিন। কখনো সাইন ইন না করলেও এটি কাজ করে। অ্যাপটি আনইনস্টল করার আগে এটি করুন: নাম বা ইমেইল না থাকায় পরে কোন প্রোফাইলটি আপনার ছিল, তা আমরা সাধারণত বুঝতে পারি না।',
              'গুগলে আগে পাঠানো ব্যবহার ও ক্র্যাশ রিপোর্ট অ্যাকাউন্টের সাথে মোছে না। নির্দিষ্ট সময় পর গুগল সেগুলো মুছে ফেলে।',
            ],
            email: { label: 'অ্যাকাউন্ট মুছতে আমাদের লিখুন', subject: 'Delete my hifzQalb account' },
          },
          {
            heading: 'আপনার তথ্য কোথায় থাকে',
            paragraphs: [
              'আপনার প্রোফাইল থাকে আমাদের নিজস্ব সার্ভারে, যা একটি হোস্টিং প্রতিষ্ঠানে চলে। সাইন ইন, ব্যবহার রিপোর্ট ও ক্র্যাশ রিপোর্ট সামলায় গুগল ফায়ারবেস। তিলাওয়াত সরাসরি নামানো হয় যেসব সেবা সেগুলো রাখে তাদের কাছ থেকে, যেমন Quran.com। যেকোনো ওয়েবসাইটের মতো এসব সেবা আপনার আইপি ঠিকানা পায়।',
              'অ্যাপটি এনক্রিপ্ট করা সংযোগে আমাদের সার্ভারের সাথে যোগাযোগ করে। আপনার তথ্যকে অননুমোদিত প্রবেশাধিকার, পরিবর্তন বা প্রকাশ থেকে রক্ষা করতে আমরা যুক্তিসঙ্গত প্রযুক্তিগত ও সাংগঠনিক ব্যবস্থা নিই।',
            ],
          },
          {
            heading: 'শিশুদের গোপনীয়তা',
            paragraphs: [
              'hifzQalb শিশুসহ সব বয়সের জন্য উপযোগী। শিশুদের কাছ থেকে আমরা এই নীতিতে বলা তথ্যই সংগ্রহ করি, এর বেশি কিছু নয়। গুগল দিয়ে সাইন ইন করা ঐচ্ছিক, এবং তা পিতামাতা বা অভিভাবকের সাথে করা উচিত। সাইন ইন না করলে র‍্যাংকিংয়ে শুধু আমাদের বানানো নামগুলোর একটি ব্যবহার করা যায়।',
            ],
          },
          {
            heading: 'এই নীতিতে পরিবর্তন',
            paragraphs: [
              'অ্যাপ বা আইন বদলালে আমরা এই নীতি হালনাগাদ করতে পারি। তখন উপরের "সর্বশেষ হালনাগাদ" তারিখটি বদলে দিই।',
            ],
          },
          {
            heading: 'যোগাযোগ করুন',
            paragraphs: [
              'এই নীতি বা আপনার তথ্য নিয়ে কোনো প্রশ্ন থাকলে hidayasoft@gmail.com-এ আমাদের লিখুন।',
            ],
          },
        ],
      },
    },
    hidayaerp: {
      nav: {
        features: 'ফিচার',
        storefront: 'আপনার ওয়েবসাইট',
        pricing: 'মূল্য',
        careers: 'ক্যারিয়ার',
        cta: 'এক মাসের ট্রায়াল শুরু করুন',
        byHidayaSoft: 'হিদায়াসফট-এর পণ্য',
        backToHidayaSoft: 'হিদায়াসফট হোম',
        menuLabel: 'মেনু খুলুন',
        whatsappPrefill: 'আসসালামু আলাইকুম, আমি হিদায়াERP-এর এক মাসের ফ্রি ট্রায়াল শুরু করতে চাই।',
      },
      hero: {
        badge: 'বাংলাদেশের ফেসবুক, ইনস্টাগ্রাম ও টিকটক বিক্রেতাদের জন্য',
        titleStart: 'আপনার পুরো দোকান চালান ',
        titleAccent: 'এক অ্যাপে।',
        subtitle: 'স্টক, অর্ডার, পেমেন্ট, ডেলিভারি আর নিজের ওয়েবসাইট। আর খাতা নয়, ইনবক্সে হারানো অর্ডারও নয়।',
        startTrial: 'এক মাসের ট্রায়াল শুরু করুন',
        chatWhatsapp: 'হোয়াটসঅ্যাপে কথা বলুন',
        ticks: ['কার্ড লাগবে না', 'সেটআপ আমরাই করে দিই', 'এরপর মাসে ৳১,০০০ থেকে'],
        mockLabel: 'ফোনে হিদায়াERP: আজকের বিক্রি, অর্ডার, বকেয়া ও লো-স্টক সতর্কতা',
        builtFor: 'যেসব বিক্রেতার জন্য তৈরি',
        tags: ['পারফিউম ও আতর', 'পোশাক ও ফ্যাশন', 'গ্যাজেট', 'কসমেটিকস ও বিউটি', 'জুয়েলারি'],
      },
      familiar: {
        title: 'চেনা চেনা লাগছে?',
        subtitle: 'বাড়তে থাকা প্রতিটি পেজেই এমন হয়। হিদায়াERP এগুলোর সমাধান করে।',
        beforeLabel: 'আগে:',
        afterLabel: 'পরে:',
        items: [
          { problem: 'মেসেঞ্জারে হারিয়ে যাওয়া অর্ডার', fix: 'সব অর্ডার এক তালিকায়' },
          { problem: 'খাতায় ১০টা, তাকে আছে ৪টা', fix: 'প্রতি বিক্রির পর স্টক আপডেট' },
          { problem: '“কে কত টাকা বাকি রেখেছে?”', fix: 'বকেয়া ও মুনাফা, নিজে থেকেই হিসাব' },
        ],
      },
      features: {
        title: 'আপনার দোকানের যা যা দরকার। ',
        titleAccent: 'বাড়তি কিছু নয়।',
        subtitle: 'ফোন ও কম্পিউটার, দুটোতেই চলে। বাংলা বা ইংরেজি।',
        items: [
          { title: 'লাইভ স্টক', description: 'স্টক শেষ হওয়ার আগেই লো-স্টক অ্যালার্ট' },
          { title: 'এক ট্যাপে ইনভয়েস', description: 'আংশিক পেমেন্ট, রিটার্ন, ভ্যাট' },
          { title: 'বিকাশ, নগদ, ব্যাংক', description: 'প্রতিটি পেমেন্টের হিসাব থাকে' },
          { title: 'কুরিয়ার বুকিং', description: 'ট্র্যাকিং আইডি অর্ডারেই থাকে' },
          { title: 'কার্টনে কিনুন, পিসে বেচুন', description: 'অথবা বোতল ও মিলিলিটারে' },
          { title: 'স্টাফ শুধু নিজের অংশ দেখে', description: 'মালিক, ম্যানেজার, স্টাফ রোল' },
          { title: 'দৈনিক মুনাফার রিপোর্ট', description: 'বিক্রি, খরচ, স্টকের মূল্য' },
          { title: 'একাধিক দোকান, এক লগইন', description: 'প্রতিটির নিজস্ব স্টক ও টিম' },
        ],
      },
      storefront: {
        mockAlt: 'হিদায়াERP দিয়ে বানানো একটি অনলাইন শপের উদাহরণ',
        mockShop: 'Perfume House',
        mockCart: 'কার্ট · ২',
        mockPay: '*বিকাশ*, *নগদ* বা ব্যাংকে পেমেন্ট',
        mockOrder: 'অর্ডার করুন',
        mockProducts: [
          { name: 'Mahd Al Dhahab', unit: '১০ মি.লি.', price: '৳১,২৫০' },
          { name: 'Hawas Ice', unit: '১০ মি.লি.', price: '৳৬৫০' },
          { name: 'Elixir Addict', unit: '১০ মি.লি.', price: '৳৯০০' },
          { name: 'Dior Homme Intense', unit: '১০ মি.লি.', price: '৳২,২০০' },
        ],
        badge: 'ERP + ওয়েবসাইট প্ল্যান',
        title: 'নিজের ওয়েবসাইট। কাস্টমার নিজেই অর্ডার করেন।',
        subtitle: 'প্রতিটি “দাম কত?” মেসেজের উত্তর না দিয়ে একটি লিংক শেয়ার করুন। অর্ডার ও স্টক সরাসরি ERP-তে।',
        points: [
          'টেমপ্লেট বেছে নিন, নিজের রং দিন',
          'ফ্রি ওয়েব ঠিকানা, অথবা নিজের ডোমেইন',
          'সহজ চেকআউট, কাস্টমারের অ্যাকাউন্ট লাগে না',
          'Google ও এআই সার্চে খুঁজে পাওয়া যায়',
        ],
      },
      regulars: {
        title: 'একবারের ক্রেতাকে নিয়মিত ক্রেতা বানান',
        label: 'ERP + ওয়েবসাইট প্ল্যানে অন্তর্ভুক্ত',
        items: [
          { title: 'ডিসকাউন্ট কুপন', description: 'কয়েক সেকেন্ডেই কোড তৈরি করুন। ছাড়, মেয়াদ ও সীমা নিজেই ঠিক করুন।' },
          { title: 'রিওয়ার্ড পয়েন্ট', description: 'ওয়েবসাইটের অর্ডার ডেলিভারি হলে ক্রেতা পয়েন্ট পাবেন, পরের অর্ডারে তা খরচ করতে পারবেন।' },
          { title: 'কোন বিজ্ঞাপনে কাজ হচ্ছে জানুন', description: 'আপনার ওয়েবসাইটে Meta Pixel ও Google Analytics যুক্ত করুন।' },
        ],
        email: { title: 'ইমেইলে অফার', badge: 'আর্লি অ্যাক্সেস', description: '৯০ দিন ধরে অর্ডার করেননি, এমন ক্রেতাদের ফিরিয়ে আনুন।', cta: 'যোগ দিতে মেসেজ করুন।' },
      },
      couriers: {
        title: 'অর্ডার থেকেই ডেলিভারি বুক করুন:',
      },
      howItWorks: {
        title: 'কয়েক মিনিটেই চালু',
        steps: [
          { title: 'আমাদের মেসেজ করুন', description: '১ মাসের ট্রায়াল শুরু করুন। কার্ড লাগবে না।' },
          { title: 'আমরা সাথে থেকে সেটআপ করি', description: 'পণ্য, স্টক, টিম ও ওয়েবসাইট।' },
          { title: 'বিক্রি শুরু করুন', description: 'ইনবক্স, দোকান বা ওয়েবসাইট থেকে।' },
        ],
      },
      pricing: {
        offer: {
          title: 'প্রথম ৫ জন সেলারের জন্য সেটআপ ফ্রি',
          description: 'আপনার প্রথম ১০০টি প্রোডাক্ট আমরা আপনার সাথে মিলে যোগ করে দেব। আপনার বাঁচবে ৳৫,০০০।',
          cta: 'WhatsApp-এ ফ্রি সেটআপ নিন',
          whatsappPrefill: 'Assalamu alaikum, I\'d like to claim the free setup offer for HidayaERP.',
        },
        title: '১ মাসের ট্রায়ালে সবকিছু ব্যবহার করে দেখুন',
        subtitle: 'কাজে লাগলে তবেই চালিয়ে যান। আপনার সব সেটআপ থেকে যাবে।',
        billingLabel: 'বিলিংয়ের মেয়াদ',
        monthlyLabel: 'মাসিক',
        yearlyLabel: 'বার্ষিক',
        saveBadge: '৳৪,০০০ সাশ্রয়',
        footnote: 'এককালীন ৳৫,০০০ সেটআপ ফি শুধু ট্রায়ালের পর চালিয়ে গেলে নেওয়া হয়। মাসিক প্ল্যানে ন্যূনতম মেয়াদ নেই — যেকোনো সময় বাতিল করুন।',
        startCta: 'ট্রায়াল শুরু করুন',
        plans: [
          {
            id: 'erp_only',
            name: 'ERP',
            badge: '',
            monthly: { price: '৳১,০০০', period: '/ মাস' },
            yearly: { price: '৳৮,০০০', period: '/ বছর' },
            description: 'ইনবক্স বা দোকান থেকে বিক্রির জন্য',
            whatsappPrefill: 'আসসালামু আলাইকুম, আমি হিদায়াERP-এর "ERP" প্ল্যানে এক মাসের ফ্রি ট্রায়াল শুরু করতে চাই।',
            features: ['স্টক, বিক্রয়, ক্রয়', 'ইনভয়েস, বকেয়া, মুনাফা', '২ জন ইউজার অন্তর্ভুক্ত'],
          },
          {
            id: 'erp_storefront',
            name: 'ERP + ওয়েবসাইট',
            badge: 'অনলাইন সেলারদের জন্য সেরা',
            monthly: { price: '৳২,০০০', period: '/ মাস' },
            yearly: { price: '৳২০,০০০', period: '/ বছর' },
            description: 'ERP-র সবকিছু, সাথে আপনার অনলাইন শপ',
            whatsappPrefill: 'আসসালামু আলাইকুম, আমি হিদায়াERP-এর "ERP + ওয়েবসাইট" প্ল্যানে এক মাসের ফ্রি ট্রায়াল শুরু করতে চাই।',
            features: ['আপনার ওয়েবসাইট, আপনার টেমপ্লেট', 'Steadfast, Pathao, RedX-এ বুকিং', 'ওয়েবসাইটের অর্ডারে স্টক আপডেট হয়', '৫ জন ইউজার অন্তর্ভুক্ত', 'কুপন ও রিওয়ার্ড পয়েন্ট', 'Meta Pixel ও Google Analytics'],
          },
        ],
        faq: [
          { question: 'সেটআপ ফি কিসের জন্য?', answer: ['আপনার প্রথম ১০০টি প্রোডাক্ট, স্টক ও স্টাফ রোল আমরা আপনার সাথে মিলে সেট করে দেব। প্ল্যানে ওয়েবসাইট থাকলে সেটিও। ফি একবারই দিতে হবে।'] },
          { question: 'আরও ইউজার লাগলে?', answer: ['ERP প্ল্যানে ২ জন এবং ERP + ওয়েবসাইট প্ল্যানে ৫ জন ইউজার থাকে। আরও লাগলে আমাদের মেসেজ করুন।'] },
          { question: 'পরে প্ল্যান বদলানো যাবে?', answer: ['যেকোনো সময়। মাসিক থেকে বার্ষিকে যান, অথবা প্রস্তুত হলে ওয়েবসাইট যোগ করুন।'] },
        ],
      },
      contact: {
        title: 'হাতে গুনে হিসাব রাখা বন্ধ করতে প্রস্তুত?',
        subtitle: 'আমাদের মেসেজ করুন। আমরা বাংলা বা ইংরেজিতে উত্তর দিই।',
        whatsappCta: 'হোয়াটসঅ্যাপ +৬০ ১১-২৪১৫ ৩৪১৭',
      },
      hiring: {
        label: 'আমরা লোক নিচ্ছি',
        title: 'আমরা একজন সেলস অ্যাসিস্ট্যান্ট নিচ্ছি।',
        subtitle: 'খণ্ডকালীন (সপ্তাহে ৪ দিন), পুরোপুরি রিমোট, প্রতিটি নিশ্চিত বিক্রিতে কমিশন।',
        cta: 'চাকরির বিস্তারিত দেখুন',
      },
      careers: {
        seo: {
          title: 'সেলস অ্যাসিস্ট্যান্ট (রিমোট, খণ্ডকালীন) | হিদায়াসফট ক্যারিয়ার',
          description: 'হিদায়াসফটে খণ্ডকালীন সেলস অ্যাসিস্ট্যান্ট হিসেবে যোগ দিন। ঘরে বসে সপ্তাহে ৪ দিন কাজ, ফ্লেক্সিবল সময়: মাসিক মূল বেতন ৳৬,০০০, প্রতিটি নিশ্চিত বিক্রিতে কমিশন ও ঈদুল ফিতরের বোনাস।',
        },
        breadcrumbLabel: 'ব্রেডক্রাম্ব',
        applyCta: 'ইমেইলে আবেদন করুন',
        hero: {
          titleStart: 'সেলস ',
          titleAccent: 'অ্যাসিস্ট্যান্ট',
          subtitle: 'অনলাইন বিক্রেতাদের সাথে কথা বলুন, হিদায়াERP কীভাবে কাজে লাগে তা দেখান, আর প্রতিটি নিশ্চিত বিক্রিতে কমিশন পান। সবই নিজের ঘরে বসে।',
          facts: ['পুরোপুরি রিমোট', 'ফ্লেক্সিবল সময়', 'ফ্রেশাররাও আবেদন করতে পারেন', '৩ মাস প্রবেশন', 'সপ্তাহে ৪ দিন'],
        },
        pay: {
          title: 'আপনার আয়',
          salary: '৳৬,০০০',
          salaryNote: 'মাসিক মূল বেতন, সপ্তাহে ৪ কর্মদিবস',
          extras: [
            { title: '+ কমিশন', note: 'প্রতিটি নিশ্চিত বিক্রিতে' },
            { title: '+ ঈদ বোনাস', note: 'ঈদুল ফিতরে' },
          ],
        },
        duties: {
          title: 'আপনার কাজ',
          items: [
            { title: 'বিক্রেতাদের সাথে কথা বলা', description: 'সম্ভাব্য গ্রাহকদের সাথে যোগাযোগ করুন এবং জেনে নিন তাঁরা এখন কীভাবে দোকান চালান।' },
            { title: 'হিদায়াERP দেখানো', description: 'স্টক, অর্ডার, পেমেন্ট ও ডেলিভারি এতে কীভাবে সামলানো যায় তা বুঝিয়ে বলুন এবং প্রশ্নের উত্তর দিন।' },
            { title: 'বিক্রি নিশ্চিত করা', description: 'তাঁরা সিদ্ধান্ত নেওয়া পর্যন্ত খোঁজ রাখুন। প্রতিটি নিশ্চিত বিক্রিতে আপনি কমিশন পাবেন।' },
          ],
        },
        product: {
          title: 'আপনি হিদায়াERP বিক্রি করবেন',
          subtitle: 'বাংলাদেশে যাঁরা ফেসবুক, ইনস্টাগ্রাম ও টিকটকে বিক্রি করেন, তাঁদের জন্য আমাদের অ্যাপ। গ্রাহকদের সাথে আপনার কথা হবে এমন।',
          cta: 'হিদায়াERP দেখুন',
          sellerLabel: 'বিক্রেতা বলেন',
          youLabel: 'আপনি দেখান',
        },
        requirements: {
          title: 'আমরা যেমন মানুষ খুঁজছি',
          items: ['লেখা ও কথা বলা, দুটোতেই চমৎকার যোগাযোগ দক্ষতা', 'সম্ভাব্য গ্রাহকদের সাথে আত্মবিশ্বাস নিয়ে কথা বলতে পারেন', 'উদ্যোগী, দায়িত্বশীল ও নিজে থেকেই কাজ এগিয়ে নেন'],
          noteTitle: 'ফ্রেশাররাও আবেদন করতে পারেন।',
          note: 'যোগাযোগে আপনি ভালো হলে আমরা আপনার কথা শুনতে চাই।',
        },
        benefits: {
          title: 'আয়ের বাইরে যা পাবেন',
          items: ['ঘরে বসে কাজ, পুরোপুরি রিমোট', 'ফ্লেক্সিবল কাজের সময়', 'পেশাগত উন্নতির সুযোগ', 'বহুজাতিক কোম্পানিতে কাজ করা অভিজ্ঞ পেশাজীবীদের সাথে কাজের সুযোগ'],
          noteTitle: 'তিন মাসের প্রবেশন।',
          note: 'চাকরির শুরুতে তিন মাস শিক্ষানবিশকাল (প্রবেশন) থাকবে। এরপর কাজের ভিত্তিতে আমরা পদটি নিশ্চিত করি।',
        },
        process: {
          title: 'যেভাবে এগোবে',
          steps: [
            { title: 'আমাদের ইমেইল করুন', description: 'নিজের সম্পর্কে এবং কেন আপনি এই কাজে ভালো করবেন, তা নিজের ভাষায় লিখুন।' },
            { title: 'আমরা আবেদন দেখি', description: 'শুধু বাছাই করা আবেদনকারীরাই ইমেইলে উত্তর পাবেন।' },
            { title: 'শিক্ষানবিশকাল শুরু', description: 'প্রথম তিন মাস শিক্ষানবিশকাল (প্রবেশন)।' },
            { title: 'চাকরি নিশ্চিত', description: 'ওই তিন মাসের কাজের ভিত্তিতে আমরা পদটি নিশ্চিত করি।' },
          ],
        },
        apply: {
          title: 'আবেদন পাঠান এই ঠিকানায়',
          cta: 'আবেদন করুন',
          noteTitle: 'নিজে লিখুন।',
          note: 'আমরা আন্তরিক যোগাযোগ ও নিজস্ব চিন্তাকে মূল্য দিই। গতানুগতিক, এআই দিয়ে লেখা বা ChatGPT থেকে কপি-পেস্ট করা আবেদন পাঠাবেন না।',
          copyEmail: 'ইমেইল কপি করুন',
          copied: 'কপি হয়েছে',
        },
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
