/* =====================================================================
   ZEN GARDEN — data (menu, signatures, testimonials)
   Prices in BDT (Taka). window.ZG namespace.
   ===================================================================== */
window.ZG = (function () {

  /* ---- Signature menu (homepage tabs) ---- */
  const signature = {
    "Appetizers": [
      { name: "Fried Wonton", desc: "Golden crisp wontons, 8 pieces with sweet chilli dip.", price: 250, icon: "appetizer", img: "assets/img/menu/sig/fried-wonton.jpg" },
      { name: "Chicken Finger", desc: "Crunchy breaded chicken strips, 8 pieces.", price: 320, icon: "appetizer", img: "assets/img/menu/sig/chicken-finger.jpg" },
      { name: "Prawn on Toast", desc: "Sesame prawn toast, 8 pieces, crisp and savoury.", price: 350, icon: "seafood", img: "assets/img/menu/sig/prawn-toast.jpg" },
      { name: "Fried Chicken Ball", desc: "Juicy chicken balls fried to perfection, 8 pieces.", price: 360, icon: "appetizer", img: "assets/img/menu/sig/chicken-ball.jpg" }
    ],
    "Main Course": [
      { name: "Chicken Steak", desc: "Grilled chicken steak with sauce and sides.", price: 400, icon: "steak", img: "assets/img/menu/sig/chicken-steak.jpg" },
      { name: "Sirloin Steak", desc: "Premium sirloin, chargrilled to your liking.", price: 1300, icon: "steak", img: "assets/img/menu/sig/sirloin-steak.jpg" },
      { name: "Grilled Pomfret", desc: "Whole pomfret grilled American style.", price: 500, icon: "seafood", img: "assets/img/menu/sig/grilled-pomfret.jpg" },
      { name: "American Chopsuey", desc: "Crispy noodles in tangy sweet-sour sauce.", price: 300, icon: "noodle", img: "assets/img/menu/sig/american-chopsuey.jpg" }
    ],
    "BBQ": [
      { name: "Chicken Reshmi Kebab", desc: "Silky, mildly spiced char-grilled kebab.", price: 395, icon: "kebab", img: "assets/img/menu/sig/reshmi-kebab.jpg" },
      { name: "Tandoori Chicken (Full)", desc: "Clay-oven roasted, marinated overnight.", price: 949, icon: "kebab", img: "assets/img/menu/sig/tandoori-chicken.jpg" },
      { name: "Beef Seekh Kebab", desc: "Minced beef skewers, 2 sticks, smoky spices.", price: 450, icon: "kebab", img: "assets/img/menu/sig/beef-seekh-kebab.jpg" },
      { name: "Chicken Tikka", desc: "Classic tandoori tikka, tender and charred.", price: 275, icon: "kebab", img: "assets/img/menu/sig/chicken-tikka.jpg" }
    ],
    "Sea Food": [
      { name: "Prawn Malai Curry", desc: "Prawns simmered in creamy coconut gravy.", price: 450, icon: "seafood", img: "assets/img/menu/sig/prawn-malai-curry.jpg" },
      { name: "Hilsa Mustard", desc: "Padma hilsa in traditional mustard sauce.", price: 400, icon: "seafood", img: "assets/img/menu/sig/hilsa-mustard.jpg" },
      { name: "Rupchanda Fry", desc: "Whole pomfret, crisp fried with spices.", price: 380, icon: "seafood", img: "assets/img/menu/sig/rupchanda-fry.jpg" },
      { name: "Garlic Prawn Dry", desc: "Wok-tossed prawns with roasted garlic.", price: 395, icon: "seafood", img: "assets/img/menu/sig/garlic-prawn-dry.jpg" }
    ],
    "Desserts": [
      { name: "Shahi Tukra", desc: "Royal saffron bread pudding, rich and sweet.", price: 100, icon: "dessert", img: "assets/img/menu/sig/shahi-tukra.jpg" },
      { name: "Faluda", desc: "Layered rose falooda with ice-cream & jelly.", price: 180, icon: "dessert", img: "assets/img/menu/sig/faluda.jpg" },
      { name: "Cream Caramel", desc: "Silky baked custard with caramel glaze.", price: 100, icon: "dessert", img: "assets/img/menu/sig/cream-caramel.jpg" },
      { name: "Firni", desc: "Slow-cooked rice pudding, cardamom scented.", price: 60, icon: "dessert", img: "assets/img/menu/sig/firni.jpg" }
    ],
    "Beverages": [
      { name: "Cold Coffee (Blended)", desc: "Thick blended iced coffee, house favourite.", price: 180, icon: "drink", img: "assets/img/menu/sig/cold-coffee.jpg" },
      { name: "Fresh Apple Juice", desc: "Cold-pressed apple, no added sugar.", price: 210, icon: "drink", img: "assets/img/menu/sig/apple-juice.jpg" },
      { name: "Lassi", desc: "Chilled sweet yoghurt drink.", price: 120, icon: "drink", img: "assets/img/menu/sig/lassi.jpg" },
      { name: "Mango Milkshake", desc: "Creamy shake in chocolate, vanilla, mango.", price: 200, icon: "drink", img: "assets/img/menu/sig/mango-milkshake.jpg" }
    ]
  };

  /* ---- Testimonials ---- */
  const testimonials = [
    { stars: 5, text: "The rooftop ambience is absolutely breathtaking. Nature and fine dining in one place.", name: "Google User" },
    { stars: 5, text: "Food quality is excellent and the environment is so peaceful. A must-visit in Kushtia.", name: "Mizanur Rahman" },
    { stars: 5, text: "Perfect place for family dinner and special occasions. Warm, elegant service.", name: "Tania Islam" },
    { stars: 5, text: "One of the best rooftop restaurants in Kushtia. The garden setting is unmatched.", name: "Arif Hossain" }
  ];

  /* ---- Full menu (all 19 sections) ---- */
  const P = (name, price) => ({ name, price });
  const fullMenu = [
    { n: 1,  title: "Breakfast", icon: "breakfast", groups: [
      { sub: "Main Dish", items: [
        P("Parata (2 pcs)", 60), P("Plain Roti (2 pcs)", 40), P("Khichuri", 80), P("Khichuri (Chinigura)", 100),
        P("Chicken Bhuna (Farm)", 150), P("Mixed Vegetable", 120), P("Butter Dal Bhuna", 50), P("Laccha Shemai", 50),
        P("Shujiir Halua", 60), P("Begun Vaji (2 pcs)", 60), P("Egg Omelette", 80), P("Egg Poach", 50),
        P("Egg Boiled", 50), P("Butter Chicken", 300), P("Kolija Bhuna (Beef/Mutton)", "300 / 350"), P("Buffet Breakfast", 400)
      ]}
    ]},
    { n: 2,  title: "Pizza & Pasta", icon: "pizza", groups: [
      { sub: "Pizza  (Small / Medium / Large)", items: [
        P("BBQ Temptation", "700 / 1050 / 1550"), P("Beef Lovers", "790 / 1180 / 1680"), P("Tropical Chicken", "700 / 1050 / 1550"),
        P("Chicken Exotica", "700 / 1050 / 1550"), P("Chicken Supreme", "790 / 1180 / 1680"), P("Cheese Lovers", "700 / 1050 / 1550"),
        P("Veggie Lover", "690 / 890 / 1290")
      ]},
      { sub: "Pasta", items: [
        P("Vegetable & Egg Pasta", 300), P("Chicken Pasta", 350), P("Prawn Pasta", 420), P("Oven Baked Pasta", 380),
        P("White Sauce Pasta", 350), P("Cream & Spice Pasta", 370), P("Cheesy Panic Pasta", 390), P("Mixed Pasta with Sauce", 450),
        P("Spaghetti Bolognese", 520)
      ]}
    ]},
    { n: 3,  title: "Chinese & Thai — Soup & Rice", icon: "noodle", groups: [
      { sub: "Soup (1:3)", items: [
        P("Desha Special Thai Soup", 400), P("Chicken Corn Soup", 300), P("Thai Soup", 360), P("Thai Clear Soup", 360),
        P("Hot & Sour Soup", 300), P("Chicken Vegetable Soup", 280), P("Noodle Soup", 300), P("Mixed Vegetable Soup", 250), P("Tom Yum Soup", 400)
      ]},
      { sub: "Rice (1:3)", items: [
        P("Desha Special Fried Rice", 400), P("Chicken Fried Rice", 320), P("Prawn Fried Rice", 350), P("Egg Fried Rice", 250),
        P("Beef Fried Rice", 350), P("Mixed Fried Rice", 380), P("Masala Fried Rice", 300), P("Schezwan Fried Rice", 330)
      ]}
    ]},
    { n: 4,  title: "Continental", icon: "steak", groups: [
      { sub: "Main Course", items: [
        P("Grilled Whole Pomfret", 500), P("Grilled Chicken American Style", 450), P("American Chopsuey", 300), P("Chicken Steak", 400),
        P("Sirloin Steak", 1300), P("Rib-Eye Steak", 1300), P("T-Bone Steak", 1600), P("Pepper Steak", 1200),
        P("Lamb Chop (3 pcs)", 850), P("Lamb Chop (6 pcs)", 1550)
      ]},
      { sub: "English Soup (1:1)", items: [
        P("Cream of Vegetable Soup", 120), P("Cream of Chicken Soup", 150), P("Tomato Soup", 160), P("Lentil Soup", 130), P("Cream of Mushroom Soup", 200)
      ]}
    ]},
    { n: 5,  title: "Tandoori & Kebab", icon: "kebab", groups: [
      { sub: "Kebabs", items: [
        P("Chicken Tikka", 275), P("Chicken Boti Kebab", 350), P("Chicken Reshmi Kebab", 395), P("Chicken Afghani Kebab", 395),
        P("Chicken Hariyali Kebab", 395), P("Tandoori Chicken (Quarter)", 250), P("Tandoori Chicken (Full)", 949),
        P("Beef Seekh Kebab (2 sticks)", 450), P("Beef Boti Kebab (2 sticks)", 425), P("Beef Bihari Kebab (2 sticks)", 425),
        P("Mutton Boti Kebab (2 sticks)", 495), P("Mutton Seekh Kebab (2 sticks)", 525), P("Fish Kebab", 350),
        P("Whole Fish BBQ", 1550), P("Kebab Platter (1/2 / 1/4)", "1600 / 3000")
      ]}
    ]},
    { n: 6,  title: "Beverage", icon: "drink", groups: [
      { sub: "Juices & Drinks", items: [
        P("Apple Juice", 210), P("Orange Juice", 210), P("Malta Juice", 120), P("Grape Juice", 230), P("Papaya Juice", 180),
        P("Pineapple Juice", 180), P("Water Melon Juice", 180), P("Mango Juice", 180), P("Lemonade", 150), P("Pink Lemonade", 180),
        P("Lassi", 120), P("Borhani", 60), P("Green Tea", 50), P("Black Coffee", 120), P("Cold Coffee (Blended)", 180),
        P("Iced Coffee", 180), P("Milkshake (Choc / Vanilla / Straw / Mango)", 200), P("Soft Drinks (Bottle)", "MRP"),
        P("Soft Drinks (Can)", "MRP"), P("Mineral Water", "MRP")
      ]}
    ]},
    { n: 7,  title: "Chinese & Thai — Appetizer & Salad", icon: "appetizer", groups: [
      { sub: "Appetizer (1:3)", items: [
        P("Fried Wonton (8 pcs)", 250), P("Prawn on Toast (8 pcs)", 350), P("Fried Prawn (8 pcs)", 350), P("Fried Chicken Ball (8 pcs)", 360),
        P("Fried Prawn Ball (8 pcs)", 320), P("Chicken Finger (8 pcs)", 320), P("Fish Finger (8 pcs)", 320)
      ]},
      { sub: "Salad", items: [
        P("Chicken Pineapple Salad", 300), P("Mixed Salad", 100), P("Coleslaw Salad", 150), P("Chicken Cashew Nut Salad", 375),
        P("Apple Salad", 180), P("Green Salad", 100), P("Red Bean & Tuna Salad", 500), P("Garden Vegetable Salad", 150)
      ]}
    ]},
    { n: 8,  title: "Fastfood & Snacks", icon: "burger", groups: [
      { sub: "Snacks", items: [
        P("French Fry", 150), P("Chicken Samosa", 50), P("Vegetable Samosa", 30), P("Vegetable Sandwich", 100),
        P("Chicken Sandwich", 150), P("Classic Chicken Burger", 250), P("Classic Beef Burger", 300), P("Chicken Fry (4 / 8 pcs)", "200 / 380"),
        P("Club Sandwich", 220), P("Toast Butter", 70), P("Vegetable Pakora (8 pcs)", 140), P("Chicken Cutlet", 300),
        P("Steamed Chicken Momo", 150), P("Fried Chicken Momo", 180), P("Kolija Singara", 50), P("Vegetable Singara (1 pc)", 20)
      ]}
    ]},
    { n: 9,  title: "Chinese & Thai — Chicken & Beef", icon: "noodle", groups: [
      { sub: "Chicken Item", items: [
        P("Special Fried Chicken (8 pcs)", 400), P("Chicken Fry (8 pcs)", 360), P("Chicken Jhal Fry", 385), P("Chicken Chilli Dry", 350),
        P("Chicken Onion", 350), P("Chicken Chilli Onion", 350), P("Chicken Sizzling", 400), P("Schezwan Chicken", 350), P("Chicken Masala", 350)
      ]},
      { sub: "Beef Item", items: [
        P("Beef Chilli Dry", 400), P("Beef Chilli Onion", 400), P("Beef Sizzling", 450), P("Beef Masala", 420), P("Beef Jhal Fry", 420)
      ]}
    ]},
    { n: 10, title: "Bangla — Beef, Mutton & Chicken", icon: "curry", groups: [
      { sub: "Beef", items: [ P("Beef Bhuna", 350), P("Beef Kalo Bhuna", 400), P("Beef Curry", 350) ]},
      { sub: "Mutton", items: [
        P("Mutton Bhuna (2/16)", 300), P("Mutton Bhuna (2/12)", 380), P("Mutton with Mugdal", 350), P("Mutton Paya Soup", 520),
        P("Mutton Bhuna (1/10)", 240), P("Mutton Curry (2/16)", 300), P("Mutton Curry (2/12)", 380)
      ]},
      { sub: "Chicken", items: [
        P("Chicken Roast", 200), P("Chicken Korma (Farm)", 200), P("Chicken Korma (Shonali)", 250), P("Chicken Bhuna (Deshi)", 300),
        P("Chicken Bhuna (Farm)", 150), P("Chicken Jhal Fry", 180), P("Chicken Bhuna (Sonali)", 200), P("Chicken Ala King", 550)
      ]}
    ]},
    { n: 11, title: "Indian — Biryani", icon: "biryani", groups: [
      { sub: "Mutton Biryani", items: [
        P("Kacchi Biryani (Royal Basmati)", 480), P("Kacchi Biryani (Chinigura)", 440), P("Hyderabadi Biryani", 440), P("Mutton Tehari", 400)
      ]},
      { sub: "Beef Biryani", items: [
        P("Kacchi Biryani (Royal Basmati)", 390), P("Kacchi Biryani (Chinigura)", 350), P("Beef Tehari", 330)
      ]},
      { sub: "Chicken Biryani", items: [
        P("Chicken Biryani (Royal Basmati)", 280), P("Chicken Biryani (Chinigura)", 250), P("Chicken Tandoori Biryani", 300)
      ]}
    ]},
    { n: 12, title: "Indian — Veggies, Curries & Dal", icon: "curry", groups: [
      { sub: "Curries & Dal", items: [
        P("Butter Chicken", 300), P("Chicken Tikka Masala", 300), P("Mutton Rogan Josh (2 pcs)", 480), P("Prawn Malai Curry", 450),
        P("Fish Butter Masala", 400), P("Vegetable Curry", 200), P("Vegetable Dopiazza", 220), P("Aloo Matar Paneer", 250),
        P("Aloo Gobi", 220), P("Matar Paneer", 220), P("Palak Paneer", 220), P("Aloo Dam", 200), P("Dal Tadka", 180),
        P("Butter Dal", 150), P("Dal Makhani", 250), P("Vegetable Kofta", 120), P("Vegetable Nobo", 150), P("Vegetable Malai Curry", 250),
        P("Fulkopi Vaji (2 pcs)", 100), P("Mishity Kumra Vaji (4 pcs)", 100)
      ]}
    ]},
    { n: 13, title: "Bangla — Egg & Dal", icon: "curry", groups: [
      { sub: "Egg", items: [
        P("Egg Omelette", 50), P("Egg Bhuna (2 pcs)", 120), P("Egg with Aloo Curry (2 pcs)", 150), P("Egg Korma (2 pcs)", 150)
      ]},
      { sub: "Dal", items: [
        P("Butter Dal", 80), P("Dal", 60), P("Mug Dal", 60), P("Mash Kalay Dal", 60), P("Egg with Dal", 120), P("Muri Ghonto", 200)
      ]}
    ]},
    { n: 14, title: "Bangla — Fish", icon: "seafood", groups: [
      { sub: "Fish", items: [
        P("Small Pabda Chorchori", 200), P("Small Tinkata Chorchori", 200), P("Small Bashpata Chorchori", 200), P("Small Piyeli Chorchori", 200),
        P("Bele Bhuna", 200), P("Tangra Bhuna", 200), P("Kachki Chorchori", 200), P("Hilsa Fry", 350), P("Hilsa Mustard / Bhuna", 400),
        P("Shing Dopiazza", 250), P("Ayer Dopiazza", 330), P("Ayer Bhuna", 330), P("Ruhi Fry / Bhuna / Dopiazza", 220),
        P("Katol Bhuna / Dopiazza", 250), P("Lobster Bhuna (1/10)", 450), P("Prawn Bhuna (1/10)", 250), P("Rupchanda Fry / Bhuna", 380),
        P("Boal Bhuna", 300), P("Prawn Malai Curry", 300), P("Prawn Dopiazza", 300)
      ]}
    ]},
    { n: 15, title: "Dessert", icon: "dessert", groups: [
      { sub: "Sweets", items: [
        P("Bread Butter Pudding", 80), P("Shahi Tukra", 100), P("Cream Caramel", 100), P("Mixed Ice-Cream", 100),
        P("Fruit Cocktail with Ice-Cream", 170), P("Fruit Platter", 200), P("Faluda", 180), P("Yogurt Cup", 50),
        P("Yogurt Khora", 60), P("Firni", 60), P("Jorda", 80), P("Sweet / Sondesh", 80)
      ]}
    ]},
    { n: 16, title: "Tandoori & Kebab — Rice / Roti", icon: "bread", groups: [
      { sub: "Breads & Rice", items: [
        P("Garlic Naan", 80), P("Plain Naan", 70), P("Cheese Naan", 90), P("Butter Naan", 80), P("Oil-Free Parata", 70),
        P("Aloo Parata", 100), P("Laccha Parata", 60), P("Chapati", 40), P("Jeera Rice", 120)
      ]}
    ]},
    { n: 17, title: "Bangla — Rice & Vegetable", icon: "bread", groups: [
      { sub: "Rice", items: [
        P("Plain Pulao", 100), P("Plain Rice", 60), P("Royal Basmati Rice", 120), P("Chinigura Rice", 80)
      ]},
      { sub: "Vegetable & Bhorta (1:1)", items: [
        P("Shak Vaji", 80), P("Mixed Vegetable", 80), P("Vegetable Bhorta", 30), P("Egg Bhorta", 50), P("Taki / Chingri Bhorta", 100),
        P("Korola Vaji with Chingri", 200), P("Crispy Korola Vaji", 150), P("Papaya Vaji", 120), P("Lau with Chingri", 200), P("Chef's Choice Bhorta", 150)
      ]}
    ]},
    { n: 18, title: "Chinese & Thai — Vegetable & Chowmein", icon: "noodle", groups: [
      { sub: "Vegetable Item", items: [
        P("Desha Special Vegetable", 350), P("Chicken Vegetable", 300), P("Mixed Vegetable", 300), P("Sauteed Vegetable", 250), P("Roasted Garlic & Potato", 350)
      ]},
      { sub: "Chowmein & Noodles (1:3)", items: [
        P("Desha Special Chowmein", 400), P("Thai Noodles", 360), P("Chicken Chowmein", 350), P("Vegetable Chowmein", 300), P("Prawn Chowmein", 450)
      ]}
    ]},
    { n: 19, title: "Chinese & Thai — Mutton & Fish", icon: "seafood", groups: [
      { sub: "Mutton Item", items: [
        P("Mutton Sizzling", 510), P("Mutton Masala", 450), P("Mutton Jhal Fry", 450)
      ]},
      { sub: "Fish Item", items: [
        P("Fish Chili Onion", 300), P("Fish Ginger Mushroom", 320), P("Garlic Prawn Dry", 395), P("Pan Fry Fish (Lemon Butter Sauce)", 550),
        P("Fish Masala", 350), P("Prawn Masala", 360), P("Prawn Sizzling", 600), P("Sweet & Sour Prawn", 360), P("Whole Steamed Fish (1/4)", 1600)
      ]}
    ]}
  ];

  return { signature, testimonials, fullMenu };
})();
