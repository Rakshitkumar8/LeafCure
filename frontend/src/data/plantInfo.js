const plantInfo = {
  neem: {
    commonName: 'Neem',
    scientificName: 'Azadirachta indica',
    keywords: ['neem', 'azadirachta', 'indica'],
    description: `Neem is a powerful medicinal plant known for its antibacterial, antifungal, antiviral, and blood-purifying properties. Used in Ayurvedic medicine for skin diseases, diabetes, liver function, and boosting immunity.`,
    uses: [
      'Used in skincare for acne and infections',
      'Helps control blood sugar levels',
      'Supports liver health',
      'Acts as a natural pesticide',
    ],
    video: 'https://www.youtube.com/embed/ZCq0ZVRWCPQ'
  },
aloevera: {
  commonName: 'Aloe Vera',
  scientificName: 'Aloe barbadensis miller',
  keywords: ['aloe', 'aloevera', 'barbadensis', 'miller'],
  description: `Aloe Vera is a succulent plant widely known for its medicinal and skin care properties. It is rich in vitamins, enzymes, and amino acids, offering soothing, moisturizing, and healing effects.`,
  uses: [
    'Soothes sunburn and skin irritations',
    'Improves digestive health',
    'Promotes wound healing',
    'Hydrates and nourishes the skin',
  ],
  video: 'https://www.youtube.com/embed/4fVsj2oERcU'
},
amla: {
  commonName: 'Amla',
  scientificName: 'Phyllanthus emblica',
  keywords: ['amla', 'indian gooseberry', 'phyllanthus', 'emblica'],
  description: `Amla, also known as Indian Gooseberry, is a nutrient-rich fruit used extensively in Ayurvedic medicine. It is a powerful antioxidant and immunity booster, known for its high Vitamin C content.`,
  uses: [
    'Boosts immunity and metabolism',
    'Improves skin and hair health',
    'Supports digestion and detoxification',
    'Helps manage blood sugar levels',
  ],
  video: 'https://www.youtube.com/embed/HPLJyKCJWUg'
},
giloy: {
  commonName: 'Amruthaballi (Giloy)',
  scientificName: 'Tinospora cordifolia',
  keywords: ['giloy', 'amruthaballi', 'tinospora', 'cordifolia'],
  description: `Giloy, also known as Amruthaballi in Kannada, is a highly valued herb in Ayurvedic medicine. It is known for its immune-boosting, anti-inflammatory, and anti-pyretic (fever-reducing) properties.`,
  uses: [
    'Boosts immunity and vitality',
    'Reduces chronic fever and inflammation',
    'Supports liver health and detoxification',
    'Helpful in managing diabetes and respiratory issues',
  ],
  video: 'https://www.youtube.com/embed/0fumAVGxBRQ'
},
peepal: {
  commonName: 'Peepal Tree (Arali)',
  scientificName: 'Ficus religiosa',
  keywords: ['peepal tree', 'arali', 'ficus', 'religiosa'],
  description: `The Peepal tree, also known as Arali in Kannada, holds sacred and medicinal significance. It is known for purifying the air and its bark, leaves, and roots are used in various traditional remedies.`,
  uses: [
    'Improves respiratory health and treats asthma',
    'Used in treating skin diseases and infections',
    'Helps manage diabetes and digestive disorders',
    'Considered sacred and used in spiritual practices',
  ],
  video: 'https://www.youtube.com/embed/DHrFvkXR3G8'
},
asthmaPlant: {
  commonName: 'Asthma Plant',
  scientificName: 'Euphorbia hirta',
  keywords: ['asthma plant','Asthmaplant', 'euphorbia', 'hirta'],
  description: `Asthma Plant is widely used in traditional medicine for respiratory ailments. It helps in relieving asthma symptoms, cough, and bronchitis through its anti-inflammatory and bronchodilator properties.`,
  uses: [
    'Relieves asthma and respiratory problems',
    'Treats cough and bronchitis',
    'Acts as an anti-inflammatory agent',
    'Used for wound healing and digestive issues',
  ],
  video: 'https://www.youtube.com/embed/QIyb6Kk9Y80'
},
balloonVine: {
  commonName: 'Balloon Vine',
  scientificName: 'Cardiospermum halicacabum',
  keywords: ['balloonvine', 'cardiospermum', 'halicacabum', 'love in a puff'],
  description: `Balloon Vine is known for its effectiveness in treating joint pains and skin conditions. It has anti-inflammatory, analgesic, and anti-rheumatic properties and is widely used in traditional medicine.`,
  uses: [
    'Relieves joint pain and arthritis',
    'Used in treatment of eczema and other skin problems',
    'Promotes hair health and reduces dandruff',
    'Possesses anti-inflammatory and analgesic effects',
  ],
  video: 'https://www.youtube.com/embed/sNVhPe2Jxl0'
},
bambooLeaf: {
  commonName: 'Bamboo Leaf',
  scientificName: 'Bambusa vulgaris',
  keywords: ['bamboo', 'bamboo-leaf', 'bambusa', 'vulgaris'],
  description: `Bamboo leaves are valued in traditional medicine for their antioxidant, detoxifying, and anti-inflammatory properties. They are often used to boost immunity, support respiratory health, and improve skin and hair conditions.`,
  uses: [
    'Acts as a natural detoxifier',
    'Supports respiratory and lung health',
    'Promotes hair growth and skin clarity',
    'Rich in antioxidants that help boost immunity',
  ],
  video: 'https://www.youtube.com/embed/0snFSTOOpGE'
},

// =========================================================================================================================
beans: {
  commonName: 'Beans',
  scientificName: 'Phaseolus vulgaris',
  keywords: ['beans','Runner-bean', 'bean', 'phaseolus', 'vulgaris', 'green beans'],
  description: `Beans are nutritious legumes commonly used in cooking and traditional remedies. They are rich in protein, fiber, and essential vitamins, and are known for supporting heart health and digestion.`,
  uses: [
    'Excellent plant-based protein source',
    'Helps regulate blood sugar levels',
    'Supports heart health by lowering cholesterol',
    'Promotes digestive health due to high fiber content',
  ],
  video: 'https://www.youtube.com/embed/tjmvfoI9QZ8'
},
betel: {
  commonName: 'Betel',
  scientificName: 'Piper betle',
  keywords: ['betel', 'paan', 'piper betle', 'betel-leaf'],
  description: `Betel, also known as Paan, is a medicinal leaf widely used in traditional practices for its stimulant, digestive, and antimicrobial properties. It is often chewed after meals and used in Ayurvedic medicine.`,
  uses: [
    'Aids in digestion and relieves constipation',
    'Acts as a mouth freshener and antimicrobial',
    'Used in traditional medicine for wounds and skin infections',
    'May help relieve respiratory issues like cough and cold',
  ],
  video: 'https://www.youtube.com/embed/3jWf_X42PVw'
},

brahmi: {
  commonName: 'Brahmi',
  scientificName: 'Bacopa monnieri',
  keywords: ['brahmi', 'bacopa', 'bacopa monnieri', 'memory plant', 'Brazilian pennywort'],
  description: `Brahmi is a revered herb in Ayurveda known for enhancing memory, concentration, and cognitive function. It is also used to reduce anxiety and stress.`,
  uses: [
    'Boosts memory and cognitive ability',
    'Reduces stress and anxiety',
    'Supports brain health and neuron repair',
    'Used in treatment of epilepsy and insomnia',
  ],
  video: 'https://www.youtube.com/embed/McaQWb6AZg4'
},

bhringaraja: {
  commonName: 'Bhringaraja',
  scientificName: 'Eclipta prostrata',
  keywords: ['bhringaraja', 'eclipta', 'eclipta prostrata', 'false daisy', 'Bhringaraj'],
  description: `Bhringaraja, commonly known as False Daisy, is known in Ayurveda for promoting hair growth and liver health. It is also used for skin and respiratory ailments.`,
  uses: [
    'Promotes hair growth and reduces hair fall',
    'Supports liver function and detoxification',
    'Used in skin treatments for eczema and acne',
    'Helps in respiratory conditions like asthma and bronchitis',
  ],
  video: 'https://www.youtube.com/embed/KLPz01v2aPs'
},
caricature: {
  commonName: 'Caricature (Papaya)',
  scientificName: 'Carica papaya',
  keywords: ['caricature', 'papaya', 'carica', 'carica papaya', 'Counciltree'],
  description: `Papaya is a tropical plant valued for its digestive and anti-inflammatory properties. It is widely used to treat indigestion, infections, and inflammation.`,
  uses: [
    'Aids digestion and treats constipation',
    'Helps heal wounds and reduce inflammation',
    'Rich in antioxidants and vitamins',
    'Used in skincare and detoxification',
  ],
  video: 'https://www.youtube.com/embed/eDH-9kUDtr4'
},

castor: {
  commonName: 'Castor',
  scientificName: 'Ricinus communis',
  keywords: ['castor', 'ricinus', 'ricinus communis', 'castor oil plant', 'Castor-oil-plant'],
  description: `Castor is known for its powerful laxative properties and its oil is widely used in cosmetics and medicine. The plant also has anti-inflammatory effects.`,
  uses: [
    'Used as a natural laxative',
    'Promotes hair and skin health',
    'Has antimicrobial and anti-inflammatory properties',
    'Supports joint and muscle health',
  ],
  video: 'https://www.youtube.com/embed/LKcqFdkDITE'
},

catharanthus: {
  commonName: 'Catharanthus',
  scientificName: 'Catharanthus roseus',
  keywords: ['catharanthus', 'periwinkle', 'madagascar periwinkle', 'Catharanthus ovalis Markgr.'],
  description: `Catharanthus is used in traditional medicine and also in chemotherapy for cancer treatment. It has antioxidant and blood sugar-lowering effects.`,
  uses: [
    'Used in cancer treatment drugs',
    'Helps manage diabetes',
    'Has antimicrobial properties',
    'Used in traditional healing of wounds',
  ],
  video: 'https://www.youtube.com/embed/x8YV8e5b070'
},

chakte: {
  commonName: 'Chakte',
  scientificName: 'Caesalpinia sappan',
  keywords: ['chakte', 'sappan', 'caesalpinia sappan', 'Chayote'],
  description: `Chakte or Sappan wood is traditionally used in blood purification and treating skin disorders. It is also used for its coloring properties.`,
  uses: [
    'Purifies blood and improves circulation',
    'Used for skin diseases and acne',
    'Relieves menstrual pain and disorders',
    'Contains antioxidants and antimicrobial agents',
  ],
  video: 'https://www.youtube.com/embed/mv7xqTDPgk8'
},

chilly: {
  commonName: 'Chilly',
  scientificName: 'Capsicum annuum',
  keywords: ['chilly', 'chilli', 'capsicum', 'capsicum annuum'],
  description: `Chilly is widely used in cooking and also has medicinal benefits including pain relief, improving digestion, and boosting metabolism.`,
  uses: [
    'Boosts metabolism and aids weight loss',
    'Helps relieve pain (contains capsaicin)',
    'Improves digestion and appetite',
    'Used in respiratory congestion remedies',
  ],
  video: 'https://www.youtube.com/embed/WuCpPk47CUg'
},

citron: {
  commonName: 'Citron Lime (Kaffir lime)',
  scientificName: 'Citrus medica',
  keywords: ['citron', 'lime', 'herelikai', 'citrus medica', 'Kaffir lime'],
  description: `Citron lime is a traditional remedy for digestion, respiratory issues, and detoxification. It is rich in vitamin C and antioxidants.`,
  uses: [
    'Improves digestion and treats nausea',
    'Boosts immunity',
    'Used in respiratory ailments like cold and cough',
    'Supports detoxification and skin health',
  ],
  video: 'https://www.youtube.com/embed/UeRx9FPTWA8'
},

coffee: {
  commonName: 'Coffee',
  scientificName: 'Coffea arabica',
  keywords: ['coffee', 'coffea', 'coffea arabica'],
  description: `Coffee is known for its stimulating properties and rich antioxidant content. It is also used in skincare and liver health support.`,
  uses: [
    'Boosts mental alertness and energy',
    'Rich in antioxidants',
    'Used in skin scrubs and anti-aging products',
    'Supports liver health and fat metabolism',
  ],
  video: 'https://www.youtube.com/embed/UujJwQT80MA'
},

commonrue: {
  commonName: 'Common Rue (Naagdalli)',
  scientificName: 'Ruta graveolens',
  keywords: ['common rue', 'naagdalli', 'ruta', 'ruta graveolens', 'rue'],
  description: `Common Rue is a traditional herb used to treat digestive issues, spasms, and infections. It is also considered a natural insect repellent.`,
  uses: [
    'Relieves digestive cramps and gas',
    'Used as an anti-inflammatory herb',
    'Fights infections and parasites',
    'Repels insects and pests',
  ],
  video: 'https://www.youtube.com/embed/v_UI-InS-CA'
},

coriander: {
  commonName: 'Coriander',
  scientificName: 'Coriandrum sativum',
  keywords: ['coriander', 'coriandrum', 'coriandrum sativum', 'Cilantro'],
  description: `Coriander is a common culinary herb with cooling and digestive properties. It is also used to lower blood sugar and cholesterol levels.`,
  uses: [
    'Improves digestion and appetite',
    'Reduces blood sugar levels',
    'Rich in antioxidants',
    'Used in treating urinary infections',
  ],
  video: 'https://www.youtube.com/embed/GRFzJwtZNWM'
},

curry: {
  commonName: 'Curry Leaves',
  scientificName: 'Murraya koenigii',
  keywords: ['curry', 'curry leaves', 'murraya', 'murraya koenigii', 'Curry leaf'],
  description: `Curry leaves are aromatic herbs used in cooking and Ayurvedic medicine. They help improve digestion, hair growth, and blood sugar control.`,
  uses: [
    'Improves digestion and reduces nausea',
    'Promotes hair growth and prevents greying',
    'Regulates blood sugar levels',
    'Supports liver and heart health',
  ],
  video: 'https://www.youtube.com/embed/Dr8QHRxSPhg'
},

doddapatre: {
  commonName: 'Doddapatre (Indian Borage)',
  scientificName: 'Plectranthus amboinicus',
  keywords: ['doddapatre', 'indian borage', 'ajwain leaves', 'plectranthus', 'Cuban oregano'],
  description: `Indian Borage is widely used in treating respiratory disorders, cough, and cold. Its leaves have aromatic, antimicrobial, and digestive properties.`,
  uses: [
    'Treats cough, cold, and asthma',
    'Relieves indigestion and flatulence',
    'Used in home remedies for sore throat',
    'Acts as an antimicrobial and anti-inflammatory agent',
  ],
  video: 'https://www.youtube.com/embed/7wbE1F0or8w'
},

moringa: {
  commonName: 'Drumstick (Moringa)',
  scientificName: 'Moringa oleifera',
  keywords: ['moringa', 'drumstick', 'moringa oleifera', 'White berry bush'],
  description: `Moringa is a superfood rich in vitamins and minerals. It helps in boosting immunity, improving digestion, and managing diabetes.`,
  uses: [
    'Boosts immunity and energy levels',
    'Controls blood sugar and cholesterol',
    'Improves digestion and detoxifies the body',
    'Supports bone and joint health',
  ],
  video: 'https://www.youtube.com/embed/864ZbDaOKfc'
},

ekka: {
  commonName: 'Ekka',
  scientificName: 'Calotropis gigantea',
  keywords: ['ekka', 'calotropis', 'calotropis gigantea', 'milkweed', 'Giant milkweed'],
  description: `Ekka is traditionally used in Ayurveda to treat joint pain, wounds, and skin diseases. It has anti-inflammatory and analgesic properties.`,
  uses: [
    'Used in treating joint pain and swelling',
    'Promotes wound healing',
    'Used in skin disorders and insect bites',
    'Has laxative and anti-inflammatory effects',
  ],
  video: 'https://www.youtube.com/embed/TqR8wqshaLU?si=AzytbcJmNCxxg3jO'
},

eucalyptus: {
  commonName: 'Eucalyptus',
  scientificName: 'Eucalyptus globulus',
  keywords: ['eucalyptus', 'Redbox','eucalyptus globulus', 'nilgiri', 'Eucalyptus globulus Labill.'],
  description: `Eucalyptus is known for its strong aromatic oil used in treating cold, cough, and congestion. It has antimicrobial and expectorant properties.`,
  uses: [
    'Treats respiratory issues like cold and asthma',
    'Used in steam inhalation for sinus relief',
    'Reduces inflammation and muscle pain',
    'Acts as a natural insect repellent',
  ],
  video: 'https://www.youtube.com/embed/GYVrPWFtrdM'
},

ganigale: {
  commonName: 'Ganigale (Oleander)',
  scientificName: 'Nerium oleander',
  keywords: ['ganigale', 'oleander', 'nerium oleander', 'Siamese-ginger'],
  description: `Oleander is a toxic plant used cautiously in traditional medicine for heart conditions and skin problems. It must be used under supervision.`,
  uses: [
    'Used for certain cardiac conditions (with caution)',
    'Applied externally for skin diseases',
    'Known for its antimicrobial properties',
    'Toxic – not for self-medication',
  ],
  video: 'https://www.youtube.com/embed/wOl-3pvsKSQ'
},

ganike: {
  commonName: 'Ganike (Black Nightshade)',
  scientificName: 'Solanum nigrum',
  keywords: ['ganike', 'black nightshade', 'solanum nigrum'],
  description: `Ganike is used in treating liver disorders, fever, and ulcers. It has anti-inflammatory and antioxidant properties.`,
  uses: [
    'Supports liver health and detoxification',
    'Used to treat ulcers and mouth sores',
    'Lowers fever and reduces inflammation',
    'Aids in digestion and pain relief',
  ],
  video: 'https://www.youtube.com/embed/JUv2GKqkDb8'
},

gasagase: {
  commonName: 'Gasagase (Poppy Seeds)',
  scientificName: 'Papaver somniferum',
  keywords: ['gasagase', 'poppy', 'poppy seeds', 'papaver', 'Calabur-tree'],
  description: `Poppy seeds are used for calming the nervous system, improving sleep, and treating digestive issues. They are rich in minerals and fatty acids.`,
  uses: [
    'Promotes relaxation and better sleep',
    'Improves digestion and relieves constipation',
    'Reduces body heat and improves skin health',
    'Rich in calcium and iron',
  ],
  video: 'https://www.youtube.com/embed/5hCJ8M7J1Yw'
},

ginger: {
  commonName: 'Ginger',
  scientificName: 'Zingiber officinale',
  keywords: ['ginger', 'adrak', 'zingiber', 'zingiber officinale'],
  description: `Ginger is a powerful medicinal root used to treat nausea, inflammation, colds, and indigestion. It is widely used in both cooking and herbal medicine.`,
  uses: [
    'Relieves nausea and motion sickness',
    'Reduces inflammation and joint pain',
    'Improves digestion and relieves gas',
    'Boosts immunity and treats cold symptoms',
  ],
  video: 'https://www.youtube.com/embed/UaFwOoTseFY'
},

gomphrena: {
  commonName: 'Globe Amaranth (Gomphrena)',
  scientificName: 'Gomphrena globosa',
  keywords: ['globe amaranth', 'gomphrena', 'gomphrena globosa', 'Gomphrena globosa L.'],
  description: `Gomphrena flowers are used in herbal teas to relieve respiratory problems and boost immunity. They have antioxidant and calming effects.`,
  uses: [
    'Used in herbal teas for cough and throat relief',
    'Boosts immunity and acts as a relaxant',
    'Promotes eye health and skin glow',
    'Rich in antioxidants and vitamins',
  ],
  video: 'https://www.youtube.com/embed/mv1fmx3I8h0'
},

guava: {
  commonName: 'Guava',
  scientificName: 'Psidium guajava',
  keywords: ['guava', 'psidium', 'psidium guajava'],
  description: `Guava leaves and fruit are used in treating diarrhea, diabetes, and infections. It is high in vitamin C and dietary fiber.`,
  uses: [
    'Improves digestion and treats diarrhea',
    'Supports blood sugar control in diabetics',
    'Boosts immunity with vitamin C',
    'Promotes skin and heart health',
  ],
  video: 'https://www.youtube.com/embed/eg3uSlbOJps'
},

henna: {
  commonName: 'Henna (Mehendi)',
  scientificName: 'Lawsonia inermis',
  keywords: ['henna', 'mehendi', 'lawsonia inermis'],
  description: `Henna is known for its cooling and anti-inflammatory properties. It is used to dye hair, cool the body, and treat skin disorders.`,
  uses: [
    'Natural dye for hair and skin',
    'Reduces inflammation and heals wounds',
    'Used in traditional cooling therapy',
    'Treats fungal infections and dandruff',
  ],
  video: 'https://www.youtube.com/embed/K0wejz2PIbY'
},

hibiscus: {
  commonName: 'Hibiscus',
  scientificName: 'Hibiscus rosa-sinensis',
  keywords: ['hibiscus', 'hibiscus rosa-sinensis', 'Hibiscus rosa-sinensis L.'],
  description: `Hibiscus flowers are used for hair care, lowering blood pressure, and boosting immunity. They have antioxidant and diuretic effects.`,
  uses: [
    'Strengthens hair and reduces hair fall',
    'Lowers blood pressure',
    'Rich in antioxidants and vitamin C',
    'Improves digestion and liver function',
  ],
  video: 'https://www.youtube.com/embed/pXyyYcI7w1Y?si=7jPB2A4FHEaE0MKl'
},

insulinplant: {
  commonName: 'Insulin Plant',
  scientificName: 'Costus igneus',
  keywords: ['insulin plant', 'costus igneus'],
  description: `The Insulin Plant is known for its ability to reduce blood sugar levels. It is widely used as a natural remedy for diabetes management.`,
  uses: [
    'Lowers blood sugar levels',
    'Improves metabolism',
    'Supports liver function',
    'Rich in antioxidants and micronutrients',
  ],
  video: 'https://www.youtube.com/embed/g0eEE6oWzfo'
},

jackfruit: {
  commonName: 'Jackfruit',
  scientificName: 'Artocarpus heterophyllus',
  keywords: ['jackfruit', 'artocarpus heterophyllus'],
  description: `Jackfruit is a tropical fruit rich in nutrients. Its seeds and leaves are used in traditional medicine for digestion and immunity.`,
  uses: [
    'Boosts energy and immunity',
    'Improves digestion and gut health',
    'Supports heart health and lowers cholesterol',
    'Used in diabetes management',
  ],
  video: 'https://www.youtube.com/embed/Dq156IWq84I?si=UPbTBzAlvU5rfvvb'
},

jasmine: {
  commonName: 'Jasmine',
  scientificName: 'Jasminum sambac',
  keywords: ['jasmine', 'jasminum', 'jasminum sambac', 'Common White Jasmine', 'Jasminum officinale L.'],
  description: `Jasmine is used for its calming aroma and skin benefits. It helps relieve stress, improve sleep, and treat skin inflammation.`,
  uses: [
    'Used in aromatherapy for relaxation',
    'Improves sleep and reduces anxiety',
    'Soothes skin and reduces inflammation',
    'Used in hair and skincare oils',
  ],
  video: 'https://www.youtube.com/embed/EDYMiUyuUBk?si=4Bvx14XJ5z6TwkNz'
},

lantana: {
  commonName: 'Lantana',
  scientificName: 'Lantana camara',
  keywords: ['lantana', 'lantana camara'],
  description: `Lantana is a medicinal plant with antimicrobial and insect-repelling properties. It is used in traditional medicine for wounds and respiratory issues.`,
  uses: [
    'Used in treating skin infections and wounds',
    'Acts as an insecticide and mosquito repellent',
    'Treats respiratory ailments like asthma',
    'Has antifungal and antibacterial properties',
  ],
  video: 'https://www.youtube.com/embed/F4w87Px0jPA'
},

lemon: {
  commonName: 'Lemon',
  scientificName: 'Citrus limon',
  keywords: ['lemon', 'citrus limon'],
  description: `Lemon is rich in vitamin C and antioxidants. It is widely used for detoxification, boosting immunity, and treating cold and digestive issues.`,
  uses: [
    'Boosts immunity and fights infections',
    'Improves digestion and detoxifies the body',
    'Used in skincare for brightening and acne',
    'Relieves sore throat and cough',
  ],
  video: 'https://www.youtube.com/embed/GDpxsA9zvoQ?si=D5T6VpcTn-p5xkyA'
},

malabarNut: {
    commonName: 'Malabar Nut',
    scientificName: 'Justicia adhatoda',
    keywords: ['malabar nut', 'justicia adhatoda', 'vasaka'],
    description: `Malabar Nut is a well-known medicinal plant in Ayurveda, primarily used for treating respiratory ailments due to its expectorant properties.`,
    uses: [
      'Treats cough and asthma',
      'Acts as a bronchodilator',
      'Possesses anti-inflammatory properties',
      'Helps in managing bronchitis'
    ],
    video: 'https://www.youtube.com/embed/S0YY-_wpSFY'
  },
  malabarSpinach: {
    commonName: 'Malabar Spinach',
    scientificName: 'Basella alba',
    keywords: ['malabar spinach', 'basella alba L.', 'climbing spinach', 'Indian-spinach'],
    description: `Malabar Spinach is a leafy green vegetable rich in vitamins A and C, iron, and calcium. It's known for its antioxidant and anti-inflammatory properties.`,
    uses: [
      'Supports eye health',
      'Boosts immune system',
      'Aids in digestion',
      'Promotes healthy skin'
    ],
    video: 'https://www.youtube.com/embed/35QPaXksSYc'
  },
  mango: {
    commonName: 'Mango',
    scientificName: 'Mangifera indica',
    keywords: ['mango', 'mangifera indica', 'mango leaves'],
    description: `Mango leaves are rich in antioxidants and have been used in traditional medicine for managing diabetes and improving respiratory health.`,
    uses: [
      'Helps regulate blood sugar levels',
      'Supports respiratory health',
      'Aids in weight loss',
      'Improves gut health'
    ],
    video: 'https://www.youtube.com/embed/Xn-1Sw9Q848'
  },
  marigold: {
    commonName: 'Marigold',
    scientificName: 'Tagetes erecta',
    keywords: ['marigold', 'tagetes erecta', 'calendula', 'Tagetes filifolia Lag.'],
    description: `Marigold flowers have anti-inflammatory and antiseptic properties, making them useful in treating skin conditions and promoting wound healing.`,
    uses: [
      'Treats skin inflammations',
      'Promotes wound healing',
      'Alleviates digestive issues',
      'Used in eye treatments'
    ],
    video: 'https://www.youtube.com/embed/zo9OOqwOdo4'
  },
  mint: {
    commonName: 'Mint',
    scientificName: 'Mentha',
    keywords: ['mint', 'mentha', 'peppermint', 'Bigleaf Mint', 'Mentha × rotundifolia (L.) Huds.'],
    description: `Mint is a popular herb known for its cooling effect and digestive benefits. It's widely used in culinary and medicinal applications.`,
    uses: [
      'Relieves indigestion',
      'Eases respiratory issues',
      'Reduces stress and anxiety',
      'Freshens breath'
    ],
    video: 'https://www.youtube.com/embed/cQskr3HbM0Y'
  },
  andrographis: {
    commonName: 'Andrographis',
    scientificName: 'Andrographis paniculata',
    keywords: ['andrographis', 'andrographis paniculata', 'kalmegh', 'Creat', 'Andrographis paniculata (Burm.f.) Nees'],
    description: `Andrographis is known for its immune-boosting properties and is often used to treat colds and infections.`,
    uses: [
      'Boosts immune system',
      'Treats common cold and flu',
      'Reduces inflammation',
      'Supports liver health'
    ],
    video: 'https://www.youtube.com/embed/rI1l7fZCHx4'
  },
  jamun: {
    commonName: 'Jamun',
    scientificName: 'Syzygium cumini',
    keywords: ['jamun', 'syzygium cumini', 'black plum', 'Syzygium cumini (L.) Skeels'],
    description: `Jamun leaves are traditionally used to manage diabetes and improve oral health due to their antibacterial properties.`,
    uses: [
      'Controls blood sugar levels',
      'Improves oral hygiene',
      'Aids in digestion',
      'Enhances skin health'
    ],
    video: 'https://www.youtube.com/embed/VB2KOFU4sTo'
  },
  noni: {
    commonName: 'Noni',
    scientificName: 'Morinda citrifolia',
    keywords: ['noni', 'morinda citrifolia', 'indian mulberry'],
    description: `Noni leaves are known for their antioxidant properties and are used to boost immunity and reduce inflammation.`,
    uses: [
      'Enhances immune function',
      'Reduces inflammation',
      'Supports joint health',
      'Improves skin conditions'
    ],
    video: 'https://www.youtube.com/embed/zDzJKQy5BM8'
  },
  onion: {
    commonName: 'Onion',
    scientificName: 'Allium cepa',
    keywords: ['onion', 'allium cepa', 'onion leaves'],
    description: `Onion leaves, or scallions, are rich in vitamins and minerals, offering various health benefits including improved digestion and immunity.`,
    uses: [
      'Boosts immune system',
      'Aids in digestion',
      'Supports heart health',
      'Provides anti-inflammatory effects'
    ],
    video: 'https://www.youtube.com/embed/VZY_A-RvUo0'
  },
  spinach: {
    commonName: 'Spinach',
    scientificName: 'Spinacia oleracea',
    keywords: ['spinach', 'spinacia oleracea', 'palak'],
    description: `Spinach is a nutrient-rich leafy green that supports overall health, including eye health, bone strength, and blood pressure regulation.`,
    uses: [
      'Supports eye health',
      'Strengthens bones',
      'Regulates blood pressure',
      'Boosts immune function'
    ],
    video: 'https://www.youtube.com/embed/zs8Eegqp86w'
  },
  parijatha: {
    commonName: 'Parijatha',
    scientificName: 'Nyctanthes arbor-tristis',
    keywords: ['parijatha', 'nyctanthes arbor-tristis', 'night-flowering jasmine', 'Night jasmine'],
    description: `Parijatha leaves are used in traditional medicine to treat arthritis, fever, and various inflammatory conditions.`,
    uses: [
      'Treats arthritis and joint pain',
      'Reduces fever',
      'Alleviates inflammation',
      'Supports liver health'
    ],
    video: 'https://www.youtube.com/embed/4SVpOhQ1cMM'
  },
  pea: {
    commonName: 'Pea',
    scientificName: 'Pisum sativum',
    keywords: ['pea', 'pisum sativum', 'pea leaves', 'Lathyrus oleraceus Lam.'],
    description: `Pea leaves are tender greens rich in vitamins A, C, and K, and are known for their antioxidant properties.`,
    uses: [
      'Supports eye health',
      'Boosts immune system',
      'Promotes bone health',
      'Provides antioxidant benefits'
    ],
    video: 'https://www.youtube.com/embed/-c7uHeVSeK4'
  },
  pepper: {
    commonName: 'Pepper',
    scientificName: 'Piper nigrum',
    keywords: ['pepper', 'piper nigrum', 'black pepper'],
    description: `Pepper leaves have medicinal properties and are used to treat digestive issues and improve respiratory health.`,
    uses: [
      'Aids in digestion',
      'Relieves respiratory problems',
      'Possesses antibacterial properties',
      'Enhances appetite'
    ],
    video: 'https://www.youtube.com/embed/ebv1jS5KwlU'
  },
  pomegranate: {
    commonName: 'Pomegranate',
    scientificName: 'Punica granatum',
    keywords: ['pomegranate', 'punica granatum', 'pomegranate leaves'],
    description: `Pomegranate leaves are used in traditional medicine for their anti-inflammatory and antioxidant properties.`,
    uses: [
      'Reduces inflammation',
      'Supports heart health',
      'Aids in digestion',
      'Helps in weight management'
    ],
    video: 'https://www.youtube.com/embed/Lgd1o1xBlwE'
  },
  rose: {
    commonName: 'Rose',
    scientificName: 'Rosa',
    keywords: ['rose', 'rosa', 'rose petals'],
    description: `Rose petals are known for their soothing properties and are used in skincare and to alleviate stress.`,
    uses: [
      'Promotes skin health',
      'Reduces stress and anxiety',
      'Supports digestive health',
      'Acts as a natural coolant'
    ],
    video: 'https://www.youtube.com/embed/NL4fqj4kHh4?si=v5EpYzs0I5dnC2Yu'
  },
  tulsi: {
    commonName: 'Tulsi',
    scientificName: 'Ocimum tenuiflorum',
    keywords: ['tulsi','tulasi' ,'ocimum tenuiflorum', 'holy basil'],
    description: `Tulsi is revered in Ayurveda for its adaptogenic properties, helping the body cope with stress and boosting immunity.`,
    uses: [
      'Enhances immune response',
      'Reduces stress',
      'Supports respiratory health',
      'Balances blood sugar levels'
    ],
    video: 'https://www.youtube.com/embed/h0b-hK9-oqE?si=s8ON8XsN_juJspGc'
  },
  turmeric: {
    commonName: 'Turmeric',
    scientificName: 'Curcuma longa',
    keywords: ['turmeric', 'curcuma longa', 'turmeric leaves', 'Curcuma angustifolia Roxb.'],
    description: `Turmeric leaves are used in traditional medicine for their anti-inflammatory and antioxidant properties.`,
    uses: [
      'Reduces inflammation',
      'Supports liver health',
      'Aids in digestion',
      'Boosts immune system'
    ],
    video: 'https://www.youtube.com/embed/qVNbKRDaC0o?si=mtOcoPjwKnpdXNra'
  },
  ashoka: {
    commonName: 'Ashoka',
    scientificName: 'Saraca asoca',
    keywords: ['ashoka', 'saraca asoca', 'ashoka tree'],
    description: `Ashoka tree bark and leaves are used in Ayurveda to treat gynecological disorders and improve skin health.`,
    uses: [
      'Treats menstrual disorders',
      'Promotes skin health',
      'Alleviates pain and inflammation',
      'Supports reproductive health'
    ],
    video: 'https://www.youtube.com/embed/USwEEkfVVSk?si=6JjGlSu9xDR8zB9c'
  },

  pumpkin: {
    commonName: 'Pumpkin',
    scientificName: 'Cucurbita pepo',
    keywords: ['pumpkin', 'cucurbita pepo', 'pumpkin leaves'],
    description: `Pumpkin leaves are rich in vitamins and antioxidants, offering various health benefits.`,
    uses: [
      'Promotes heart health',
      'Reduces symptoms of arthritis',
      'Alleviates premenstrual syndrome',
      'Supports immune function'
    ],
    video: 'https://www.youtube.com/embed/F1Kz_JRtXCg?si=Y6sewG0PVwmSlkX4'
  },
  radish: {
    commonName: 'Radish',
    scientificName: 'Raphanus sativus',
    keywords: ['radish', 'raphanus sativus', 'radish leaves'],
    description: `Radish leaves are nutrient-rich and have been used to support digestive health and reduce inflammation.`,
    uses: [
      'Aids in digestion',
      'Supports liver function',
      'Provides antioxidants',
      'May reduce memory loss'
    ],
    video: 'https://www.youtube.com/embed/AI-vybzlbAM?si=RDesEMCFciz7C0x_'
  },
  sampige: {
    commonName: 'Sampige',
    scientificName: 'Michelia champaca',
    keywords: ['sampige', 'michelia champaca', 'champak'],
    description: `Sampige is known for its fragrant flowers and medicinal properties, used in treating various ailments.`,
    uses: [
      'Treats bleeding disorders',
      'Relieves urinary retention',
      'Used in skin diseases',
      'Alleviates fever'
    ],
    video: 'https://www.youtube.com/embed/qkrTEtEgWQI'
  },
  sapota: {
    commonName: 'Sapota',
    scientificName: 'Manilkara zapota',
    keywords: ['sapota', 'manilkara zapota', 'chikoo'],
    description: `Sapota leaves are used in traditional medicine for their anti-inflammatory and antioxidant properties.`,
    uses: [
      'Combats stress',
      'Regulates blood pressure',
      'Supports digestive health',
      'Boosts immunity'
    ],
    video: 'https://www.youtube.com/embed/T-_8tsbyR24?si=aPusGkGXhgH93-Y7'
  },
  tamarind: {
    commonName: 'Tamarind',
    scientificName: 'Tamarindus indica',
    keywords: ['tamarind', 'tamarindus indica', 'Tamarindus indica L.'],
    description: `Tamarind leaves are used in traditional medicine for their anti-inflammatory and antioxidant properties.`,
    uses: [
      'Reduces inflammation',
      'Supports digestive health',
      'Lowers blood glucose levels',
      'Improves cholesterol levels'
    ],
    video: 'https://www.youtube.com/embed/Lgd1o1xBlwE'
  },
  taro: {
    commonName: 'Taro',
    scientificName: 'Colocasia esculenta',
    keywords: ['taro', 'colocasia esculenta', 'taro leaves', 'Colocasia affinis Schott', 'Tiger tauro'],
    description: `Taro leaves are rich in vitamins and minerals, offering various health benefits.`,
    uses: [
      'Promotes heart health',
      'Supports eye health',
      'Provides antioxidants',
      'Prevents anemia'
    ],
    video: 'https://www.youtube.com/embed/Sqy7saMIAYk?si=FHq1X_P2qhU-d8vI'
  },
  tecoma: {
    commonName: 'Tecoma',
    scientificName: 'Tecoma stans',
    keywords: ['tecoma', 'tecoma stans', 'yellow bells', 'Yellow-bells'],
    description: `Tecoma is used in traditional medicine for its antidiabetic and anti-inflammatory properties.`,
    uses: [
      'Treats diabetes',
      'Aids in digestion',
      'Controls yeast infections',
      'Acts as a diuretic'
    ],
    video: 'https://www.youtube.com/embed/0n5ObgDFJIQ?si=z42lNBwroDfhK3qO'
  },
  thumbe: {
    commonName: 'Thumbe',
    scientificName: 'Leucas aspera',
    keywords: ['thumbe', 'leucas aspera', 'Wild ocinum'],
    description: `Thumbe is traditionally used to treat colds, coughs, and skin problems.`,
    uses: [
      'Treats respiratory issues',
      'Aids in digestion',
      'Used as an insect repellent',
      'Possesses antipyretic properties'
    ],
    video: 'https://www.youtube.com/embed/L824L7u6KUo?si=6Ewt0h43E5fzay1K'
  },
  kamakasturi: {
    commonName: 'Kamakasturi',
    scientificName: 'Ocimum basilicum',
    keywords: ['kamakasturi', 'ocimum basilicum', 'basil', 'Hoary basil'],
    description: `Kamakasturi seeds are known for their cooling properties and are used to reduce body heat.`,
    uses: [
      'Reduces body heat',
      'Rich in fiber and minerals',
      'Supports digestion',
      'Acts as a natural coolant'
    ],
    video: 'https://www.youtube.com/embed/ezYjuMuj5gE'
  },
  kepala: {
    commonName: 'Kepala',
    scientificName: 'Ixora coccinea',
    keywords: ['kepala', 'ixora coccinea', 'jungle geranium'],
    description: `Kepala is used in traditional medicine for its antioxidant and antibacterial properties.`,
    uses: [
      'Treats skin diseases',
      'Manages diabetes',
      'Supports liver health',
      'Aids in digestion'
    ],
    video: 'https://www.youtube.com/embed/1lNXFcIhJkk'
  },




  // Add more plants below...
};

export default plantInfo;
