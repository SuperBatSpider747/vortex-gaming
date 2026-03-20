// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
export const K = {
  navy:   "#1b2a4a",
  teal:   "#2ec4b6",
  purple: "#7c3aed",
  amber:  "#f59e0b",
  bg:     "#f7f7f5",
  text:   "#1a1a2e",
  muted:  "#6b7280",
};

export const NAV_H     = 64;
export const NAV_LINKS = ["Home", "Videos", "Products", "Interact", "Community", "SignUp"];

// ─── VIDEOS with real Kurzgesagt YouTube links ─────────────────────────────────
export const VIDEOS = [
  {
    id:1, title:"What Is a Black Hole — Really?",
    tag:"Space", duration:"12:34", views:"4.2M",
    color:"#1d4ed8", bg:"#dbeafe", emoji:"🕳️",
    desc:"We dive into the mathematics and madness of spacetime collapse.",
    youtube:"https://www.youtube.com/watch?v=e-P5IFTqB98"
  },
  {
    id:2, title:"The Immune System Explained",
    tag:"Biology", duration:"09:18", views:"6.8M",
    color:"#b91c1c", bg:"#fee2e2", emoji:"🦠",
    desc:"Your body fights a trillion battles every second — here's how.",
    youtube:"https://www.youtube.com/watch?v=zQGOcOUBi6s"
  },
  {
    id:3, title:"How Big Is the Universe?",
    tag:"Cosmology", duration:"14:02", views:"9.1M",
    color:"#6d28d9", bg:"#ede9fe", emoji:"🌌",
    desc:"Numbers so large they break your brain. Let's try anyway.",
    youtube:"https://www.youtube.com/watch?v=Iy7NzjCmUf0"
  },
  {
    id:4, title:"Neutron Stars — The Most Extreme Objects",
    tag:"Astrophysics", duration:"11:47", views:"3.5M",
    color:"#b45309", bg:"#fef3c7", emoji:"⭐",
    desc:"A teaspoon weighs a billion tons. We're not joking.",
    youtube:"https://www.youtube.com/watch?v=udFxKZRyQt4"
  },
  {
    id:5, title:"How Evolution Actually Works",
    tag:"Biology", duration:"13:21", views:"7.3M",
    color:"#15803d", bg:"#dcfce7", emoji:"🧬",
    desc:"It's not what you think — and it's way more interesting.",
    youtube:"https://www.youtube.com/watch?v=hOfRN0KihOU"
  },
  {
    id:6, title:"The Fermi Paradox — Where Is Everyone?",
    tag:"Space", duration:"15:09", views:"11.4M",
    color:"#0e7490", bg:"#cffafe", emoji:"👽",
    desc:"Billions of stars, billions of planets. Total silence. Why?",
    youtube:"https://www.youtube.com/watch?v=sNhhvQGsMEc"
  },
];

// ─── PRODUCTS ──────────────────────────────────────────────────────────────────
export const PRODUCTS = [
  { id:1, name:"Vortex Poster Set",    price:29, emoji:"🖼️", color:"#1d4ed8", bg:"#dbeafe", desc:"12 science-art prints. Frameable, gorgeous, wall-worthy.",   tag:"Art" },
  { id:2, name:"Space Hoodie",         price:59, emoji:"🧥", color:"#6d28d9", bg:"#ede9fe", desc:"Midnight navy fleece with embroidered cosmic details.",        tag:"Apparel" },
  { id:3, name:"Universe Mug",         price:19, emoji:"☕", color:"#b45309", bg:"#fef3c7", desc:"Heat-reactive — galaxy appears when you pour hot coffee.",     tag:"Merch" },
  { id:4, name:"Science Sticker Pack", price:12, emoji:"🏷️", color:"#15803d", bg:"#dcfce7", desc:"48 die-cut stickers. Atoms, rockets, brains, and more.",      tag:"Merch" },
  { id:5, name:"Hardcover Almanac",    price:45, emoji:"📚", color:"#b91c1c", bg:"#fee2e2", desc:"400 pages of illustrated science facts. A shelf centerpiece.", tag:"Books" },
  { id:6, name:"Plush Black Hole",     price:35, emoji:"🕳️", color:"#374151", bg:"#f3f4f6", desc:"Soft, squeezable, somehow terrifying. Kids love it.",         tag:"Toys" },
];

// ─── INTERACT ITEMS ───────────────────────────────────────────────────────────
export const INTERACT_ITEMS = [
  { id:1, title:"Scale of the Universe", emoji:"🌌", color:"#1d4ed8", bg:"#0a0a2e", desc:"Fly from a quark to the observable universe.", tag:"Explorer", game:"Scale" },
  { id:2, title:"Cell Defense",          emoji:"🦠", color:"#b91c1c", bg:"#fee2e2", desc:"Survive waves of virus attacks. Tap to deploy antibodies.", tag:"Game", game:"CellDefense" },
  { id:3, title:"Build a Solar System",  emoji:"🪐", color:"#b45309", bg:"#fef3c7", desc:"Drag planets into orbit. Build your own solar system.", tag:"Sandbox", game:"SolarSystem" },
  { id:4, title:"Evolution Simulator",   emoji:"🧬", color:"#15803d", bg:"#dcfce7", desc:"Mutate, survive, evolve. Watch natural selection unfold.", tag:"Sim", game:"Evolution" },
];

// ─── COMMUNITY POSTS (fallback only — real data from Supabase) ────────────────
export const COMMUNITY_POSTS = [
  { id:1, user:"AstroNerd42",  avatar:"🧑‍🚀", text:"The black hole video changed how I think about time. Mind = blown.", likes:847,  tag:"Space" },
  { id:2, user:"BiologyFan",   avatar:"👩‍🔬", text:"Just showed the immune system video to my entire class. Standing ovation.", likes:612, tag:"Biology" },
  { id:3, user:"CosmosChaser", avatar:"🌠",   text:"Ordered the poster set last week — arrived today, absolutely stunning quality.", likes:394, tag:"Products" },
  { id:4, user:"QuarkKid",     avatar:"⚛️",   text:"The Scale of the Universe interactive made me have an existential crisis lol", likes:1203, tag:"Interact" },
];
