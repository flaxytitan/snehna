/* =========================================================
   SNEHNA MONTHLY CONFIGURATION FILE
   Edit only the values below to update your site each month.
   ========================================================= */

const SITE_CONFIG = {
  monthLabel: "January 2027 Edition",
  tagline: "Grace woven into every silhouette.",
  trendsSubtitle: "Fresh handcrafted dresses curated for this month's celebrations.",

  /* -------------------------------------------------------
     1. TRENDS FOR THIS MONTH
     Put images inside the "designs_available/" folder.
     ------------------------------------------------------- */
  trends: [
    {
      title: "Midnight Plum Anarkali",
      tag: "Bestseller",
      description: "Flowing silk-blend flare with delicate antique gold zari work.",
      price: "₹4,899",
      image: "dress1.jpg"
    },
    {
      title: "Ivory Petal Midi",
      tag: "New Arrival",
      description: "Soft breathable cotton-silk with hand-embroidered botanicals.",
      price: "₹3,299",
      image: "dress2.jpg"
    },
    {
      title: "Golden Monarch Gown",
      tag: "Limited Edition",
      description: "Draped evening dress inspired by butterfly wing gradients.",
      price: "₹5,499",
      image: "dress3.jpg"
    }
  ],

  /* -------------------------------------------------------
     2. SNEHNA PRINCESS (5 SLOTS)
     Put images inside the "snehna_princess/" folder.
     Set announced: false to display the "To Be Announced" sticker.
     ------------------------------------------------------- */
  princesses: [
    {
      announced: false,
      name: "",
      instaId: "",
      dressName: "",
      image: ""
    },
    {
      announced: false,
      name: "",
      instaId: "",
      dressName: "",
      image: ""
    },
    {
      announced: false,
      name: "",
      instaId: "",
      dressName: "",
      image: ""
    },
    {
      announced: false, // <-- Will show "To Be Announced" sticker!
      name: "",
      instaId: "",
      dressName: "",
      image: ""
    },
    {
      announced: false, // <-- Will show "To Be Announced" sticker!
      name: "",
      instaId: "",
      dressName: "",
      image: ""
    }
  ],

  /* -------------------------------------------------------
     3. POETRY & DESIGN INSPIRATION CARDS
     Put images inside the "inspiration/" folder.
     You can add a poet + poem, OR a nature/visual muse (like a butterfly).
     ------------------------------------------------------- */
  inspirations: [
    {
      type: "Poetry Inspiration",
      title: "There Is Peace, Yet a Little Fear Too",
      creator: "By Rishav Raj",
      image: "poet1.jpg",
      poem:
        "Tum meri zindagi ka sabse khoobsurat ehsaas ho,\nMeri har muskurahat ki ek khaas wajah ho,\nTum paas ho toh har pal achha lagta hai,\nTumse baat na ho toh dil thoda udaas rehta hai,\nNa chaand chahiye, na taaron ki khwahish hai,\nBas har janam mein tumhara saath mile, yahi meri farmaish hai.",
      inspiredDress: "Inspired our Midnight Plum Anarkali"
    },
  ],

  /* -------------------------------------------------------
     4. CONTACT US
     ------------------------------------------------------- */
  contact: {
    whatsappNumber: "+91 9334833907",
    whatsappLink: "https://wa.me/9334833907",
    instagramHandle: "@snehnaofficial",
    instagramLink: "https://instagram.com/snehnaofficial",
    email: "flaxytitan@gmail.com",
    location: "Rajgir, Nalanda, Bihar, India • Mon–Sat, 10 AM – 7 PM"
  },

  /* -------------------------------------------------------
     5. FOUNDER'S THOUGHT
     ------------------------------------------------------- */
  founder: {
    thought:
      "Every dress we create begins with a feeling—a line of poetry, the curve of a leaf, or the quiet confidence of the women who wear Snehna. Thank you for letting our craft become part of your memories.",
    name: "— Kunal Anand",
    image: "founder.jpg"
    
  }
};