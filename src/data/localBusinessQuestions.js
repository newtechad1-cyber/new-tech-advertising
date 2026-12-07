// Local small-business questions with real search demand (Dec 2026).
//
// Every example here is either NTA's own documented experience or a published
// client case study. Prices are NTA's published ranges from /pricing, never a
// market average. Keep it that way when editing: no invented results.

export const LOCAL_QUESTIONS_DATE = '2026-12-07';

export const localBusinessQuestions = [
  {
    group: 'trust-and-visibility',
    slug: 'why-isnt-my-business-showing-up-on-google-maps',
    question: 'Why isn’t my business showing up on Google Maps?',
    seoTitle: 'Why Isn’t My Business Showing Up on Google Maps? | NTA',
    description: 'The usual causes: an unverified profile, a pin or service area in the wrong place, a mismatched name or category, or too little local evidence.',
    answer: 'Usually one of four things: the Google Business Profile is not verified, Google places your business somewhere other than where your customers are, your name and category do not match what people search for, or Google has too little local evidence to trust. Check them in that order.',
    context: 'Google Maps results are a separate system from regular search results. A business can have a good website and still be missing from the map if the profile is incomplete or points Google to the wrong place.',
    nextStep: 'Search for your exact business name on Google Maps from a phone, then open your Business Profile and confirm it is verified, the primary category is right, and the address or service area matches where you actually work.',
    publishedDate: LOCAL_QUESTIONS_DATE,
    updatedDate: LOCAL_QUESTIONS_DATE,
    resources: [
      { title: 'NTA in Mason City', path: '/mason-city-iowa' },
      { title: 'How Can Customers Find My Business Online?', path: '/ai-seo' },
    ],
    relatedQuestionSlugs: ['how-do-i-get-more-google-reviews', 'how-do-i-market-a-local-service-business', 'do-i-need-a-website-if-i-have-a-facebook-page'],
  },
  {
    group: 'trust-and-visibility',
    slug: 'how-do-i-get-more-google-reviews',
    question: 'How do I get more Google reviews?',
    seoTitle: 'How Do I Get More Google Reviews for My Business? | NTA',
    description: 'Ask every satisfied customer at the right moment with a direct link, reply to every review, and never pay for or filter reviews.',
    answer: 'Ask every satisfied customer, right after the work is done, with a direct link that takes them straight to the review form. Reply to every review you receive. Do not offer rewards for reviews or ask only the customers you expect to be happy: Google’s rules prohibit both.',
    context: 'Most happy customers never think to leave a review on their own. A steady habit of asking, built into the end of every job, matters more than a one-time push.',
    nextStep: 'Copy the review link from your Google Business Profile, save it as a text-message shortcut on your phone, and send it to your next three customers the same day you finish their work.',
    publishedDate: LOCAL_QUESTIONS_DATE,
    updatedDate: LOCAL_QUESTIONS_DATE,
    resources: [
      { title: 'Why Online Reputation Drives Small Business Growth', path: '/reputation-is-now-a-growth-engine' },
      { title: 'How Do I Build Customer Trust?', path: '/knowledge/questions/how-do-i-build-customer-trust' },
    ],
    relatedQuestionSlugs: ['why-isnt-my-business-showing-up-on-google-maps', 'how-do-i-build-customer-trust', 'how-do-i-market-a-local-service-business'],
  },
  {
    group: 'marketing-decisions',
    slug: 'how-much-does-a-small-business-website-cost',
    question: 'How much does a small-business website cost?',
    seoTitle: 'How Much Does a Small-Business Website Cost? | NTA',
    description: 'A website is a one-time build plus ongoing care. What drives the price, the costs owners forget, and NTA’s published ranges.',
    answer: 'It depends on what the site has to do, but plan for two costs: a one-time build and ongoing care. At NTA, one-time setup and onboarding, which can include a new website or a focused rebuild, is $750–$1,500 or more, and ongoing monthly support starts around $300–$700. Always ask what is included and who owns the site.',
    context: 'Owners often compare a do-it-yourself builder’s monthly fee with an agency’s project price. They are different things. The real question is how much of the writing, photos, setup, and upkeep you will do yourself, and what that time is worth.',
    nextStep: 'Write down the three things a customer should be able to do on your website (for example: see your services, see where you work, and call or text you). Use that list to compare quotes on what each one actually includes.',
    publishedDate: LOCAL_QUESTIONS_DATE,
    updatedDate: LOCAL_QUESTIONS_DATE,
    resources: [
      { title: 'NTA price ranges', path: '/pricing' },
      { title: 'Do I Need a Better Business Website?', path: '/ai-websites' },
    ],
    relatedQuestionSlugs: ['do-i-need-a-website-if-i-have-a-facebook-page', 'why-isnt-my-website-generating-leads', 'how-much-should-a-small-business-spend-on-marketing'],
  },
  {
    group: 'marketing-decisions',
    slug: 'do-i-need-a-website-if-i-have-a-facebook-page',
    question: 'Do I need a website if I have a Facebook page?',
    seoTitle: 'Do I Need a Website If I Have a Facebook Page? | NTA',
    description: 'For most local businesses, yes. Facebook is useful but rented, and Google and AI search rely on websites to understand what you do and where.',
    answer: 'For most local businesses, yes. Facebook is a good place to stay in touch with people who already know you, but you do not control it, many customers never check it, and Google and AI search tools rely on websites to understand what you do and where. Keep the Facebook page and make the website your home base.',
    context: 'A Facebook page and a website do different jobs. Facebook keeps you in front of followers. A website is what someone finds when they search for the service you offer, and it is the one place where you decide what is said and how it is organized.',
    nextStep: 'Search Google for your main service and your town, the way a new customer would. If your Facebook page does not appear on the first page and no website of yours does either, that is the gap a website fills.',
    publishedDate: LOCAL_QUESTIONS_DATE,
    updatedDate: LOCAL_QUESTIONS_DATE,
    resources: [
      { title: 'Do I Need a Better Business Website?', path: '/ai-websites' },
      { title: 'Is Social Media Enough for a Small Business?', path: '/knowledge/questions/is-social-media-enough-for-a-small-business' },
    ],
    relatedQuestionSlugs: ['is-social-media-enough-for-a-small-business', 'how-much-does-a-small-business-website-cost', 'why-isnt-my-business-showing-up-on-google-maps'],
  },
  {
    group: 'marketing-decisions',
    slug: 'how-much-does-social-media-management-cost',
    question: 'How much does social media management cost?',
    seoTitle: 'How Much Does Social Media Management Cost? | NTA',
    description: 'What social media management includes, what changes the price, the questions to ask, and NTA’s published monthly ranges.',
    answer: 'It depends on how many platforms, how many posts, who creates the photos and video, and whether replying to comments and running ads are included. At NTA, a focused monthly plan that can include social media runs $300–$700 a month; a broader plan with content, social media, graphics, and short-form video runs $700–$1,500. Ad spend is always separate from the management fee.',
    context: 'Two quotes with the same monthly price can include very different work. One may be a set number of generic posts; another may include planning, original photos or video, replies, and a monthly review of what worked.',
    nextStep: 'Before you ask for quotes, decide which one or two platforms your customers actually use and what you want posts to do: bring calls, keep past customers coming back, or show your work. Ask every provider to price that same job.',
    publishedDate: LOCAL_QUESTIONS_DATE,
    updatedDate: LOCAL_QUESTIONS_DATE,
    resources: [
      { title: 'NTA price ranges', path: '/pricing' },
      { title: 'Social media for small business', path: '/ai-social-media' },
    ],
    relatedQuestionSlugs: ['is-social-media-enough-for-a-small-business', 'how-can-ai-help-with-social-media-for-my-business', 'how-much-should-a-small-business-spend-on-marketing'],
  },
];

