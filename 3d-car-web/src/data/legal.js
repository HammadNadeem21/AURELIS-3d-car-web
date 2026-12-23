/**
 * Legal page content. Everything here is fictional demo copy for the AURELIS GT
 * concept brand and is intentionally short, readable and jargon-light.
 */

export const LEGAL_PAGES = {
  privacy: {
    kicker: 'Legal · Privacy',
    title: ['Privacy,', 'plainly'],
    lede:
      'What we collect when you use this site, why we collect it and the choices you have. No dark patterns, no data brokers.',
    updated: '1 December 2026',
    readingTime: '4 min read',
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        body: [
          'This policy explains how Aurelis Automobil GmbH (“AURELIS”, “we”) handles personal data collected through aurelis.gt and in the course of a reservation or private viewing.',
          'We collect as little as we can. We do not sell personal data, and we do not share it with advertising networks.',
        ],
      },
      {
        id: 'data-we-collect',
        title: 'What we collect',
        body: [
          'When you submit a form on this site, we receive only the fields you choose to fill in:',
          {
            list: [
              'Reservation requests — your name, email address and preferred exterior finish.',
              'Contact messages — your name, email address, chosen topic and message.',
              'Journal subscriptions — your email address.',
            ],
          },
          'We also receive basic technical information that every web server needs to operate, such as your IP address, browser type and the pages you request. It is used only to deliver the site and keep it secure.',
        ],
      },
      {
        id: 'how-we-use',
        title: 'How we use it',
        body: [
          'Your details are used to answer your enquiry, prepare your reservation, arrange a private viewing or send the AURELIS journal if you asked for it.',
          'We rely on your consent for marketing emails, and on our legitimate interest in responding to enquiries and fulfilling reservations for everything else. You can withdraw consent at any time.',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies & local storage',
        body: [
          'This site sets no advertising or tracking cookies. It uses your browser’s local storage, which never leaves your device, for two things only:',
          {
            list: [
              'Keeping a copy of the reservation requests you submit from this browser so the confirmation screen can be restored.',
              'Keeping a copy of contact messages you send so your reference code can be looked up later.',
            ],
          },
          'You can clear this data at any time through your browser settings. Doing so does not affect an existing reservation held by our concierge.',
        ],
      },
      {
        id: 'sharing',
        title: 'Sharing & processors',
        body: [
          'We share personal data only with service providers who help us run the site, handle email or deliver vehicles, and only to the extent they need it to perform those tasks. They act on our instructions and must protect your data.',
          'We may disclose information where the law requires it, or to establish or defend legal claims.',
        ],
      },
      {
        id: 'retention',
        title: 'How long we keep it',
        body: [
          'Enquiries are kept for up to 24 months after our last exchange. Reservation records are kept for as long as needed to fulfil the order and to meet statutory retention duties. Journal subscriptions are kept until you unsubscribe.',
        ],
      },
      {
        id: 'your-rights',
        title: 'Your rights',
        body: [
          'Depending on where you live, you may have the right to access, correct, delete or export your personal data, to object to or restrict certain processing, and to withdraw consent at any time.',
          'To exercise any of these rights, email concierge@aurelis.gt. You also have the right to complain to your local data protection authority.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        body: [
          'Aurelis Automobil GmbH, Königstraße 42, 70173 Stuttgart, Germany — privacy@aurelis.gt.',
          'If we make material changes to this policy we will update the date at the top of this page and, where appropriate, tell you directly.',
        ],
      },
    ],
  },

  terms: {
    kicker: 'Legal · Terms of use',
    title: ['Terms of', 'use'],
    lede:
      'The ground rules for using this website and for reserving an AURELIS GT. Written to be understood on first reading.',
    updated: '1 December 2026',
    readingTime: '5 min read',
    sections: [
      {
        id: 'acceptance',
        title: 'Using this site',
        body: [
          'By browsing aurelis.gt you agree to these terms. If you do not agree with them, please do not use the site.',
          'This site is a demonstration experience for the fictional AURELIS GT. Vehicle imagery, specifications, prices and availability are illustrative and may change without notice.',
        ],
      },
      {
        id: 'reservations',
        title: 'Reservations',
        body: [
          'Submitting the reservation form is a request, not a binding order. A reservation becomes valid only when our concierge confirms it in writing and the deposit has been received.',
          'The standard reservation deposit is €2,500 and is fully refundable up to the point your specification is signed off and your build slot is locked.',
        ],
      },
      {
        id: 'pricing',
        title: 'Prices & specifications',
        body: [
          'All figures shown on this site are manufacturer estimates for the 2026 model year. Final prices depend on specification, taxes and destination, and are confirmed in your individual order documents.',
          'WLTP range and charging times are pending final homologation. Real-world figures vary with driving style, temperature, load and wheel choice.',
        ],
      },
      {
        id: 'delivery',
        title: 'Build slots & delivery',
        body: [
          'Build slots are allocated in order of confirmed reservations. Quoted delivery windows are estimates made in good faith and are not guaranteed dates.',
          'You may collect your car at the Stuttgart atelier or arrange white-glove delivery to an address we confirm as eligible.',
        ],
      },
      {
        id: 'cancellation',
        title: 'Cancellation',
        body: [
          'Before your specification is signed off, you may cancel at any time and receive a full refund of your deposit.',
          'After sign-off, statutory cancellation rights and the terms of your order agreement apply.',
        ],
      },
      {
        id: 'website-content',
        title: 'Content & intellectual property',
        body: [
          'The AURELIS name, wordmark, page layouts, illustrations and written content on this site are provided for demonstration and may not be reproduced commercially without permission.',
          'You agree not to misuse the site — including attempting to interfere with its security, scraping it at scale, or using it in breach of applicable law.',
        ],
      },
      {
        id: 'liability',
        title: 'Liability',
        body: [
          'We work to keep this site accurate and available, but it is provided “as is”. To the extent permitted by law, we are not liable for indirect or consequential loss arising from reliance on its content.',
          'Nothing in these terms limits liability that cannot lawfully be limited, including for death or personal injury caused by negligence.',
        ],
      },
      {
        id: 'imprint',
        title: 'Governing law & imprint',
        body: [
          'These terms are governed by the laws of the Federal Republic of Germany. The courts of Stuttgart have exclusive jurisdiction where the law allows.',
          'Company information required by German law is set out on our Imprint page.',
        ],
      },
    ],
  },

  imprint: {
    kicker: 'Legal · Imprint',
    title: ['Who we', 'are'],
    lede:
      'Company information for Aurelis Automobil GmbH, provided in line with German disclosure requirements.',
    updated: '1 December 2026',
    readingTime: '2 min read',
    sections: [
      {
        id: 'company',
        title: 'Company',
        body: [
          'Aurelis Automobil GmbH',
          'Königstraße 42, 70173 Stuttgart, Germany',
          'AURELIS GT is a fictional marque created for this demonstration website.',
        ],
      },
      {
        id: 'representation',
        title: 'Represented by',
        body: ['Jonas Aurel, Chief Executive Officer · Elena Voss, Chief Design Officer'],
      },
      {
        id: 'register',
        title: 'Register & VAT',
        body: [
          'Commercial register: Amtsgericht Stuttgart, HRB 000000 (demo entry).',
          'VAT identification number: DE 000 000 000 (demo entry).',
        ],
      },
      {
        id: 'contact-details',
        title: 'Contact',
        body: [
          'Phone: +49 711 1234 5670',
          'Email: concierge@aurelis.gt',
          'Press: press@aurelis.gt',
        ],
      },
      {
        id: 'responsibility',
        title: 'Responsible for content',
        body: ['Jonas Aurel, Königstraße 42, 70173 Stuttgart, Germany'],
      },
      {
        id: 'dispute',
        title: 'Dispute resolution',
        body: [
          'We are not obliged and not willing to participate in dispute resolution proceedings before a consumer arbitration board.',
          'The European Commission provides a platform for online dispute resolution, which you can find at ec.europa.eu/consumers/odr.',
        ],
      },
      {
        id: 'notice',
        title: 'Notice',
        body: [
          'The 3D vehicle model used on this site is the open-source sample from the three.js examples, re-branded here for demonstration purposes. All brand names, statistics, addresses and contact details on this site are fictional.',
        ],
      },
    ],
  },
}
