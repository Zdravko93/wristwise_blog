const watches = [
  // SEIKO 5 SPORTS SNZG15K1
  {
    slug: "seiko-5-sports-snzg15k1",
    brand: "Seiko",
    model: "5 Sports",
    reference: "SNZG15K1",

    category: "field",
    styles: ["field", "military", "casual"],
    useCases: ["everyday", "casual", "outdoors", "office"],

    movement: {
      caliber: "7S36",
      type: "automatic",
      powerReserve: 41,
      jewels: 23,
      hacking: false,
      handWinding: false,
    },

    case: {
      diameter: 42,
      thickness: null,
      lugToLug: null,
      lugWidth: 22,
      material: "Stainless steel",
    },

    crystal: {
      type: "Hardlex",
    },

    dial: {
      color: "Black",
      markers: "Arabic numerals",
    },

    waterResistance: 100,

    strap: {
      type: "strap",
      material: "nylon",
    },

    features: [
      "Day-date",
      "24-hour scale",
      "Luminous hands and markers",
      "Exhibition caseback",
    ],

    complications: ["day-date"],

    price: {
      currency: "EUR",
      amount: null, // yet to validate
    },
  },
];

export default watches;