const ntaPricingNote = 'These are NTA’s published ranges from its pricing page, not an industry average. Other providers price differently, which is why comparing what is included matters more than comparing the headline number.';

export const localBusinessQuestionExperience = {
  'why-isnt-my-business-showing-up-on-google-maps': {
    guide: {
      sections: [
        {
          heading: 'Start with the profile Google actually has',
          paragraphs: [
            'Google Maps shows businesses from Google Business Profiles, not from websites. If your profile was never verified, was suspended, or belongs to an old email address nobody checks, nothing else on this page will help until that is fixed.',
            'Sign in at business.google.com with the account you think owns the profile. Confirm it says verified, that the business name matches your sign and paperwork, and that the primary category describes your main service. The primary category carries the most weight, so “Plumber” beats a vague category like “Contractor.”',
          ],
        },
        {
          heading: 'Check where Google thinks you are',
          paragraphs: [
            'Google decides which map searches to show you in based on your location. If you serve customers at their homes or businesses and hide your address, Google works out your location from the service area you list instead.',
            'NTA ran into this with its own profile in December 2026. The address was hidden, which is right for a home-based business, but the service area listed all of Iowa and all of Minnesota. Google placed the business near the middle of that area, well north of the Iowa border near the Twin Cities, so it was not appearing for searches in Mason City, where the business is. The fix was to list the actual towns served, starting with Mason City, instead of whole states.',
            'If you have a storefront customers visit, check that the map pin sits on your building. If you are a service-area business, list the towns you really serve, with your home town first, and keep the list within a reasonable drive.',
          ],
        },
        {
          heading: 'Make your website and listings agree with your profile',
          paragraphs: [
            'Google compares your profile with your website and with other listings. When the name, phone number, town, and services all match, Google has more confidence in what it shows. When an old phone number or a former address is still out there, it has less.',
            'Johnson Heating & Air Conditioning in Mason City is a good example. Part of NTA’s work has been correcting contact information and company history so the website, its behind-the-scenes search data, and other listings tell the same story. Google’s July 2026 Business Profile report for Johnson recorded 309 calls, up 58% from the month before. One month cannot prove a single cause, but it shows what an accurate, consistent profile can support.',
          ],
        },
        {
          heading: 'Give Google local reasons to trust you',
          paragraphs: [
            'Among businesses that are set up correctly, Google tends to favor the ones with more local evidence: recent reviews, photos of real work, regular updates, and mentions on local websites such as the chamber of commerce or the local newspaper.',
          ],
          steps: [
            'Ask every satisfied customer for a review, and reply to each one.',
            'Add photos of your real work, team, and vehicles every month.',
            'Post a short update or offer on the profile at least twice a month.',
            'Get listed with your local chamber of commerce and any trade associations you belong to.',
            'Make sure your website names the towns you serve and links to your Google profile.',
          ],
        },
        {
          heading: 'If verification is stuck',
          paragraphs: [
            'Verification does not always go smoothly. NTA and Monson Plumbing, Heating & Excavating in Mason City have tried repeatedly to complete Google’s verification process, and the profile is still not approved. Meanwhile, Jay Monson says the new website is already bringing him business. If you are stuck, keep a record of each attempt, follow Google’s current instructions exactly, contact Google Business Profile support, and keep improving your website in the meantime, because it does not depend on the profile.',
          ],
        },
      ],
      mistakes: {
        heading: 'Common mistakes that keep businesses off the map',
        items: [
          'Adding extra words to the business name, such as “Best Plumber Mason City.” Google’s rules prohibit it and it can get a profile suspended. NTA removed “AI Marketing Agency” from its own profile name for this reason.',
          'Listing whole states as the service area, which moves your location away from where your customers are.',
          'Using different phone numbers or business names on the website, Facebook, and directories.',
          'Using a P.O. box or virtual office as the address.',
          'Expecting a new or just-fixed profile to show up in a few days. Changes often take weeks to settle.',
        ],
      },
    },
    caseStudy: {
      title: 'Johnson Heating & Air Conditioning',
      description: 'Roughly 14 years of work with a Mason City-area HVAC company, including correcting the business information Google relies on.',
      path: '/case-studies/johnson-heating',
    },
    service: {
      title: 'Help getting found on Google and in AI search',
      description: 'NTA checks your profile, website and listings together and fixes what is keeping local customers from finding you.',
      path: '/ai-seo',
      label: 'See how NTA helps businesses get found',
    },
  },
  'how-do-i-get-more-google-reviews': {
    guide: {
      sections: [
        {
          heading: 'Ask at the moment the customer is happiest',
          paragraphs: [
            'The best time to ask is right after the customer sees the result: the furnace is running, the meal was good, the new website is live. A week later the feeling has faded and the request feels like a chore.',
            'Make the ask part of how every job ends, not something you remember occasionally. A steady trickle of new reviews looks more trustworthy to customers and to Google than a burst of twenty reviews in one week followed by nothing.',
          ],
        },
        {
          heading: 'Make it take less than a minute',
          paragraphs: [
            'Every extra step loses people. Use the “Ask for reviews” link from your Google Business Profile, which opens the review form directly. Send it by text message when you can, since most people read texts right away.',
          ],
          steps: [
            'Open your Google Business Profile and find “Ask for reviews.” Copy the link.',
            'Save a short message with the link as a text shortcut on your phone.',
            'Print the same link as a QR code on invoices, receipts, or a card you leave behind.',
            'Send the message the same day the work is finished.',
          ],
        },
        {
          heading: 'What to say',
          paragraphs: [
            'Keep it personal and short. For example: “Thanks again for having us out today, Sarah. If you were happy with the work, would you mind leaving a quick Google review? It really helps a small business like ours. Here’s the link.”',
            'You can mention what helps other customers most, such as what you did and how it went. Reviews that describe the actual work tell future customers and Google what you do. NTA’s own Google reviews show this: customers mention website design and social media content by name.',
          ],
        },
        {
          heading: 'Reply to every review, especially the hard ones',
          paragraphs: [
            'A short, specific thank-you to each positive review shows you are paying attention. A calm, factual reply to a negative review often matters more, because future customers read how you handle problems. Thank them, acknowledge the issue without arguing, and offer to talk it through offline.',
          ],
        },
      ],
      mistakes: {
        heading: 'What not to do',
        items: [
          'Offering discounts, gifts, or entries into a drawing in exchange for reviews. Google’s policies prohibit incentives.',
          'Asking only the customers you expect to be happy, or sending unhappy customers somewhere else first. That “review gating” is also against Google’s rules.',
          'Having family, friends, or employees post reviews, or buying them. Google removes these and can penalize the profile.',
          'Asking everyone at once in a single email blast instead of building the ask into every job.',
          'Ignoring reviews after they come in.',
        ],
      },
    },
    service: {
      title: 'Help building a steady review habit',
      description: 'NTA can set up review links, simple follow-up messages and reply routines that fit the way your business already works.',
      path: '/ai-seo',
      label: 'See local visibility help',
    },
  },
  'how-much-does-a-small-business-website-cost': {
    guide: {
      sections: [
        {
          heading: 'What you are actually paying for',
          paragraphs: [
            'The price of a website is mostly the work behind it, not the software. That work includes deciding what the site needs to say, writing the pages, gathering real photos, setting up the domain and email, connecting it to Google, and making sure forms and phone links actually work.',
            'A do-it-yourself builder charges a monthly subscription and leaves that work to you. An agency or freelancer charges for doing some or all of it. Neither is wrong. The question is how much of it you have the time and skill to do well.',
          ],
        },
        {
          heading: 'NTA’s published ranges',
          paragraphs: [
            'NTA does not sell fixed website packages. One-time setup and onboarding runs $750–$1,500 or more. Depending on what is already in place, that can include website setup, a focused rebuild, or a new digital foundation, along with accounts, listings and tracking. Ongoing monthly support starts at $300–$700 for one focused priority, such as website care and practical improvements, and grows only when there is a clear reason to.',
            ntaPricingNote,
          ],
        },
        {
          heading: 'The costs owners forget',
          steps: [
            'The domain name, renewed every year.',
            'Hosting or the website platform’s subscription.',
            'Business email at your own domain.',
            'Professional or at least current photos of your real work and people.',
            'Writing: someone has to explain your services clearly.',
            'Updates when services, prices, hours or staff change.',
            'Your own time, especially with a do-it-yourself builder.',
          ],
        },
        {
          heading: 'Questions to ask before you hire anyone',
          steps: [
            'Who owns the domain name and the website if we part ways?',
            'Can I take my content and photos with me?',
            'What exactly does the monthly fee include, and what costs extra?',
            'How do I request changes, and how quickly are they made?',
            'Will the site be set up so Google and AI search tools can read it?',
            'Can I see websites you have built for businesses like mine?',
          ],
        },
        {
          heading: 'Start smaller than you think',
          paragraphs: [
            'A clear, accurate site with a few strong pages can start working before every feature is in place. Monson Plumbing, Heating & Excavating in Mason City is an example: owner Jay Monson says the new website is already bringing him business, even though his Google Business Profile, tracking and back-office tools are still being finished. Build what customers need first, then add to it.',
          ],
        },
      ],
      mistakes: {
        heading: 'Common website buying mistakes',
        items: [
          'Letting the designer register the domain in their own name.',
          'Paying for a beautiful design with no plan for the words, photos or updates.',
          'Choosing a template site you cannot take with you if you leave.',
          'Comparing quotes by price alone without comparing what each one includes.',
          'Launching the site and never touching it again.',
        ],
      },
    },
    caseStudy: {
      title: 'Monson Plumbing, Heating & Excavating',
      description: 'A Mason City trades business whose new website began bringing in business before the rest of its setup was finished.',
      path: '/case-studies/monson-plumbing',
    },
    service: {
      title: 'Websites built around what customers need',
      description: 'NTA builds and rebuilds small-business websites that explain your work clearly and make it easy to call, text or ask a question.',
      path: '/ai-websites',
      label: 'See website help',
    },
  },
  'do-i-need-a-website-if-i-have-a-facebook-page': {
    guide: {
      sections: [
        {
          heading: 'What Facebook does well',
          paragraphs: [
            'Facebook is good at staying in touch. People who already know you see your updates, share your posts, and send messages. For a restaurant’s specials or a shop’s new arrivals, that matters.',
          ],
        },
        {
          heading: 'What a website does that Facebook cannot',
          paragraphs: [
            'Someone searching Google for a plumber, a caterer or a web designer in your town is usually shown websites and Google Business Profiles, not Facebook posts. Your posts are also built for a feed: they scroll away, and Facebook decides who sees them.',
            'A website stays organized. It can explain every service, list the towns you serve, answer common questions, and show real work in one place. Google and AI search tools such as ChatGPT read websites to understand what a business does and where it works. If that information only lives in old Facebook posts, they may never connect it to you.',
            'You also control a website. Facebook can change its rules, limit how many people see your posts, or lock an account, and you cannot move your followers somewhere else.',
          ],
        },
        {
          heading: 'A small website is enough to start',
          paragraphs: [
            'You do not need dozens of pages. For most local businesses, five clear pages cover what customers look for:',
          ],
          steps: [
            'A home page that says what you do, where, and how to reach you.',
            'A page for each main service, written the way customers describe it.',
            'An about page with real people and photos.',
            'A page listing the towns or areas you serve.',
            'A contact page with your phone number, a text option and hours.',
          ],
        },
        {
          heading: 'Use them together',
          paragraphs: [
            'Link your website from Facebook and your Google Business Profile, and link back to both from the website. Share helpful website pages in your posts. Facebook brings people back; the website gives them, and search engines, the full story.',
            'Monson Plumbing, Heating & Excavating in Mason City shows why the website matters. Owner Jay Monson says the new website is bringing him business, even before the rest of his online setup is finished.',
          ],
        },
      ],
      mistakes: {
        heading: 'Common mistakes',
        items: [
          'Treating a Facebook page as the business’s only online home.',
          'Building a website once and letting the phone number or hours go out of date.',
          'Posting the same thing everywhere without linking people to the page that answers their question.',
          'Keeping service details only in old posts that search engines cannot easily find.',
        ],
      },
    },
    caseStudy: {
      title: 'Monson Plumbing, Heating & Excavating',
      description: 'A Mason City trades business whose new website began bringing in business before the rest of its setup was finished.',
      path: '/case-studies/monson-plumbing',
    },
    service: {
      title: 'A website that does the job Facebook cannot',
      description: 'NTA builds clear, practical websites that work alongside your Facebook page and Google profile.',
      path: '/ai-websites',
      label: 'See website help',
    },
  },
  'how-much-does-social-media-management-cost': {
    guide: {
      sections: [
        {
          heading: 'What “social media management” can include',
          paragraphs: [
            'The phrase covers very different amounts of work. Before comparing prices, find out which of these each quote includes:',
          ],
          steps: [
            'Planning: deciding what to post and why, usually monthly.',
            'Creating: writing posts, designing graphics, taking photos or making short videos.',
            'Publishing on a schedule, on specific platforms.',
            'Replying to comments and messages.',
            'Reporting on what worked.',
            'Managing paid ads, which is separate from the money spent on the ads themselves.',
          ],
        },
        {
          heading: 'NTA’s published ranges',
          paragraphs: [
            'At NTA, a focused monthly plan built around one clear priority, such as a focused content or social media plan, runs $300–$700 a month. A broader plan that connects several channels, with content, social media, graphics and short-form video, runs $700–$1,500 a month. Each includes a clear monthly scope and an approval process, so nothing is posted that you have not seen.',
            ntaPricingNote,
          ],
        },
        {
          heading: 'What changes the price',
          steps: [
            'How many platforms: one or two well-run platforms usually beat five neglected ones.',
            'How much original content: real photos and video of your work take more time than stock images, and they work better.',
            'Whether comments and messages are handled for you.',
            'Whether paid ads are part of the plan.',
            'How much of your time and knowledge goes into it. Someone still has to know your business.',
          ],
        },
        {
          heading: 'Doing it yourself versus hiring help',
          paragraphs: [
            'Doing it yourself costs time, not money. If posting regularly keeps getting pushed aside by the real work, that time cost is already showing. Hiring help makes sense when someone can post consistently and accurately about your business, with your approval, and when you can tell what it is doing for you.',
            'Social media alone rarely fills a calendar. It works best alongside a clear website and a strong Google Business Profile, so the people who notice a post have somewhere to go next.',
          ],
        },
      ],
      mistakes: {
        heading: 'Common mistakes when hiring social media help',
        items: [
          'Paying for a number of generic posts that could belong to any business.',
          'Confusing the management fee with the ad budget.',
          'Having no approval step, so posts go out that you would not have said.',
          'Being on every platform instead of the one or two your customers use.',
          'Never reviewing whether posts lead to calls, visits or messages.',
        ],
      },
    },
    service: {
      title: 'Social media that fits your business',
      description: 'NTA plans and creates posts from your real work, with your approval, on the platforms your customers use.',
      path: '/ai-social-media',
      label: 'See social media help',
    },
  },
};
