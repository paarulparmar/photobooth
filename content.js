// All the words, prices and photo lists for the site live here.
// After changing anything, run:  node build.js

const site = {
  name: "Udaipur Photobooth",
  url: "https://www.udaipurphotobooth.com",
  phone: "+91 9001322970",
  phone2: "+91 8114482659",
  whatsapp: "919001322970",
  email: "rake900@gmail.com",
  address: "109, Jeevan Jyoti Complex, Surajpole, Opp. Udaipur Hotel, Udaipur, Rajasthan 313001",
  instagram: "https://www.instagram.com/udaipurphotobooth/",
  youtube: "https://www.youtube.com/@Udaipurphotobooth",
  facebook: "https://www.facebook.com/Udaipurphotobooth",
  year: 2026,
};

const story =
  "At Udaipur Photobooth, we specialize in making your celebrations unforgettable. With experience in over 2500+ events, we're proud to be a leading photo booth service provider in Rajasthan. Backed by a professional team, we deliver fun, creativity, and reliable service to every event. Choose Udaipur Photobooth to bring life, laughter, and lasting memories to your celebration.";

const stats = [
  ["2,500+", "Events Completed"],
  ["4.9★", "Customer Rating"],
  ["All Over", "Rajasthan"],
  ["Instant", "Prints & Digital Sharing"],
];

const prices = [
  { v: "1 hr", p: "₹7,000", note: "A good fit for a cocktail hour or a birthday." },
  { v: "2 hrs", p: "₹10,000", note: "Enough time for most Haldi and Mehendi functions." },
  { v: "3 hrs", p: "₹12,000", note: "Covers a full Sangeet or reception evening." },
  { v: "Full event", p: "Custom quote", note: "Tell us the venue and timings and we'll send a price." },
];

const cities = ["Udaipur", "Jodhpur", "Pushkar", "Jaipur", "Other"];

const booths = [
  {
    id: "360", name: "360° Video Booth", img: "booth-360",
    short: "Slow-motion video from a spinning platform, with LED ring lighting and your own overlay. Guests get the clip by QR code or WhatsApp.",
    long: "Guests step onto the platform, the camera arm sweeps around them, and a slow-motion clip is ready before they step off. We add your names, date and music to every video.",
    incl: ["LED ring lighting", "Custom video overlay and music", "Instant QR and WhatsApp sharing"],
  },
  {
    id: "newspaper", name: "Vintage Newspaper Booth", img: "booth-newspaper",
    short: "Your guests on the front page. Each print is a retro newspaper with the couple's or event's own headline and date.",
    long: "We design a front page for your event before the day, with your headline, your date and a masthead of your own. Each photo is dropped in and printed while guests wait.",
    incl: ["Front page designed for your event", "Your own headline and date", "Printed copies during the rental"],
  },
  {
    id: "mirror", name: "Magic Mirror Booth", img: "booth-mirror",
    short: "A full-length touch-screen mirror with animations and digital signatures, printing DSLR photos on the spot.",
    long: "It looks like an ornate framed mirror until someone touches it. Animations guide the pose, guests sign the screen with a finger, and the signed photo prints straight away.",
    incl: ["Full-length touch-screen mirror", "On-screen signatures", "Instant DSLR prints"],
  },
  {
    id: "strip", name: "DSLR Strip & Instant Print Booth", img: "booth-strip",
    short: "Studio lighting, a DSLR camera and unlimited photo strips carrying your names, with a table of quirky props.",
    long: "The classic booth, done properly. A DSLR and studio light keep faces sharp at night venues, and the strips carry your names, date or logo.",
    incl: ["DSLR camera and studio light", "Unlimited custom-branded strips", "Curated props table"],
  },
  {
    id: "ai", name: "AI Photobooth", img: "booth-ai",
    short: "One photo becomes a royal Rajasthani portrait, a Bollywood poster, a retro still or an editorial cover, printed or downloaded.",
    long: "Guests take one photo and choose a theme. The booth redraws them in that world, then prints the picture and sends a digital copy.",
    incl: ["Royal, Bollywood, Retro and Editorial themes", "Instant print", "Digital download"],
    page: "ai-photoboth.html",
  },
  {
    id: "selfie", name: "Selfie & Open‑Air Ring Booth", img: "booth-selfie",
    short: "A slim ring-light stand that fits almost anywhere. Made for Haldi, Mehendi, Sangeet and birthdays.",
    long: "Small footprint, quick to set up and easy for guests to run themselves. It suits lawns, terraces and rooms where a larger booth won't fit.",
    incl: ["Compact ring-light stand", "Room for big groups", "Instant digital sharing"],
  },
];

