const KEYBOARD = "QWERTYUIOPÅASDFGHJKLÖÄZXCVBNM"
const MAX_WRONG_GUESSES = 6 // same amount as a snowmen stages;

var WORDS = [
  {
    word: "JULBOCK",
    description: "Traditional Christmas symbol",
    hint: "Traditional straw goat - famous for the giant one built each winter in Gävle.",
  },
  {
    word: "LUSSEBULLE",
    description: "Festive pastry",
    hint: "Saffron bun shaped like an S, eaten around St. Lucia Day.",
  },
  {
    word: "SLASK",
    description: "Messy winter weather",
    hint: "Wet, gray, slushy snow that defines the less glamorous side of Nordic city winters.",
  },
  {
    word: "PEPPARKAKA",
    description: "Classic Christmas cookie",
    hint: "Thin spiced gingerbread cookie-modern Swedes love topping it with blue cheese.",
  },
  {
    word: "JULBORD",
    description: "Swedish Christmas feast",
    hint: "Festive Swedish Christmas buffet with herring, meatballs, and seasonal dishes.",
  },
  {
    word: "REFLEX",
    description: "Winter safety gear",
    hint: "Clip-on reflective tag worn on coats so drivers can spot you during dark winter afternoons.",
  },
  {
    word: "JULMUST",
    description: "Iconic holiday drink",
    hint: "Dark, malty holiday soda that outsells cola in Sweden every December.",
  },
  {
    word: "JULMYS",
    description: "Cozy winter vibe",
    hint: "Cozying up indoors with candles, blankets, and festive vibes during the dark season.",
  },
  {
    word: "LUCIA",
    description: "Swedish winter holiday",
    hint: "December 13th festival of lights featuring a candlelit procession.",
  },
  {
    word: "KNÄCK",
    description: "Homemade holiday candy",
    hint: "Sticky, chewy Christmas toffee studded with chopped almonds.",
  },

  {
    word: "GLÖGGMINGEL",
    description: "Festive social gathering",
    hint: "Casual pre-Christmas house party centered on mulled wine and snacks.",
  },
  {
    word: "JULKLAPPSLEK",
    description: "Christmas party game",
    hint: "Fast-paced gift-stealing game played with dice and a timer at Christmas parties.",
  },
  {
    word: "JULPYSSEL",
    description: "Holiday crafting activity",
    hint: "Getting together to craft holiday decorations, wreaths, or gingerbread houses.",
  },
  {
    word: "JULSTRESS",
    description: "December holiday mood",
    hint: "The very real December rush of shopping, cooking, and wrapping before the holidays.",
  },
  {
    word: "SKÅL",
    description: "Swedish drinking toast",
    hint: 'Swedish word for "cheers" - said while making direct eye contact.',
  },
  {
    word: "NYÅRSLÖFTE",
    description: "New Year tradition",
    hint: "A promise made to yourself as the calendar flips to January.",
  },
  {
    word: "GLÖGG",
    description: "Warm holiday drink",
    hint: "Warm spiced mulled wine served with raisins and almonds.",
  },
  {
    word: "KLÄMDAG",
    description: "Bonus day off",
    hint: "A single workday squeezed between a holiday and a weekend that almost everyone takes off.",
  },
  {
    word: "MELLANDAGAR",
    description: "Post-Christmas days",
    hint: "The quiet, relaxed days between Christmas and New Year’s, famous for big sales.",
  },
  {
    word: "SNÖKAOS",
    description: "Winter traffic drama",
    hint: "Classic Swedish media buzzword when heavy snowfall brings trains and buses to a halt.",
  },
  {
    word: "KALLBAD",
    description: "Nordic wellness trend",
    hint: "Trendy winter wellness ritual of plunging into icy water, usually followed by a sauna.",
  },
  {
    word: "BRODDAR",
    description: "Icy sidewalk gear",
    hint: "Removable metal spikes strapped onto shoes so you do not slip on icy sidewalks.",
  },
]

const GAME_OUTCOMES = {
  won: {
    title: "Congrats 🥳 You Won!",
    description: "You guessed the word before spring arrived.",
  },
  lost: {
    title: "Snowman Melted...",
    description: "The warm spring sun melted the snowman this round.",
  },
}
