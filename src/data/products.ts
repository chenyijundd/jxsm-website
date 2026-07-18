/** 产品数据 */

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  image: string;
  myth: string;       // 神话溯源
  description: string;
  effect: string[];   // 功效
  priceRange: string;
}

export const incenseProducts: Product[] = [
  {
    slug: "sanming-xunxiang-fen",
    name: "九霄叁朙熏香粉",
    tagline: "古法配制，纯天然草本熏香",
    category: "核心香品",
    image: "/images/incense-natural-relief.jpg",
    myth: "熏香粉以传统古法配制，精选天然草本香材，经研磨、调配、陈化等多道工序精制而成。不添加任何化学香精，保留本草本真香气。使用时以香篆压印或直接焚烧，烟气清雅悠远，可净化空间、安定心神。",
    description: "此香非凡香，乃元始天尊所赐微妙解脱之香。以古法配制，纯天然本草，无化学添加。燃一缕香烟，身心清净，烦恼渐消。",
    effect: ["清净身心", "安神助眠", "禅修辅助", "净化空间", "提升正念"],
    priceRange: "¥109 - ¥319",
  },
  {
    slug: "sanming-xianxiang",
    name: "九霄叁朙线香",
    tagline: "天然香材，手工制作，香气清正悠远",
    category: "养生香品",
    image: "/images/incense-taihe.jpg",
    myth: "线香以天然香材按传统工艺手工制作，香气清正绵长。以太和真炁为理念，精选道地香材，调和五脏六腑之气。燃一支，满室生香，身心俱安，适合日常阅读、品茶、静思时使用。",
    description: "以太和真炁为理念，精选道地香材，调理五脏六腑之气，使身心回归清净光明之境。",
    effect: ["调理气息", "静心安神", "冥想修行", "日常养生"],
    priceRange: "¥128 - ¥398",
  },
  {
    slug: "sanming-tazhuang-xiang",
    name: "九霄叁朙塔状香",
    tagline: "观烟观心，辅助修行专注",
    category: "修行香品",
    image: "/images/incense-duanzhang.jpg",
    myth: "塔状香因形似宝塔而得名，采用传统塔香工艺制作。燃烧时烟气自上而下垂流，可观烟观心，帮助收摄心神、专注当下。适合冥想、禅坐等需要深度专注的修行场合。",
    description: "修行专用香品，辅助断除烦恼障碍。燃香之时，观想十障消散，心灵回归太虚清净本来面目。",
    effect: ["辅助断障", "禅修冥想", "心灵净化", "修行伴侣"],
    priceRange: "¥198 - ¥598",
  },
];

export const jewelryProducts: Product[] = [
  {
    slug: "chongming-bird-pendant",
    name: "重明鸟玉佩",
    tagline: "九光八色之韫，上古神鸟护持",
    category: "玉佩系列",
    image: "/images/jewelry-chongming.jpg",
    myth: "玄朙先生入昆仑秘境历练，寻得上古神兽重明鸟，披九光八色之韫，灵锦之囊，金书玉篆，微妙秘密，运御乾坤。",
    description: "以至纯玉石雕刻重明鸟图腾，九光八色之韫化于玉中。佩戴于身，神鸟护持，光明照彻。",
    effect: ["护身辟邪", "增长智慧", "提升气场"],
    priceRange: "¥398 - ¥1,298",
  },
  {
    slug: "jiuxiao-thunder-beads",
    name: "九霄神雷手串",
    tagline: "引九天雷霆之力，护身安神",
    category: "手串系列",
    image: "/images/jewelry-thunder.jpg",
    myth: "千年后练成九霄神雷术，能引九天雷霆之力。雷者，天地之正气，能破一切邪祟。",
    description: "精选雷击木/黑曜石/金刚菩提等至阳材质，配以九霄神雷符文精制而成。正气充沛，辟邪护身。",
    effect: ["辟邪护身", "增强正气", "提升决断力"],
    priceRange: "¥268 - ¥898",
  },
  {
    slug: "golden-seal-bracelet",
    name: "九霄宝印手链",
    tagline: "掌九霄刑罚，印护周全",
    category: "手串系列",
    image: "/images/jewelry-seal.jpg",
    myth: "叁朙因功绩卓著，获天帝赐九霄宝印，掌九霄刑罚。宝印在手，万邪不侵。",
    description: "以古法银鎏金工艺制成九霄宝印坠饰，配以天然朱砂/南红玛瑙串制。宝印随身，正气常伴。",
    effect: ["护身正气", "事业顺遂", "权威护持"],
    priceRange: "¥328 - ¥968",
  },
];