const inclusions = [
  ["On-site technician", "Someone from our team runs the booth and helps guests all evening."],
  ["Custom print template", "Designed with your names, date, logo or wedding theme."],
  ["Themed props", "Picked to suit the function, from turbans to quirky signs."],
  ["Unlimited prints", "Guests can come back as often as they like during rental hours."],
  ["Online gallery link", "Every photo from the event, shared with you afterwards."],
];

const extras = [
  ["GIF & Boomerang Booth", "extra-gif", "Short looping clips that guests can share right away."],
  ["Vintage Wooden Booth", "extra-vintage", "A wooden cabinet on a tripod, with instant prints."],
  ["Enclosure Booth", "extra-enclosure", "A curtained booth, for the poses people only pull in private."],
  ["Audio & Video Guest Book", "extra-audio", "Guests leave a spoken message for you to keep."],
  ["Digital Caricature", "extra-caricature", "An artist draws each guest live on a tablet, then prints it."],
  ["Photo Fridge Magnets", "extra-magnets", "Photos from the day turned into take-home return gifts."],
  ["Polaroid Photo Print", "extra-polaroid", "White-bordered instant prints for albums and guest books."],
  ["Vintage Frame", "extra-frame", "A carved wall frame with a booth hidden inside it."],
];

// Real reviews from the current website, word for word.
const reviews = [
  ["Amazing Service", "Udaipur Photobooth provided amazing service for our wedding. The photo booth was a huge hit with our guests and the instant printing service was a great touch. Highly recommend!", "Shree M"],
  ["Unforgettable Experience", "Udaipur Photobooth made our corporate event unforgettable. The 360 video booth was a huge hit and everyone loved the instant printing service. Will definitely be using them again in the future!", "Deepak Barber"],
  ["Great Addition to Our Party", "The magic mirror photo booth was a great addition to our party. Our guests had so much fun taking pictures and the instant printing service was a big hit. Thank you Udaipur Photobooth!", "Ria Shah"],
  ["No. 1 photo booth in Udaipur, Rajasthan!", "Really good photo and video booth providers in Udaipur! Reasonable prices and I loved that all the photos and videos were branded with our logo and wedding theme. Highly recommend", "Pankaj"],
  ["Every booth was interactive, Professionally handled", "They didn't just provide a service — they delivered a whole experience. If you want your event in Udaipur to be unforgettable, you have to book this team. Truly the best photo booth service in all of Rajasthan!", "Parul"],
];

const categories = [
  ["wedding", "Weddings & receptions"],
  ["day", "Haldi, Mehendi & day functions"],
  ["party", "Parties"],
  ["booth", "Booths & prints"],
];

const gallery = [
  ["g03", "wedding", "A big group posing with props on a candle-lit terrace"],
  ["g18", "day", "Friends making heart shapes with their hands"],
  ["g11", "wedding", "Four guests in bright turbans"],
  ["booth-mirror", "booth", "Magic mirror booth set up on a lawn at night"],
  ["g01", "wedding", "Three guests in sarees by candlelight"],
  ["g17", "day", "Five friends in yellow and pink in front of a painted frame"],
  ["g24", "party", "Party group in white in front of a patterned wall"],
  ["booth-newspaper", "booth", "A printed Wedding Times newspaper"],
  ["g02", "wedding", "Seven guests pulling faces for the camera"],
  ["g14", "wedding", "A couple hugging at night"],
  ["booth-360", "booth", "360 video platform glowing in a glass hall"],
  ["g20", "day", "A couple back to back in front of a painted wall"],
  ["g05", "wedding", "Guests in green turbans dancing for the photo"],
  ["g25", "party", "Guests in evening wear under a chandelier"],
  ["g16", "day", "Family group in yellow and red"],
  ["booth-strip", "booth", "Freshly printed photo strips"],
  ["g07", "wedding", "Family in red silk with a turbaned guest"],
  ["g22", "day", "Friends in front of a red lattice arch"],
  ["g09", "wedding", "Three guests in formal wear and a striped turban"],
  ["g26", "party", "Friends blowing kisses at a party"],
  ["g28", "booth", "Gold-framed magic mirror in a palace courtyard"],
  ["g04", "wedding", "Family group by a floral wall at night"],
  ["g21", "day", "A family giving a thumbs up"],
  ["g13", "wedding", "Five guests in matching red and navy"],
  ["g29", "booth", "A finished pair of custom photo strips"],
  ["g10", "wedding", "Guests in blue velvet and dark suits"],
  ["g19", "day", "Friends in sunglasses by a painted wall"],
  ["g15", "wedding", "Friends throwing peace signs at night"],
  ["g31", "booth", "Ring booth on a chequered terrace"],
  ["g08", "wedding", "A father, daughter and mother dressed up"],
  ["g23", "day", "Three guests under a flower arch"],
  ["g06", "wedding", "Two boys in pink turbans"],
  ["g27", "party", "Children posing together in black and white"],
  ["g12", "wedding", "A couple looking at each other"],
  ["g30", "booth", "Strip booth and printer in a haveli garden"],
  ["g32", "booth", "Mirror booth at sunset outside a fort"],
  ["g33", "booth", "Print station beside a flower backdrop"],
  ["g35", "booth", "Haldi backdrop with patterned umbrellas"],
  ["g34", "booth", "Caricature print inside a thank-you card"],
  ["booth-ai", "booth", "AI portrait of a guest as a maharaja with a lion"],
];

