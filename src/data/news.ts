/** 新闻与活动数据 */

export interface NewsItem {
  slug: string;
  title: string;
  date: string;
  category: "news" | "event";
  summary: string;
  image?: string;
}

export const newsItems: NewsItem[] = [
  {
    slug: "company-established",
    title: "洞口叁明文化传播有限公司正式成立",
    date: "2025-09-28",
    category: "news",
    summary: "洞口叁明文化传播有限公司于湖南省邵阳市洞口县正式注册成立，注册资本13.14万元，致力于传统文化传播与非物质文化遗产保护。",
  },
  {
    slug: "business-scope-expanded",
    title: "公司经营范围扩展，新增珠宝首饰与香料制品业务",
    date: "2025-12-31",
    category: "news",
    summary: "公司经营范围大幅扩展，新增珠宝首饰制造与零售、传统香料制品经营、日用陶瓷制品制造等传统文化相关业务。",
  },
  {
    slug: "legal-representative-change",
    title: "公司法定代表人及高级管理人员变更公告",
    date: "2026-02-05",
    category: "news",
    summary: "法定代表人由向奇辉变更为罗曼，罗曼担任执行公司事务的董事，向奇辉担任经理。",
  },
  {
    slug: "master-xuanming-live",
    title: "玄朙先生抖音直播预告",
    date: "2026-07-20",
    category: "event",
    summary: "玄朙先生将于本周六晚8点在抖音直播间开讲「断障之法」系列第一讲——何为清净心。欢迎各位善信届时收看。抖音号：31131419M。",
  },
  {
    slug: "incense-new-product",
    title: "「九霄叁朙熏香粉」新品即将面世",
    date: "2026-08-01",
    category: "event",
    summary: "元始天尊所赐「自然之香」系列首款产品即将正式推出。新品首发活动将在微信小程序同步上线，敬请期待。",
  },
];
