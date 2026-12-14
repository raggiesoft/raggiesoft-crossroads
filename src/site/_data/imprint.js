/**
 * @license MIT
 * ============================================================================
 * src/site/_data/imprint.js — Global Eleventy v3 Data Module for Story Crossroads
 * Property: https://crossroads.raggiesoft.com (raggiesoft-crossroads)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL INTRO TO ELEVENTY'S DATA CASCADE):
 *   How does Eleventy's `_data/` folder work?
 *     Any `.js` or `.json` file inside `src/site/_data/` automatically becomes
 *     a global template variable across EVERY Nunjucks page! Because this file
 *     is named `imprint.js`, any template can write `{{ imprint.siteName }}` or
 *     `{% for architect in imprint.architects.siblings %}` at build time with
 *     zero database queries and zero client-side network fetches!
 *
 *   In-Universe Guides:
 *     Brother and sister **Rowan & Iris Hawthorne** serve as the in-universe
 *     Architects of the Crossroads—parallel to Isabel, Eleanor, Sophia, and
 *     Oliver at Ocean View Archives—welcoming readers to the Lantern Signpost
 *     and explaining how Story Crossroads works.
 * ============================================================================
 */

const CDN_BASE = 'https://assets.raggiesoft.com';

export default {
  siteName: 'RaggieSoft Story Crossroads',
  siteOrigin: 'https://crossroads.raggiesoft.com',
  indexNowKey: '726167676965736f6674696e6465786e',
  heroImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/story-crossroads-imprint.jpg`,
  architectsImage: `${CDN_BASE}/raggiesoft-books/images/scenes/crossroads/rowan_and_iris_hawthorne_signpost_architects.jpg`,
  logos: {
    emblem2Way: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-logo-2way-512.png`,
    emblem3Way: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-logo-3way-512.png`,
    emblem4Way: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-logo-4way-512.png`,
    seal2Way: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-2way.svg`,
    seal3Way: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-3way.svg`,
    seal4Way: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-4way.svg`
  },

  /**
   * Navigation bar links rendered in `_includes/base.njk` and indexed in `sitemap.njk`.
   * Every SEO title is strictly <= 60 characters and every description is <= 155 characters.
   */
  navRoutes: [
    {
      url: '/',
      label: 'Signpost Home',
      seoTitle: 'RaggieSoft Story Crossroads | Interactive Novels',
      seoDescription:
        'Explore RaggieSoft Story Crossroads interactive novels with Rowan and Iris Hawthorne—featuring The Uncharted Waystation and Cedar Run.'
    },
    {
      url: '/architects',
      label: 'Rowan & Iris',
      seoTitle: 'Rowan & Iris Hawthorne | Architects of the Crossroads',
      seoDescription:
        'Meet brother and sister Rowan and Iris Hawthorne—the in-universe trail cartographer and medallion keeper behind RaggieSoft Story Crossroads.'
    },
    {
      url: '/how-it-works',
      label: 'How It Works',
      seoTitle: 'How Story Crossroads Works | Coequal Story Routes',
      seoDescription:
        'Rowan and Iris Hawthorne explain how RaggieSoft Story Crossroads novels honor every reader choice with coequal routes and signpost returns.'
    },
    {
      url: '/seals',
      label: '2-, 3- & 4-Way Seals',
      seoTitle: '2-Way, 3-Way & 4-Way Compass Seals | Story Crossroads',
      seoDescription:
        'Iris Hawthorne walks you through the Deep Compass Teal and Warm Brass medallions stamped on 2-Way, 3-Way, and 4-Way Story Crossroads editions.'
    },
    {
      url: '/catalog',
      label: 'Bookshelf',
      seoTitle: 'Story Crossroads Bookshelf | Interactive Editions',
      seoDescription:
        'Browse RaggieSoft Story Crossroads interactive novels, featuring The Uncharted Waystation and Cedar Run—free in RaggieSoft Book Reader.'
    },
    {
      url: '/sandbox',
      label: 'Try a Crossroads',
      seoTitle: 'Interactive Story Crossroads Preview | Try a Route',
      seoDescription:
        'Join Rowan and Iris at the lantern signpost to test a live 3-Way and 2-Way Story Crossroads right in your browser before opening a book.'
    }
  ],

  /**
   * In-universe Brother & Sister Architects of the Crossroads.
   */
  architects: {
    conservatoryName: 'The Lantern Signpost Conservatory',
    introQuote:
      '“Pull up a chair by the lantern! Over at Ocean View Archives, our friends Isabel, Eleanor, Sophia, and Oliver guard the great single-timeline novels. Out here on the porch, my brother Rowan and I build the signposts for stories meant to branch—where every single trail you pick leads somewhere whole, honest, and worth the walk.”',
    introSpeaker: '— Iris Hawthorne, Medallion Engraver & Co-Architect of the Crossroads',
    siblings: [
      {
        name: 'Rowan Hawthorne',
        ageAndRole: 'Brother (Age 23) • Trail Cartographer & Signpost Builder',
        icon: '🧭',
        specialty: 'Surveying Coequal Horizons & Carving the Signposts',
        voiceQuote:
          '“When Iris and I were kids, we hated branching books that punished you on the next page just for being curious. My job at the drafting table is simple: if we nail a brass board onto a signpost, the trail underneath it leads to a full, lived-in story—never a cliff or a trick door.”',
        duties: [
          'Charts the shared opening trunk and surveys two or three genuine, balanced trails at every Crossroads.',
          'Makes sure each option reflects a meaningful way characters choose to live, build, or stand by one another.',
          'Leaves warm lantern markers at every fork so you always know what trade-offs lie ahead without spoilers.'
        ]
      },
      {
        name: 'Iris Hawthorne',
        ageAndRole: 'Sister (Age 21) • Medallion Engraver & Continuity Keeper',
        icon: '✦',
        specialty: 'Stamping the Compass Seals & Keeping Trails Distinct',
        voiceQuote:
          '“Once Rowan maps the trails, I strike the circular 2-Way or 3-Way Compass Medallion onto the cover and keep each route’s ledger clean. Choose the creek bend, and the chapters remember split cedar; hop back for the granite overhang, and the hearth stones are waiting for you.”',
        duties: [
          'Engraves and stamps the Deep Compass Teal and Warm Brass 2-Way and 3-Way medallions onto every edition.',
          'Keeps separate Crossroads routes cleanly self-contained so details from unchosen paths never bleed across.',
          'Coordinates weekly book crates with Isabel and Sophia at Ocean View Archives so linear multi-book canon stays untangled.'
        ]
      }
    ],
    threeLaws: [
      {
        number: 'Law I',
        title: 'Zero Trick Doors, Zero Dead Ends',
        body: 'Rowan never carves a decoy signboard. Every option at a Crossroads opens a complete, full-hearted narrative route.'
      },
      {
        number: 'Law II',
        title: 'Purpose-Built Standalone Worlds',
        body: 'Iris keeps Story Crossroads worlds independent from multi-book linear series so your choices have true freedom to reshape the story.'
      },
      {
        number: 'Law III',
        title: 'The Lantern Stays Lit Behind You',
        body: 'Your chosen trail is remembered automatically from chapter to chapter, and you can step back to any signpost whenever curiosity calls.'
      }
    ]
  },

  /**
   * Four foundational editorial pillars distinguishing RaggieSoft Story Crossroads.
   */
  pillars: [
    {
      icon: '🧭',
      title: 'Every Route Is Coequal',
      summary:
        'Rowan’s first rule at the drafting desk: there are never abrupt dead ends or "wrong answers." Every option opens a complete, thoughtfully written storyline.'
    },
    {
      icon: '📖',
      title: 'Novel-Grade Literary Prose',
      summary:
        'Each Story Crossroads edition reads with the same rich sensory atmosphere, emotional warmth, and lived-in dialogue as our Ocean View Archives novels.'
    },
    {
      icon: '🌲',
      title: 'Self-Contained Worlds',
      summary:
        'Purpose-built standalone settings give your choices genuine room to reshape where characters live, what they build, and who they become.'
    },
    {
      icon: '🔖',
      title: 'Step Back Anytime',
      summary:
        'Iris’s route-memory ribbon remembers your active path across chapters while letting you return to any Crossroads signpost with a single tap.'
    }
  ],

  /**
   * Step-by-step walkthrough narrated by Rowan & Iris for `/how-it-works`.
   */
  readingSteps: [
    {
      stepNumber: '01',
      guide: 'Rowan’s Trail Note',
      heading: 'Walk the Shared Opening Trunk Together',
      detail:
        'Every Story Crossroads novel begins on a shared trail that grounds you in the characters, their bond, and the turning point unfolding in front of them.'
    },
    {
      stepNumber: '02',
      guide: 'Rowan’s Trail Note',
      heading: 'Pause at the Lantern Signpost',
      detail:
        'When the characters reach a defining fork in the road, a clear Crossroads card presents two or three distinct options—explaining the real trade-offs ahead without spoiling surprises.'
    },
    {
      stepNumber: '03',
      guide: 'Iris’s Continuity Note',
      heading: 'Live Inside Your Chosen Route—Even When Trails Rejoin',
      detail:
        'Your table of contents, Next Chapter links, and even later scenes and illustrations remember what your characters lived through—whether their earlier road brought quiet peace or hard-won comfort.'
    },
    {
      stepNumber: '04',
      guide: 'Iris’s Continuity Note',
      heading: 'Return to the Signpost Whenever You Wish',
      detail:
        'Wondering how life would have unfolded at the granite overhang instead of the creek bend? Tap the signpost link anytime—we leave the lantern burning for you.'
    }
  ],

  /**
   * Co-featured Story Crossroads editions showcased on `/` and `/catalog`.
   * Each entry carries explicit `worldLabel` and `worldIcon` fields so shared
   * Nunjucks loops render edition-specific portal buttons with zero hardcoded titles.
   */
  editions: [
    {
      slug: 'waystation',
      title: 'The Uncharted Waystation',
      subtitle: 'Book One: Tidewater and Studio 205 • Book Two: Vaeloria',
      directionsLabel: '3-Way Story Crossroads Edition • 19 Signposts',
      directionsCount: 3,
      eraLabel: '1999–2002 Tidewater Virginia & Twin-Moon Vaeloria',
      architectNote:
        'Rowan & Iris’s Field Note: “Nineteen Story Crossroads across Book One and Book Two let you guide Nolan’s journey from day one in 1999 all the way to Vaeloria: walk away from Tammy right in October or November 1999 instead of trading Grandpa Walter’s adapted Chesapeake home for a trailer with zero Sunday mall bus service, refuse to let your wheelchair be loaded onto the Norfolk Pathfinder bus in August 2001, ride CVTA and Colonial Triangle transit home from Hampton, Newport News, or Williamsburg, call for help along the highway from Richmond to Salt Lake City, or reunite with sister Gwen and Mallory Walsh in Pasco or Seattle—and once all three reach Keepers’ Hall in Vaeloria, even the hardest road home finally gives Nolan unbroken, restful sleep. Open the Full Story Map in RaggieSoft Book Reader anytime to explore every branch.”',
      cover2x3: `${CDN_BASE}/raggiesoft-books/images/covers/2x3/waystation.jpg`,
      coverOg: `${CDN_BASE}/raggiesoft-books/images/covers/og/waystation.jpg`,
      sealUrl: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-3way.svg`,
      readUrl: 'https://books.raggiesoft.com/waystation',
      worldUrl: 'https://waystation.raggiesoft.com',
      worldLabel: 'Explore The Uncharted Waystation Portal',
      worldIcon: '🔮',
      synopsis:
        'After surviving two turbulent years in Tidewater Virginia and rebuilding side by side in a tiny Norfolk high-rise studio, twenty-four-year-old Nolan Lennox, his tall nineteen-year-old sister Gwen, and his devoted girlfriend Mallory Walsh tumble barefoot off Studio 205’s bed into the twin-moon borderlands of Vaeloria—choosing at every Story Crossroads how they break free on Earth and which gentle 1980s-fantasy road carries all three of them home to Keepers’ Hall.',
      routes: [
        {
          badge: 'Book Two • Option 1 • Waterway Lanterns',
          name: 'The Glasswater Lantern-Barge Canal',
          summary:
            'Rest bare feet on cushioned cedar planks aboard Maren’s glowing sapphire-lantern barge while navigating by double moonlight and brass star-charts.'
        },
        {
          badge: 'Book Two • Option 2 • Cushion-Moss & Springs',
          name: 'The Whisperwood Cushion-Moss Road',
          summary:
            'Walk unhurriedly over three-inch-deep velvet moss built by the Slow-Footed Order beside warm 98-degree crystal mineral foot-basins.'
        },
        {
          badge: 'Book Two • Option 3 • Sky-Cable Gondolas',
          name: 'The Brass Counterweight Gondola Way',
          summary:
            'Glide effortlessly up the Amber Crags inside water-balanced oak-and-brass sky gondolas past singing cliffside wind-harps.'
        }
      ]
    },
    {
      slug: 'cedar-run',
      title: 'Cedar Run',
      subtitle: 'Episodes One & Two: Summer Sanctuary Through First Snow (27 Homestead Combinations)',
      directionsLabel: '3-Way Diamond Crossroads Edition • 3 Signposts',
      directionsCount: 3,
      eraLabel: 'June – November 2000 • Northeast Washington Wilderness',
      architectNote:
        'Rowan & Iris’s Field Note: “Luke, Tessa, and Sadie Bridger refused to let anyone split the three of them apart at eighteen—and soon earned a fluffy-tailed bushy-tailed woodrat roommate named Pebble who claimed both their rafters and her three pet humans. Across three 3-way Story Crossroads diamonds that diverge and rejoin seamlessly from June through November’s eight-inch first snowfall, you choose their high-ground shelter before July’s forty-hour floodstorm, their August preservation craft, and their October winterization project.”',
      cover2x3: `${CDN_BASE}/raggiesoft-books/images/covers/2x3/cedar-run.jpg`,
      coverOg: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`,
      sealUrl: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-3way.svg`,
      readUrl: 'https://books.raggiesoft.com/cedar-run',
      worldUrl: 'https://cedarrun.raggiesoft.com',
      worldLabel: 'Explore Cedar Run World Guide',
      worldIcon: '🌲',
      synopsis:
        'Turned out on the evening of their eighteenth birthday simply for refusing to scatter onto three separate lives, fraternal brother Luke and identical twin sisters Tessa and Sadie Bridger step past their backyard fence into deep old-growth cedar forest with Grandpa Owen Sawyer’s canvas tool roll and 1974 mahogany guitar.',
      routes: [
        {
          badge: 'Option 1 • Creek-Side Timber',
          name: 'The Creek-Bend Cedar Bench',
          summary:
            'Split straight-grained windfall western red cedar planks beside cutthroat trout pools and soothing mountain rain.'
        },
        {
          badge: 'Option 2 • Dry-Stone Hearth',
          name: 'The Granite Overhang',
          summary:
            'Dry-stack warm Kettle Range granite beneath a natural rock ceiling thirty feet above the valley floor.'
        },
        {
          badge: 'Option 3 • High Meadow Spring',
          name: 'The Forgotten Stone Springhouse',
          summary:
            'Restore an overgrown 1930s mossy stone springhouse beside cold artesian water and wild huckleberry slopes.'
        }
      ]
    },
    {
      slug: 'rachel',
      title: 'The Rachel Narrative',
      subtitle: 'Bear & Bug • From Tidewater Base Camp to Puget Sound & Back Home',
      directionsLabel: '2-Way Story Crossroads Edition • 7 Signposts',
      directionsCount: 2,
      eraLabel: '1995–2026 Virginia, Rhode Island & Pacific Northwest',
      architectNote:
        'Rowan & Iris’s Field Note: “Starting at the Delaney Street dining room table in August 2001—where catching a missing Newport, Rhode Island loophole keeps sixteen-year-old Michael and fourteen-year-old Rachel permanently together through high school—or inside Norfolk’s Roper Performing Arts Center in September 2004 where solo Michael keeps his number private out of respect for Ashley, and continuing across Thanksgiving 2004, a five-bus Monday night escape out of Portsmouth on December 20, Middletown at Christmas 2005, and Kent in November 2006, every trail reunites all three siblings in Renton in time for Christmas.”',
      cover2x3: `${CDN_BASE}/raggiesoft-books/images/covers/2x3/rachel.jpg`,
      coverOg: `${CDN_BASE}/raggiesoft-books/images/covers/og/rachel.jpg`,
      sealUrl: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-2way.svg`,
      readUrl: 'https://books.raggiesoft.com/rachel',
      worldUrl: 'https://backstage.raggiesoft.com/books/rachel',
      worldLabel: 'Explore The Rachel Narrative Backstage Archive',
      worldIcon: '🧭',
      synopsis:
        'A multi-decade family chronicle following Michael and his fiercely protective sisters Rachel and Jessica—from childhood Base Camp grounding on Delaney Street to holiday Crossroads across Virginia, Rhode Island, and Puget Sound, and rebuilding life side by side.',
      routes: [
        {
          badge: 'Signposts 1 & 2 • Zero-Trap Paths (2001 & Sept 2004)',
          name: 'Unbroken Custody (2001) or Spoken For Out of Respect for Ashley at the Roper (2004)',
          summary:
            'Keep Michael and Rachel together on Delaney Street so brother-sister movie night brushes past the Roper lobby—or let solo nineteen-year-old Michael politely decline trading numbers out of loyalty to Ashley and catch CVTA Route 2 home—flying west by choice to meet Kristin on TAPS Route 212A.'
        },
        {
          badge: 'Signposts 3–7 • Five-Bus Escape, Holiday Lifelines & Kent',
          name: 'Guardian Rank, Last 6:45 PM Route 85 to ORF, Hoodie Tripwire, or Kent Train',
          summary:
            'Pull guardian rank on Thanksgiving 2004, draw the line over your sisters on Monday evening December 20 and ride five CVTA buses (85 → 47 → 45 → 20 → 15) to the Leisure Inn Norfolk Airport for a one-way flight, trigger Jessica’s Rhode Island flight in 2005, or escape Kent—all converging on Sunset Boulevard for Christmas.'
        }
      ]
    },
    {
      slug: 'alex-chloe',
      title: 'Beyond Words',
      subtitle: 'Alex, Megan & Chloé • Sixty Years Across Virginia, Puget Sound & the Eastern Townships',
      directionsLabel: '4-Way Story Crossroads Edition • 7 Signposts',
      directionsCount: 4,
      eraLabel: '1990–2057 Virginia Beach, Stanstead & Lynnwood',
      architectNote:
        'Rowan & Iris’s Field Note: “Leading off with our flagship four-way Senior College Crossroads on Lisa Court—and spanning seven mortal Lantern Signposts before continuing into Orchard Light in The Great Beyond Library—you help Alex Miller, his fiercely loyal cousin Megan Carter, and Chloé Mason choose every defining road: keep Chloé stubbornly side-by-side with Alex at CCHR until both are ready for a four-year university, enroll both directly at VDU under the local commuter exemption with Megan moving into Lisa Court’s spare bedroom and an OEA freshman car exemption, split VDU and CCHR commutes with Megan driving, or test the two-coast plan through Sarah Jenkins’s library lifeline, Lisa Court boardwalk fries, Lynnwood, Montréal overtime, Pinnacle’s DME charter, and Lake Memphremagog.”',
      cover2x3: `${CDN_BASE}/raggiesoft-books/images/covers/2x3/alex-chloe.jpg`,
      coverOg: `${CDN_BASE}/raggiesoft-books/images/covers/og/alex-chloe.jpg`,
      sealUrl: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-4way.svg`,
      readUrl: 'https://books.raggiesoft.com/alex-chloe',
      worldUrl: 'https://backstage.raggiesoft.com/books/alex-chloe',
      worldLabel: 'Explore Beyond Words Backstage Archive',
      worldIcon: '📖',
      synopsis:
        'A sixty-year coming-of-age Story Crossroads interactive novel following Alex Miller, his protective older cousin Megan Carter, and his childhood best friend and wife Chloé Mason—from kindergarten recess and late-shift sleepovers at Aunt Karen’s house to Stanstead, Québec, Echo Bridge Axon, and a binational wildlife sanctuary.',
      routes: [
        {
          badge: 'Signpost 1 • Option 1 • Side-by-Side at CCHR',
          name: 'Stubbornly Inseparable: Chloé Refuses Any Separation',
          summary:
            'Stay right on Lisa Court and enroll together at CCHR Virginia Beach from Day One—claiming the seat beside Alex so Vera never gets a foothold until both are ready for a four-year university.'
        },
        {
          badge: 'Signpost 1 • Option 2 • Both at VDU + OEA Car Permit',
          name: 'Three Admirals on Lisa Court & Taking Turns at the Wheel',
          summary:
            'Enroll together as VDU commuter freshmen while Megan moves into Lisa Court’s spare bedroom and OEA grants Alex an accessible freshman car exemption.'
        },
        {
          badge: 'Signpost 1 • Option 3 • VDU + CCHR Commuter Trio',
          name: 'Megan Moves to Lisa Court & Drives Chloé to VDU',
          summary:
            'Keep Chloé on Lisa Court under VDU’s local commuter exemption with senior Megan driving her up I-264 while Alex starts ten minutes away at CCHR.'
        },
        {
          badge: 'Signpost 1 • Option 4 + Signposts 2–7',
          name: 'Two Coasts, Sarah’s Lifeline, Montréal Overtime & Lake Memphremagog',
          summary:
            'Follow the two-coast plan into Sarah Jenkins’s CCHR library lifeline, Megan’s boardwalk-fries intercept, Lynnwood, sudden-death hockey overtime, Pinnacle’s DME charter, and Lake Memphremagog—before continuing into Orchard Light in The Great Beyond Library.'
        }
      ]
    },
    {
      slug: 'nichole',
      title: 'Nichole',
      subtitle: 'The Bennett Machine • Five Signposts Across Shenandoah, Tidewater, New Jersey & Rhode Island',
      directionsLabel: '2-Way Story Crossroads Edition • 5 Signposts',
      directionsCount: 2,
      eraLabel: '1990–2058 Virginia, New Jersey & Rhode Island',
      architectNote:
        'Rowan & Iris’s Field Note: “Patrick and Nichole Bennett have one unbreakable law across every trail on our drafting table: they never, ever separate. Across five Story Crossroads combining full regional life horizons with diamond reconvergences, you choose where the Bennett Machine plants its lifelong stronghold—building a step-free farmhouse wing beside Otis, Barnaby, Buster, and Scout in the Shenandoah Valley while commuting to SVU; staying home on Delaney Street as VDU Monarch commuters; moving into a New Brunswick garden condo with Aunt Carol at Raritan State; keeping Uncle Mark’s adapted Portsmouth Fortress as a thirty-eight-year family home instead of downtown loft living; or turning Patrick’s childhood cutting-board Travel Keyboard into the Cornerstone Voice tablet app for non-speaking kids worldwide.”',
      cover2x3: `${CDN_BASE}/raggiesoft-books/images/covers/2x3/nichole.jpg`,
      coverOg: `${CDN_BASE}/raggiesoft-books/images/covers/og/nichole.jpg`,
      sealUrl: `${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-2way.svg`,
      readUrl: 'https://books.raggiesoft.com/nichole',
      worldUrl: 'https://books.raggiesoft.com/harbor-line-bennetts',
      worldLabel: 'Read Companion Volume: Harbor Line (The Great Beyond)',
      worldIcon: '🚂',
      synopsis:
        'A sixty-eight-year Story Crossroads interactive novel chronicling fraternal twins Nichole and Patrick Bennett—the indivisible two-person operating unit known as the Bennett Machine—from childhood summers on Sherry and Aunt Carol’s Shenandoah Valley farm to five life-shaping Crossroads across college, engineering, caregiving, and an unbroken Valentine’s Day 2058 legacy.',
      routes: [
        {
          badge: 'Signposts 1–3 • Open Regional Life Horizons (2003–2058)',
          name: 'Shenandoah Farm & SVU, Tidewater VDU Homefront, or Aunt Carol’s Raritan State Condo',
          summary:
            'Plant the Bennett Machine permanently on Sherry’s Annex farm thirty minutes south of Shenandoah Valley University, claim Virginia Dominion University from Delaney Street, or team up with Aunt Carol in a step-free New Brunswick garden condo.'
        },
        {
          badge: 'Signposts 4 & 5 • Rhode Island Diamond Rejoins (2004–2058)',
          name: 'Thirty-Eight Years in Portsmouth With Uncle Mark & The Cornerstone Voice App',
          summary:
            'Keep West Main Road in Portsmouth lively alongside Uncle Mark instead of leasing downtown Unit 404, and publish the cutting-board-inspired Cornerstone Voice tablet app worldwide while guarding your quiet two-partner sanctuary.'
        }
      ]
    }
  ],

  /**
   * Companion imprint comparison helping readers navigate the wider RaggieSoft library.
   */
  siblingImprints: [
    {
      name: 'RaggieSoft Story Crossroads',
      badge: 'Stewarded by Rowan & Iris Hawthorne',
      description:
        'Standalone interactive novels built around coequal Crossroads routes and diamond reconvergences—now with its own dedicated shelf inside RaggieSoft Book Reader.',
      href: 'https://books.raggiesoft.com/story-crossroads',
      cta: 'Open Story Crossroads Shelf'
    },
    {
      name: 'Ocean View Archives',
      badge: 'Stewarded by Isabel, Eleanor, Sophia & Oliver',
      description:
        'Interconnected full-length contemporary, sci-fi, and fantasy novels spanning decades of shared history across Virginia, Southern California, and deep space.',
      href: 'https://books.raggiesoft.com',
      cta: 'Visit Ocean View Archives'
    },
    {
      name: 'RaggieSoft Backstage',
      badge: 'Behind-the-Scenes & Alternate Scenarios',
      description:
        'Production notes, character dossiers, and self-contained alternate-scenario stories exploring pivotal moments from our linear Ocean View Archives books.',
      href: 'https://backstage.raggiesoft.com',
      cta: 'Explore Backstage'
    },
    {
      name: 'The Great Beyond Library',
      badge: 'Stewarded by The Timekeeper at Grand Concourse Zero',
      description:
        'Dedicated volumes set beyond mortal Earth—beginning at Check-In with The Timekeeper and continuing into unhurried eternity across the Sanctuary Districts.',
      href: 'https://books.raggiesoft.com/great-beyond',
      cta: 'Open The Great Beyond Shelf'
    }
  ]
};
