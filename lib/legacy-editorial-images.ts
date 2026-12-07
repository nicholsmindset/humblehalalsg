type ImageSource = {
  image: string;
  imageAlt: string;
  sourceUrl?: string;
  licenseUrl?: string;
};

type ArticleImages = {
  hero: ImageSource & { imageCredit: string };
  sections: Record<number, ImageSource & { caption: string }>;
};

export const legacyEditorialImages: Record<string, ArticleImages> = {
  "is-it-halal-popular-chains-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/gyudon.webp",
      "imageAlt": "Thinly sliced beef and onions over rice in a patterned Yoshinoya bowl",
      "imageCredit": "Yoshinoya’s regular gyūdon is one example of the Japanese chains’ rice bowls. Check each Singapore branch separately. Photograph by Ocdp · CC0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gyuu-don_001.jpg",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/mos-burger-harbourfront.webp",
        "imageAlt": "MOS Burger storefront in HarbourFront Centre, Singapore",
        "caption": "HarbourFront Centre in December 2024. This archive photograph identifies the chain; check the outlet’s current status separately. Photograph by LN9267 · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:HarbourFront_Centre_MOS_Burger_04-12-2024(1).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/yoshinoya-singapore.webp",
        "imageAlt": "Entrance to a Yoshinoya outlet in Singapore with its orange and white signs",
        "caption": "A historical Singapore Yoshinoya storefront. Read the branch name and unit when checking today’s record. Photograph by Nagono · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yoshinoya_SG_-_panoramio.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "6": {
        "image": "/blog/editorial/legacy/pepper-lunch-kota-wisata.webp",
        "imageAlt": "Illuminated Pepper Lunch signage at an Indonesian shopping centre",
        "caption": "Pepper Lunch at Living World Kota Wisata in Indonesia. Singapore outlets have separate premises records. Photograph by RasyaAbhirama13 · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pepper_Lunch_Living_World_Kota_Wisata.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "is-it-halal-bakeries-cafes-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/bakery.webp",
      "imageAlt": "A street-facing bakery window displaying rows of bread",
      "imageCredit": "A bakery shopfront in Belgium. At a Singapore chain, the outlet and product on the certificate matter. Photograph by Bryan Ledgard · CC BY 2.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Belgium_2013_(11620905224).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/croissant.webp",
        "imageAlt": "A laminated croissant with clearly visible folds and layers",
        "caption": "A pastry’s shape cannot tell you which fat was used in the dough. Ask the bakery about the ingredients. Photograph by Petr Kratochvil · CC0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Croissant-Petr_Kratochvil.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
      },
      "4": {
        "image": "/blog/editorial/legacy/tart.webp",
        "imageAlt": "A custard tart covered with concentric rings of fresh raspberries",
        "caption": "For a fruit tart, check the pastry fat and any glaze as well as the fruit on top. Photograph by ChickenGrass · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Raspberry_tart.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "halal-korean-bbq-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/grill.webp",
      "imageAlt": "Glowing charcoal set into a Korean barbecue table before the grate is placed",
      "imageCredit": "A Korean barbecue table in Seoul shows how the heat source sits inside the table. Photograph by lazy fri13th · CC BY 2.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Korean_barbecue_table_with_charcoal_stove.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/bulgogi.webp",
        "imageAlt": "Thinly sliced, browned bulgogi served in a shallow metal bowl",
        "caption": "Bulgogi is sliced marinated meat. Ask which marinade the restaurant uses when choosing a grill order. Photograph by 국립국어원 · CC BY-SA 2.0 kr. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bulgogi_2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en"
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-kbbq-venue.webp",
        "imageAlt": "Checking the place behind a barbecue booking. Identify the branch, Identify the operator and Match the premises.",
        "caption": "Read the address on the booking confirmation. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-western-food-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/blackpool-fish-and-chips.webp",
      "imageAlt": "Golden battered fish with chips and a wedge of lemon",
      "imageCredit": "Fish and chips photographed in Blackpool, England. Batter, frying oil and the preparation area are useful questions when ordering the dish. Photograph by Matthias Meckel · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fish_and_chips_blackpool.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/steak.webp",
        "imageAlt": "Sliced steak on a board with fries and mustard",
        "caption": "Steak frites pairs a cut of beef with fries. A Singapore order needs an outlet-specific check of the beef, grill and sauce. Photograph by LuvsMG481 · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Steak_frites_-_yummy.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/pancake.webp",
        "imageAlt": "A stack of thin golden crêpes on a platter",
        "caption": "Crêpes are one Western breakfast style. Toppings and fillings vary from café to café. Photograph by David Monniaux · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Crepes_dsc07085.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    }
  },
  "halal-mala-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/mala.webp",
      "imageAlt": "A bowl of mala xiang guo with vegetables and seasoning",
      "imageCredit": "Mala xiang guo is served as a dry stir-fry. The spice blend and ingredients vary by stall. Photograph by Qinrong0115 · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Malaxiangguo.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/hotpot.webp",
        "imageAlt": "A hotpot table with a central pot and plates of ingredients around it",
        "caption": "A broth-filled hotpot is the wet counterpart to dry xiang guo. Ask which stock the stall uses. Photograph by Praneeth Thalla · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hot_Pot.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/peppercorn.webp",
        "imageAlt": "Open red-brown Sichuan pepper husks on a light background",
        "caption": "Sichuan pepper gives mala its numbing sensation. Chilli contributes a different kind of heat. Photograph by Matt K · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sichuan_pepper.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "halal-mookata-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/mookata-pan-illustration.webp",
      "imageAlt": "Painted mookata pan with sliced meat on its ridged dome and cabbage and mushroom in the surrounding broth",
      "imageCredit": "Original editorial illustration by Humble Halal, created with ChatGPT Images."
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-mookata.webp",
        "imageAlt": "Two surfaces, two checks. Dome, Moat and At the table.",
        "caption": "Which meats and marinades go on the hot metal? Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-mookata-order.webp",
        "imageAlt": "Before booking a mookata table. Fixed-price buffet, À la carte and Both formats.",
        "caption": "Ask about the sitting length, refills and leftover fees. Original editorial diagram by Humble Halal."
      }
    }
  },
  "aqiqah-singapore-guide": {
    "hero": {
      "image": "/blog/editorial/legacy/lamb.webp",
      "imageAlt": "A flock of sheep standing together in a fenced pasture",
      "imageCredit": "A flock photographed in Turkmenistan. Families can ask their aqiqah provider where its own arrangements take place. Photograph by Bayram A · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Turkmen_sheep.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-aqiqah.webp",
        "imageAlt": "Planning the aqiqah meal. Choose a date, Agree the arrangement and Plan the portions.",
        "caption": "The seventh day is customary; ask the family or an asatizah about timing. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-aqiqah-service.webp",
        "imageAlt": "What is included in the aqiqah quote?. Animal and service, Preparation and Delivery or distribution.",
        "caption": "Ask who carries out the sacrifice and where it happens. Original editorial diagram by Humble Halal."
      }
    }
  },
  "malay-wedding-cost-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/wedding.webp",
      "imageAlt": "Black-and-white photograph of a Singapore Malay Muslim wedding ceremony, with relatives seated beside the groom",
      "imageCredit": "A Singapore Malay Muslim wedding ceremony. The size of the reception and the services booked have a direct bearing on the budget. Photograph by Muhammad Ashiq · CC BY-SA 2.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Singaporean_Malay_Muslim_Wedding.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-wedding-budget.webp",
        "imageAlt": "How guest numbers change catering costs. 100 guests, 300 guests and 500 guests.",
        "caption": "At S$9–18 per guest, catering is S$900–1,800. Original editorial diagram by Humble Halal."
      }
    }
  },
  "what-is-halal-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/lau-pa-sat.webp",
      "imageAlt": "Food stalls and tables beneath the high roof at Lau Pa Sat, Singapore",
      "imageCredit": "Lau Pa Sat illustrates why a food centre needs stall-by-stall checks. Each vendor has its own identity. Photograph by kallerna · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lau_Pa_Sat_Singapore_1.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-certificate.webp",
        "imageAlt": "What a Singapore halal certificate covers. The business, The scope and The date.",
        "caption": "Read the named establishment or manufacturer. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-match.webp",
        "imageAlt": "Match a restaurant to its record. Trading name, Street and unit and Current record.",
        "caption": "Look for the operator's name if the shop name differs. Original editorial diagram by Humble Halal."
      },
      "6": {
        "image": "/blog/editorial/legacy/restaurant-halal-notice.webp",
        "imageAlt": "A notice about halal food displayed in a restaurant window",
        "caption": "A restaurant notice is a lead. Match the exact Singapore premises to a current MUIS record before describing an outlet as certified. Photograph by Emna Mizouni · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sign_for_Halal_food.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "how-to-check-muis-halal-certification": {
    "hero": {
      "image": "/blog/editorial/legacy/diagram-record-example.webp",
      "imageAlt": "Annotated MUIS entry for CRAVE at Jurong Point identifying its trading name, premises and certificate reference",
      "imageCredit": "The CRAVE entry at #B1-03, Jurong Point, illustrates how to identify the precise outlet. The record was checked on 6 December 2026. Original editorial diagram by Humble Halal.",
      "sourceUrl": "https://halal.muis.gov.sg/halal/establishments"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-lookup.webp",
        "imageAlt": "One postal code can return several outlets. Search the address, Open the result and Check the scope.",
        "caption": "Use the mall's postal code to find potential matches. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-schemes.webp",
        "imageAlt": "What exactly has been certified?. Eating establishment, Food preparation area and Product.",
        "caption": "A named restaurant, stall or retail food premises. Original editorial diagram by Humble Halal."
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-dateline.webp",
        "imageAlt": "A record worth checking again. On the day, After a relocation and At renewal.",
        "caption": "Capture the outlet name, address, scope and source. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-buffet-guide-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/buffet.webp",
      "imageAlt": "A service line of covered buffet dishes with chefs behind the counter",
      "imageCredit": "A shipboard buffet illustrates the full-service format. Certification at a Singapore buffet depends on the named operation. Photograph by Joe Ross from Lansing, Michigan · CC BY-SA 2.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hot_Buffet_line_aboard_Celebrity_Equinox.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/breakfastbuffet.webp",
        "imageAlt": "Fruit, pastries and other breakfast items arranged on a buffet counter",
        "caption": "A breakfast buffet has several stations; check the scope of the named restaurant’s certification. Photograph by Matt @ PEK from Taipei, Taiwan · CC BY-SA 2.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buffet_brekafast_(5078306699).jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-buffet-cost.webp",
        "imageAlt": "What changes the price of a buffet?. Adult diners, Children and seniors and Final bill.",
        "caption": "Use the rate for your actual sitting and day. Original editorial diagram by Humble Halal."
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-buffet-scope.webp",
        "imageAlt": "Where is the buffet food prepared?. Hotel restaurant, Separate stations and Catered event.",
        "caption": "Check the named restaurant and location within the hotel. Original editorial diagram by Humble Halal."
      }
    }
  },
  "best-halal-cafes-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/latte.webp",
      "imageAlt": "A winged tulip pattern formed in the foam on a freshly poured latte",
      "imageCredit": "Latte art gives a close look at milk texture. It does not establish the café’s food preparation arrangements. Photograph by Maxstein5 · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Latte_with_winged_tulip_art.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-cafe-claims.webp",
        "imageAlt": "How to read a café's halal claim. Official outlet record, Ownership statement and Menu description.",
        "caption": "Match the café and unit on the MUIS register. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/pancake.webp",
        "imageAlt": "A stack of thin golden crêpes on a platter",
        "caption": "Crêpes are one Western breakfast style. Toppings and fillings vary from café to café. Photograph by David Monniaux · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Crepes_dsc07085.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-cafe-menu.webp",
        "imageAlt": "Three brunch ingredients to ask about. Breakfast meats, Desserts and Griddle.",
        "caption": "Check what the sausage or bacon is made from and who supplies it. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-high-tea-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/tea.webp",
      "imageAlt": "A three-tier afternoon tea stand set out with teacups and plates",
      "imageCredit": "An afternoon-tea service shows the combination of small pastries, savouries and tea. Photograph by Peachyeung316 · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Afternoon_meal_in_Tiffin.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/scone.webp",
        "imageAlt": "Several scones cut open to reveal their crumb",
        "caption": "Scones can share a stand with desserts and savouries made with different fats, fillings and flavourings. Photograph by Dave souza · CC BY-SA 2.5. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Scone_varieties.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-teatier.webp",
        "imageAlt": "Reading an afternoon-tea stand. Sweet pastries, Scones and Savoury bites.",
        "caption": "The small cakes and tarts usually sit at the top. Original editorial diagram by Humble Halal."
      },
      "6": {
        "image": "/blog/editorial/legacy/savoury.webp",
        "imageAlt": "Finger sandwiches, a teapot and preserves on a set tea table",
        "caption": "Cucumber and cream cheese sandwiches at the Orangery at Kensington Palace, London. A hotel lounge in Singapore should be checked under its own kitchen or outlet. Photograph by Bit Boy from Los Angeles, California, USA · CC BY 2.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Flickr_bitboy_204619671--Cucumber_sandwiches_with_tea.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      }
    }
  },
  "halal-steamboat-hotpot-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/steamboat.webp",
      "imageAlt": "A shabu-shabu table with sliced ingredients surrounding the pot",
      "imageCredit": "Shabu-shabu illustrates the shared-pot dinner format. Ask about the broth and the utensils used for each ingredient. Photograph by jimg944 · CC BY 2.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shabu-shabu-01.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/peppercorn.webp",
        "imageAlt": "Open red-brown Sichuan pepper husks on a light background",
        "caption": "Sichuan pepper gives mala its numbing sensation. Chilli contributes a different kind of heat. Photograph by Matt K · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sichuan_pepper.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-hotpot-order.webp",
        "imageAlt": "Two ways to order a hotpot. Buffet, À la carte and Combined grill.",
        "caption": "Check the duration, minimum party size and premium-item charges. Original editorial diagram by Humble Halal."
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-hotpot-check.webp",
        "imageAlt": "From restaurant doorway to soup pot. Outlet, Broth and Shared table.",
        "caption": "Match the unit or stall on the current MUIS register. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-sushi-japanese-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/sushi.webp",
      "imageAlt": "Nigiri and maki arranged across a round sushi platter",
      "imageCredit": "A sushi selection shows how different preparations arrive together. Seasoned rice, sauces and fillings each merit attention. Photograph by chidorian from Japan · CC BY-SA 2.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sushi_platter.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/dashi.webp",
        "imageAlt": "Paper-thin shavings of dried bonito in a glass bowl",
        "caption": "Bonito flakes can form part of dashi. A finished broth or glaze can contain other seasonings as well. Photograph by Sakurai Midori · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Katsuobushi_02.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/teishoku.webp",
        "imageAlt": "Okowa rice and side dishes in a compartmented takeaway box",
        "caption": "A boxed rice meal at Takashimaya in Singapore illustrates one individual-portion format. Photograph by Banej · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Okowa_Bento_by_Yonehachi,_Takashimaya_Singapore.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "6": {
        "image": "/blog/editorial/legacy/wagash.webp",
        "imageAlt": "Four flower-shaped Japanese sweets on a narrow wooden board",
        "caption": "Wagashi vary by recipe; ask about the individual sweet and its preparation before ordering. Photograph by Douglas Perkins · CC0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wagashi_closeup_14.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
      }
    }
  },
  "halal-korean-food-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/stone-bowl-bibimbap.webp",
      "imageAlt": "Bibimbap with vegetables, mushrooms, egg yolk and sesame in a stone bowl",
      "imageCredit": "A stone bowl of bibimbap shows how several separately seasoned toppings come together in one dish. Photograph by abex · CC BY-SA 2.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Korean.food-Bibimbap-02.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/doenjang.webp",
        "imageAlt": "A Korean soybean-paste stew served bubbling in a dark earthenware pot",
        "caption": "Doenjang jjigae takes its flavour from soybean paste and stock. Ask what goes into the version served at your outlet. Photograph by Koralex90 · CC BY 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Doenjangjiggae.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/noodle.webp",
        "imageAlt": "Cooked translucent dangmyeon glass noodles gathered in a colander",
        "caption": "Dangmyeon is the noodle used in japchae. Ask which sauce and other ingredients are added at the restaurant. Photograph by 토리랑 · CC BY 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cooked_dangmyeon.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-korean-check.webp",
        "imageAlt": "A Korean restaurant at a food court. Find the counter, Locate the premises and Search and compare.",
        "caption": "Note the name on the stall sign. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-fine-dining-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/diagram-plating.webp",
      "imageAlt": "Annotated tasting plate with crayfish, green asparagus spears and a base of gazpacho",
      "imageCredit": "Crayfish, asparagus and gazpacho on a plate by Jacques Lameloise illustrate the composition of a tasting course. Photograph by Jacques Lameloise, edited by Arnaud 25 · CC BY-SA 3.0. Layout and annotations by Humble Halal. Adaptation licensed under CC BY-SA 3.0.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jacques_Lameloise,_escab%C3%A8che_d%27%C3%A9crevisses_sur_gaspacho_d%27asperge_et_cresson.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-fine-ingredients.webp",
        "imageAlt": "Questions for a tasting menu. Savoury reduction, Set dessert and Cheese course.",
        "caption": "Ask what liquid was used for the sauce. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/restaurant-table-setting.webp",
        "imageAlt": "A formal table laid with plates, glassware and multiple pieces of silver cutlery",
        "caption": "A historical European table setting illustrates formal service. Confirm the arrangements at your chosen Singapore restaurant. Photograph by Andreas Praefcke · Public domain. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Silbertafel_Reiss_3_rem.jpg",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-fine-check.webp",
        "imageAlt": "Before reserving a tasting menu. Venue, Menu and Booking.",
        "caption": "Check the restaurant's own premises and current scope. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-steak-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/ribeye.webp",
      "imageAlt": "A seared bone-in ribeye on a plain round plate",
      "imageCredit": "A ribeye photographed at Harris Ranch in California illustrates the cut and its browned grill marks. Photograph by Missvain · CC BY 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rib_eye_steak_from_Harris_Ranch_-_August_2023_-_Sarah_Stierch_01.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-steak-check.webp",
        "imageAlt": "Follow a steak beyond the butcher's label. Beef, Grill and Sauce.",
        "caption": "Establish the source of the cut. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/wagyu.webp",
        "imageAlt": "A group of black Tajima cattle standing together",
        "caption": "Tajima cattle in Japan. A breed designation and a restaurant’s halal certification answer different questions. Photograph by Japanexperterna.se · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tajimagyu2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-steak-sauce.webp",
        "imageAlt": "Three parts of a steak order to check. The cut, The pan or grill and The finish.",
        "caption": "Identify the meat and supplier. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-cakes-bakeries-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/cake.webp",
      "imageAlt": "A slice of layered Dobos cake with a caramel top",
      "imageCredit": "Dobos cake at Gerbeaud in Budapest has distinct sponge and filling layers. Ask a Singapore bakery which recipe and preparation site it uses. Photograph by Savannah Grandfather · CC BY 2.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dobos_cake_(Gerbeaud_Confectionery_Budapest_Hungary).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/pastry.webp",
        "imageAlt": "Unbaked puff pastry cut to expose parallel laminated layers",
        "caption": "Those thin layers are separated by fat. The choice of butter, shortening or another fat depends on the recipe. Photograph by Popo le Chien · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pate_feuilletee_2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/weddingcake.webp",
        "imageAlt": "A tall cone-shaped croquembouche assembled from small pastry puffs",
        "caption": "A croquembouche needs a stable base and careful transport. Confirm serving size and the collection or delivery arrangement. Photograph by Eric Baker · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Croquembouche_wedding_cake.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "6": {
        "image": "/blog/editorial/legacy/macaron.webp",
        "imageAlt": "Round, ridged Nancy macarons on a baking sheet",
        "caption": "French macarons from Nancy illustrate one specific style of bake. Verify the production site for the batch you order. Photograph by Shallowell · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Macaron_de_Nancy_-_IMG_2841.JPG",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "best-halal-breakfast-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/kaya.webp",
      "imageAlt": "A stack of golden kaya toast on a white plate",
      "imageCredit": "Kaya toast at Killiney Kopitiam in Sydney illustrates the breakfast dish. The Singapore stops in this guide are listed by their own addresses. Photograph by Pinklily08 · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kaya_toast_on_a_plate.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/arabstreet.webp",
        "imageAlt": "Shophouses lining a Kampong Glam street with Sultan Mosque visible beyond",
        "caption": "Kampong Glam neighbourhood context for an Arab Street breakfast. The café’s street number identifies the entrance. Photograph by Chainwit. · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Masjid_Sultan,_Singapore_(2023_June)_-_img_07.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/garden.webp",
        "imageAlt": "The edge of Symphony Lake and surrounding trees at Singapore Botanic Gardens",
        "caption": "Singapore Botanic Gardens is extensive. Use the Jacob Ballas Children’s Garden address when heading for Small Batch. Photograph by Velela · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Symphony_Lake,_Singapore_Botanic_Gardens_-_20041025.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      },
      "6": {
        "image": "/blog/editorial/legacy/waffle.webp",
        "imageAlt": "Two golden waffles stacked with sliced strawberries",
        "caption": "An illustrative waffle serving. For the Kandahar Street café, confirm that day’s breakfast service before visiting. Photograph by Parkerman & Christie from San Diego, USA · CC BY 2.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Waffles_with_Strawberries.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "8": {
        "image": "/blog/editorial/legacy/tanjong.webp",
        "imageAlt": "Rows of shophouses along Tanjong Pagar Road with tall buildings behind",
        "caption": "The Tanjong Pagar neighbourhood around Tras Street. The Tree Café entry gives the mall and unit for the stop. Photograph by Deoma12 · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shophouses_along_Tanjong_Pagar_Road.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "10": {
        "image": "/blog/editorial/legacy/fika.webp",
        "imageAlt": "A coiled Swedish cinnamon bun topped with pearl sugar",
        "caption": "A cinnamon bun photographed in Stockholm illustrates the Swedish fika tradition. Check the Singapore bistro’s own menu. Photograph by Kritzolina · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cinnamon_roll_in_Stockholm.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    }
  },
  "is-it-halal-how-to-tell-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/diagram-foodlabel.webp",
      "imageAlt": "Illustrated food packet with callouts for the product, ingredients and manufacturer",
      "imageCredit": "Use the exact variety, ingredient list and manufacturer when checking a packaged product. Original editorial diagram by Humble Halal."
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-label-e.webp",
        "imageAlt": "When an ingredient number is not enough. E471, E920 and Gelatine.",
        "caption": "Mono- and diglycerides can have different sources. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-food-tracks.webp",
        "imageAlt": "Eating out or buying a packet?. Restaurant meal, Packaged food and Imported product.",
        "caption": "Match the named outlet and its exact premises. Original editorial diagram by Humble Halal."
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-evidence.webp",
        "imageAlt": "When a product's status is unclear. Keep the details, Check the scope and Ask the maker.",
        "caption": "Record the exact product and manufacturer. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-food-bugis-arab-street": {
    "hero": {
      "image": "/blog/editorial/legacy/kampong.webp",
      "imageAlt": "Aerial view of Kampong Glam with its red roofs, street grid and Sultan Mosque",
      "imageCredit": "Kampong Glam from above. Individual restaurants occupy separate shophouses and mall units within the district. Photograph by Robert Sim · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kampong_Glam_aerial_shot_-_20250628_-_RSKY.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/zam-zam-murtabak.webp",
        "imageAlt": "A rectangular murtabak served with curry, sliced cucumber and iced tea at Singapore Zam Zam",
        "caption": "Murtabak at Singapore Zam Zam on North Bridge Road. The photograph documents the dish at this restaurant on the photographer’s visit. Photograph by Orderinchaos · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Singapore_Zam_Zam_-_Murtabak_and_iced_tea.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/sultan.webp",
        "imageAlt": "Sultan Mosque’s golden dome visible beyond a row of Kampong Glam shophouses",
        "caption": "Sultan Mosque is a landmark in the Kampong Glam district; check the mosque’s own visitor arrangements. Photograph by Chainwit. · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Masjid_Sultan,_Singapore_(2023_June)_-_img_07.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-bugis-path.webp",
        "imageAlt": "Where a Bugis outlet check begins. Street name, Shop unit and Official record.",
        "caption": "Arab Street and the surrounding lanes have separate addresses. Original editorial diagram by Humble Halal."
      }
    }
  },
  "halal-catering-singapore-guide": {
    "hero": {
      "image": "/blog/editorial/legacy/picnic-bento.webp",
      "imageAlt": "A two-tier wooden bento box resting on its open wrapping cloth outdoors",
      "imageCredit": "A homemade bento packed in a furoshiki cloth illustrates individual portions. For a catered order, confirm the supplying kitchen. Photograph by Kraig Donald (uploaded by Kunchan on English Wikipedia) · CC BY-SA 3.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Home_made_Bento.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-service-styles.webp",
        "imageAlt": "How the catering setup changes the order. Full buffet, Mini-buffet and Individual bento.",
        "caption": "Ask about setup time, serving equipment and collection. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-catering-cost.webp",
        "imageAlt": "From price per head to the catered total. Meals, Extras and Final quote.",
        "caption": "Multiply the confirmed headcount by the per-person rate. Original editorial diagram by Humble Halal."
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-quote.webp",
        "imageAlt": "The catering booking sequence. Before the deposit, Before the cutoff and On delivery.",
        "caption": "Identify the preparation kitchen and check its certification. Original editorial diagram by Humble Halal."
      }
    }
  },
  "ramadan-singapore-2026-guide": {
    "hero": {
      "image": "/blog/editorial/legacy/bazaar.webp",
      "imageAlt": "A seller at a fried-snack stall beneath warm lights during Ramadan in Singapore",
      "imageCredit": "A Ramadan stall in Singapore. Stalls and operators can change from one bazaar edition to the next. Photograph by Astrozaid · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fried_snacks_seller.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/diagram-bazaar.webp",
        "imageAlt": "Checking a stall at a Ramadan bazaar. Event, Vendor and Scope.",
        "caption": "Identify the current bazaar and its dates. Original editorial diagram by Humble Halal."
      },
      "4": {
        "image": "/blog/editorial/legacy/dates.webp",
        "imageAlt": "Clusters of reddish-brown dates hanging below the fronds of a date palm",
        "caption": "Dates grow in clusters beneath the palm fronds and can be packed in advance for meals during Ramadan. Photograph by Nepenthes · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dates005.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      "6": {
        "image": "/blog/editorial/legacy/ketupat.webp",
        "imageAlt": "Ketupat rice parcels in woven palm-leaf pouches, with one parcel opened",
        "caption": "Ketupat is steamed in a woven leaf casing and appears on many Hari Raya tables. Photograph by Meutia Chaerani · CC BY-SA 3.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ketupat2.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    }
  },
  "halal-dim-sum-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/dimsum.webp",
      "imageAlt": "Steamed prawn dumplings arranged in a bamboo basket",
      "imageCredit": "These prawn dumplings illustrate one dim sum style. Check the stock, fat, seasoning and preparation at the outlet. Photograph by Maksym Kozlenko · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Steamed_prawn_dumplings.jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/steamer.webp",
        "imageAlt": "A round bamboo steamer with a tightly woven lid",
        "caption": "A bamboo basket shows the cooking method. The ingredients in the fillings and the kitchen’s preparation still need checking. Photograph by D-Kuru · CC BY-SA 4.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bamboo_steamer-top_oblique-fs_PNr%C2%B00727.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/yumcha.webp",
        "imageAlt": "Diners sharing tables in a busy Cantonese dim sum hall",
        "caption": "A Hong Kong yum cha dining room illustrates the shared-table style of a dim sum meal. Photograph by Infomofo · CC BY-SA 2.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yumcha_Dining.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-dim-check.webp",
        "imageAlt": "Dim sum questions by preparation. Dumpling filling, Pastry and Stock and sauces.",
        "caption": "Ask about the meat, prawn mixture and cooking wine. Original editorial diagram by Humble Halal."
      }
    }
  },
  "muslim-owned-businesses-singapore": {
    "hero": {
      "image": "/blog/editorial/legacy/trusmi-batik.webp",
      "imageAlt": "Folded batik fabrics in many colours and repeat patterns displayed in a textile shop",
      "imageCredit": "Batik at Trusmi in Cirebon, Indonesia, illustrates one textile tradition. Singapore businesses should be identified from their own public information. Photograph by Fpangestuphotographer · CC BY-SA 4.0. Resized and converted to WebP.",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Batik_Trusmi_Cirebon_(23).jpg",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "sections": {
      "2": {
        "image": "/blog/editorial/legacy/baju-melayu-brunei.webp",
        "imageAlt": "A group wearing baju Melayu in different colours with woven samping at the waist",
        "caption": "Baju Melayu worn in Brunei illustrates the tailoring and textile services a shopper may seek locally. Photograph by CuLeX- · CC BY 2.0. Resized and converted to WebP.",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Baju_Melayu.jpg",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
      },
      "4": {
        "image": "/blog/editorial/legacy/diagram-business.webp",
        "imageAlt": "Questions before booking a service. What is included?, Where will it happen? and What if plans change?.",
        "caption": "Ask for the service, materials and price in writing. Original editorial diagram by Humble Halal."
      },
      "6": {
        "image": "/blog/editorial/legacy/diagram-ownership.webp",
        "imageAlt": "Evidence for a business profile. Ownership, Service and Food certification.",
        "caption": "Attribute the operator's public statement and date it. Original editorial diagram by Humble Halal."
      }
    }
  }
};
