const KEYBOARD = "QWERTYUIOPÅASDFGHJKLÖÄZXCVBNM"
const MAX_WRONG_GUESSES = 6 // same amount as a snowmen stages;

var WORDS = [
  {
    word: "JULBOCK",
    hint: "Traditional straw goat - famous for the giant one built each winter in Gävle.",
  },
  {
    word: "LUSSEBULLE",
    hint: "Saffron bun shaped like an S, eaten around St. Lucia Day.",
  },
  {
    word: "SLASK",
    hint: "Wet, gray, slushy snow that defines the less glamorous side of Nordic city winters.",
  },
  {
    word: "PEPPARKAKA",
    hint: "Thin spiced gingerbread cookie-modern Swedes love topping it with blue cheese.",
  },
  {
    word: "JULBORD",
    hint: "Festive Swedish Christmas buffet with herring, meatballs, and seasonal dishes.",
  },
  {
    word: "REFLEX",
    hint: "Clip-on reflective tag worn on coats so drivers can spot you during dark winter afternoons.",
  },
  {
    word: "JULMUST",
    hint: "Dark, malty holiday soda that outsells cola in Sweden every December.",
  },
  {
    word: "JULMYS",
    hint: "Cozying up indoors with candles, blankets, and festive vibes during the dark season.",
  },
  {
    word: "LUCIA",
    hint: "December 13th festival of lights featuring a candlelit procession.",
  },
  {
    word: "KNÄCK",
    hint: "Sticky, chewy Christmas toffee studded with chopped almonds.",
  },

  {
    word: "GLÖGGMINGEL",
    hint: "Casual pre-Christmas house party centered on mulled wine and snacks.",
  },
  {
    word: "JULKLAPPSLEK",
    hint: "Fast-paced gift-stealing game played with dice and a timer at Christmas parties.",
  },
  {
    word: "JULPYSSEL",
    hint: "Getting together to craft holiday decorations, wreaths, or gingerbread houses.",
  },
  {
    word: "JULSTRESS",
    hint: "The very real December rush of shopping, cooking, and wrapping before the holidays.",
  },
  {
    word: "SKÅL",
    hint: 'Swedish word for "cheers" - customarily said while making direct eye contact.',
  },
  {
    word: "NYÅRSLÖFTE",
    hint: "A promise made to yourself as the calendar flips to January.",
  },
  {
    word: "GLÖGG",
    hint: "Warm spiced mulled wine served with raisins and almonds.",
  },
  {
    word: "KLÄMDAG",
    hint: "A single workday squeezed between a holiday and a weekend that almost everyone takes off.",
  },
  {
    word: "MELLANDAGAR",
    hint: "The quiet, relaxed days between Christmas and New Year’s, famous for big sales.",
  },
  {
    word: "SNÖKAOS",
    hint: "Classic Swedish media buzzword when heavy snowfall brings trains and buses to a halt.",
  },
  {
    word: "KALLBAD",
    hint: "Trendy winter wellness ritual of plunging into icy water, usually followed by a sauna.",
  },
  {
    word: "BRODDAR",
    hint: "Removable metal spikes strapped onto shoes so you do not slip on icy sidewalks.",
  },
]