const posts = [
  {
    slug: "choosing-the-right-photobooth-in-udaipur-your-guide-to-the-best-udaipur-photobooths",
    title: "Choosing the Right Photobooth in Udaipur: Your Guide to the Best",
    img: "g31", desc: "Match the booth to your venue, your guest list and the function, and you'll get far more out of the booking.",
    body: [
      ["p", "Most people start by asking which booth is best. A better first question is where it's going to stand and who's going to use it."],
      ["h", "Start with the venue"],
      ["p", "A 360° platform needs clear floor space around it, because the camera arm swings a full circle. A magic mirror needs a level spot, a power point and a little depth for groups. A ring booth will fit on a small terrace or in the corner of a lawn."],
      ["p", "Heritage hotels often have steps, narrow gates or fixed setup times. Tell us the venue early so we can plan the route in."],
      ["h", "Think about the guests"],
      ["ul", ["Lots of families and older relatives: strip or mirror booth, because everyone understands a printed photo.", "A younger, dancing crowd: 360° video, because the clips are made for sharing.", "A corporate audience: AI or newspaper booth, where your brand can be part of the picture."]],
      ["h", "Count the hours honestly"],
      ["p", "Guests rarely use a booth during dinner or speeches. One busy hour can beat three quiet ones, so book around the time people are mingling. One hour starts at ₹7,000, and two to three hours is ₹10,000 to ₹12,000."],
      ["h", "Questions worth asking anyone you're comparing"],
      ["ul", ["Is a technician on site the whole time?", "Are prints unlimited, or counted?", "Can I see the print design before the event?", "How do guests get their digital copies?", "Is travel to my venue included?"]],
    ],
  },
  {
    slug: "strip-photobooth-udaipur-a-fun-addition-to-your-celebrations",
    title: "Strip Photobooth Udaipur: A Fun Addition to Your Celebrations",
    img: "booth-strip", desc: "Three or four quick poses, one printed strip. Here's how to make the oldest booth format feel like yours.",
    body: [
      ["p", "A photo strip is three or four frames taken a few seconds apart. The first is usually polite. By the last one, nobody is posing any more, and that's the frame people keep."],
      ["h", "Why it still works"],
      ["p", "There's nothing to learn. Step in, look up, laugh, collect the print. That makes it the easiest booth for a mixed crowd, from cousins to grandparents."],
      ["h", "Make the strip your own"],
      ["ul", ["Put your names and the date at the foot of the strip.", "Match the colours to your invitation.", "Use a different design for Haldi, Sangeet and the reception, so guests collect a set."]],
      ["h", "Where to put it"],
      ["p", "Close to the bar or the dance floor, never in a side room. People join a booth because they can see others enjoying it. Leave space for a short queue and a table for props."],
      ["h", "Give the prints a second job"],
      ["p", "Strips come in pairs, so ask guests to leave one behind in a guest book with a note beside it. You'll go home with a book full of faces as well as signatures."],
    ],
  },
  {
    slug: "why-photobooth-in-events",
    title: "Why Photo Booths Are a Must-Have for Your Wedding or Event in Rajasthan",
    img: "g11", desc: "Your photographer covers the ceremony. A booth covers everyone else.",
    body: [
      ["p", "A wedding photographer has one job on the day: you. A booth looks after the other two hundred people in the room."],
      ["h", "It fills the quiet parts"],
      ["p", "Rajasthan weddings have gaps. The baraat runs late, the couple is getting ready, dinner isn't open yet. A booth gives guests something to do while they wait, and gives two families who have just met a reason to stand together."],
      ["h", "It's a return gift that nobody leaves behind"],
      ["p", "A printed photo with your names on it goes on the fridge. You can go a step further and turn the photos into magnets during a Haldi or Mehendi."],
      ["h", "It suits the setting"],
      ["p", "Turbans, sarees, palace courtyards and lake views already look good on camera. A framed mirror booth or a wooden vintage booth looks at home in a haveli, where a plain machine might not."],
      ["h", "It works beyond weddings"],
      ["p", "Birthdays, anniversaries, product launches and college fests all use the same idea. Only the print design and the props change."],
    ],
  },
  {
    slug: "engaging-360-photo-booth-rentals",
    title: "Engaging 360 Photo Booth Rentals",
    img: "booth-360", desc: "What happens on the platform, how much room it takes, and five moves that look great in slow motion.",
    body: [
      ["p", "The 360° booth is a round platform with a camera on a moving arm. You stand still, or don't, and the camera travels around you. The result is a short slow-motion clip with your event's overlay and music."],
      ["h", "What it needs from the venue"],
      ["ul", ["A flat, firm surface. On lawns we need a hard base.", "Clear space on every side for the arm to pass.", "A power point nearby.", "Enough evening light around it that the background isn't black."]],
      ["h", "Moves that work"],
      ["ul", ["Throw something light: petals, confetti or a dupatta.", "Spin slowly against the direction of the camera.", "Start with your back to each other, then turn.", "Raise a toast and hold it.", "Dance. Badly is fine, slow motion is kind."]],
      ["h", "Sharing"],
      ["p", "Guests scan a QR code or receive the clip on WhatsApp, so it's often posted before they're back at their table."],
    ],
  },
  {
    slug: "photo-booth-props-for-parties",
    title: "Photo Booth Props for Parties",
    img: "g05", desc: "A small, well-chosen props table beats a big messy one. What to include for each function.",
    body: [
      ["p", "Props do one thing: they give shy people something to hide behind. You don't need many. You need the right ones, kept tidy."],
      ["h", "By function"],
      ["ul", ["Haldi: yellow sunglasses, marigold strings, floral hoops.", "Mehendi: paper fans, colourful umbrellas, bangles.", "Sangeet: toy microphones, feather boas, film-style clapboards.", "Reception: turbans, moustaches on sticks, framed signs with your names.", "Corporate: signs with your brand line, giant frames, simple hats."]],
      ["h", "Keep the table working"],
      ["p", "Put the props at waist height beside the booth, not behind it. Fifteen good pieces are easier to choose from than fifty. Ask someone to tidy it now and then, so the last guests get the same choice as the first."],
      ["h", "Signs people actually hold up"],
      ["p", "Short and personal wins: a nickname, an inside joke, the bride's or groom's catchphrase. Send us your lines when you book and ask about having them made up."],
    ],
  },
  {
    slug: "using-photo-booths-at-corporate-events",
    title: "Using Photo Booths at Corporate Events",
    img: "g25", desc: "How to use a booth at a launch, conference or annual day so your brand leaves with the guests.",
    body: [
      ["p", "At a company event the booth has a second client: the brand. The trick is to include the logo without making the photo feel like an advertisement."],
      ["h", "Let the design do the branding"],
      ["p", "Keep the logo small and at the edge of the print. Put the event name and date where the couple's names would go. A newspaper front page works well for launches, because the headline is your announcement."],
      ["h", "Pick the moment"],
      ["ul", ["Registration: a quick selfie booth keeps the queue cheerful.", "Tea and networking: a mirror or strip booth gets people talking.", "Awards night: the 360° platform gives winners a proper entrance."]],
      ["h", "Tell guests where photos go"],
      ["p", "If you plan to use the pictures in marketing, put up a clear sign by the booth and let people opt out. It takes a minute and saves awkward emails later."],
    ],
  },
];

module.exports = { site, story, stats, prices, cities, booths, inclusions, extras, reviews, categories, gallery, posts };
