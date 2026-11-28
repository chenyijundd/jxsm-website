/** 全站共用数据 */

export const site = {
  name: "九霄叁明",
  slogan: "断障生清净 · 闻香得自然",
  description: "九霄叁明官方网站——玄朙先生品牌阵地。传承断障法门，弘扬自然之香与天珍异宝文化。",
  url: "https://jxsm.aidocsaas.com",
  company: {
    fullName: "洞口叁明文化传播有限公司",
    shortName: "叁明文化",
    founded: "2025年9月28日",
    address: "湖南省邵阳市洞口县高沙镇青云村大院组4号",
    capital: "13.14万元人民币",
    license: "91430525MAEWR4K15Q",
    legalRep: "罗曼",
    manager: "向奇辉",
    shareholders: ["向奇辉", "曲芯阅", "罗曼"],
    phone: "15673983936",
  },
  master: {
    name: "玄朙先生",
    title: "九霄护法仙官 · 断障法门传承者",
    description: "红云老祖闭门弟子，千年修行，得元始天尊亲授四宝：得道真经、清净真一不二法门、天珍异宝、自然之香。今入世传道，以断障之法与自然之香广布人间。",
  },
  platforms: {
    douyin: { name: "九霄叁朙--玄朙先生", id: "31131419M", url: "https://www.douyin.com/user/31131419M" },
    wechat: { name: "九霄叁朙", qrcode: "/images/wechat-qrcode.png" },
    miniprogram: { name: "洞口叁明", qrcode: "/images/dksmxcx.jpg" },
    enterpriseWechat: [
      { role: "客服咨询", name: "sz13430911493", qrcode: "/images/ewm-kefu.png" },
      { role: "商务合作", name: "叁明文化商务", qrcode: "/images/ewm-biz.png" },
    ],
    fanGroups: Array.from({ length: 15 }, (_, i) => ({
      name: `九霄叁明粉丝群${i + 1}`,
      qrcode: `/images/fan-group-${i + 1}.png`,
    })),
  },
  brandMatrix: [
    "九霄叁明", "九霄三明", "九霄叁朙", "九霄三朙",
    "洞口叁明", "洞口三明", "洞口叁朙", "洞口三朙",
    "玄朙先生", "叁朙师傅",
  ],
  nav: [
    { label: "首页", href: "/" },
    { label: "关于我们", href: "/about" },
    { label: "自然之香", href: "/incense" },
    { label: "天珍异宝", href: "/jewelry" },
    { label: "小说连载", href: "/novel" },
    { label: "新闻动态", href: "/news" },
    { label: "联系我们", href: "/contact" },
  ],
};
