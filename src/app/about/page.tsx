import type { Metadata } from "next";
import { site } from "@/data/site";
import { SectionTitle } from "@/components/Section";

export const metadata: Metadata = {
  title: "关于我们",
  description: `了解${site.name}——洞口叁明文化传播有限公司官方品牌阵地。品牌故事、玄朙先生传承、企业文化。`,
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      {/* 品牌文化 */}
      <section className="mb-20">
        <SectionTitle title="品牌文化" subtitle="九霄之上见三明，洞明世事修本心" />

        {/* 品牌故事 */}
        <div className="bg-white border border-gold/20 rounded-lg p-8 md:p-10 mb-10">
          <h3 className="text-lg font-bold text-ink tracking-widest mb-4">品牌源起</h3>
          <div className="prose prose-stone max-w-none text-sm leading-relaxed space-y-4 text-ink/70">
            <p>
              混沌初开，九霄之上，一灵诞生，先天光明普照法界。红云老祖收为闭门弟子，传《万物之尊法》。
              千载修行，历昆仑秘境，得重明神鸟，获大光明圆满大神咒。
              护天庭、平妖乱，天帝封为 <strong className="text-gold">九霄护法仙官</strong>，赐名 <strong className="text-gold">玄朙</strong>。
            </p>
            <p>
              元始天尊亲授四宝：<strong className="text-gold">得道真经</strong>、<strong className="text-gold">清净真一不二法门</strong>、
              <strong className="text-gold">天珍异宝</strong>、<strong className="text-gold">自然之香</strong>。
            </p>
            <p>
              今，玄朙先生入世传道，将断障之法与自然之香广布人间，愿一切众生，闻香得度，断障清净，证悟本来。
            </p>
          </div>
        </div>

        {/* 何为九霄叁明 */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div className="bg-white border border-gold/20 rounded-lg p-8">
            <h3 className="text-lg font-bold text-ink tracking-widest mb-3">何为「九霄」</h3>
            <p className="text-sm text-ink/60 leading-relaxed">
              「九霄」为道教九天仙境，指神霄、青霄、碧霄、丹霄、景霄、玉霄、琅霄、紫霄、太霄。
              九霄之上，乃仙真所居，是修行者向往的最高境界。以此为名，寓意志存高远，心向大道。
            </p>
          </div>
          <div className="bg-white border border-gold/20 rounded-lg p-8">
            <h3 className="text-lg font-bold text-ink tracking-widest mb-3">何为「叁明」</h3>
            <p className="text-sm text-ink/60 leading-relaxed">
              「叁」为三之大写，「明」为光明、智慧。「叁明」暗合道教三清之光明、
              佛教三明之智慧（宿命明、天眼明、漏尽明），寓意三重智慧光明，洞彻万物。
            </p>
          </div>
        </div>

        {/* 玄朙先生 */}
        <div className="bg-gradient-to-br from-ink to-ink/90 text-paper rounded-lg p-8 md:p-10">
          <h3 className="text-lg font-bold text-gold tracking-widest mb-4">玄朙先生</h3>
          <p className="text-sm text-paper/70 leading-relaxed mb-6">{site.master.description}</p>

          <div className="grid md:grid-cols-2 gap-4 text-sm text-paper/50">
            <div>
              <h4 className="text-gold/80 font-bold mb-2">品牌使命</h4>
              <p>{site.slogan}——让传统修行智慧与自然之香普惠当代人。</p>
            </div>
            <div>
              <h4 className="text-gold/80 font-bold mb-2">品牌价值观</h4>
              <p>清净 · 传承 · 护持 · 解脱</p>
            </div>
            <div className="md:col-span-2">
              <h4 className="text-gold/80 font-bold mb-2">叁朙宝诰</h4>
              <p className="text-sm text-paper/70 leading-relaxed mb-3">志心皈命礼</p>
              <p className="text-paper/50 text-sm leading-relaxed">
                三清四御，大罗天上，天皇传法，紫薇大帝，赐紫上宫，玉皇御赐，法号叁朙，西王金母，赐名叁朙宗坛，青城山上，老君授丹，两手神通，鸿祖受宝，变化无穷，斩妖驱邪，可治万病，甲子降生，都梁湘西，北斗九皇，万神拥护，诚心诵经，三官护持，护法神将，北极四圣，上通九霄，下达九幽，三界内外，鬼魄不入，妖魔自止，一切厄难，具可消除，真诚启请，有求必应，大悲大愿，大圣大慈，真人合体，万神归身，叁朙大罗真人天仙
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 公司介绍 */}
      <section>
        <SectionTitle title="公司介绍" subtitle={site.company.fullName} />
        <div className="bg-white border border-gold/20 rounded-lg p-8 md:p-10">
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-4 text-sm">
            {[
              ["公司全称", site.company.fullName],
              ["成立日期", site.company.founded],
              ["注册地址", site.company.address],
              ["注册资本", site.company.capital],
              ["法定代表人", site.company.legalRep],
              ["经理", site.company.manager],
              ["统一社会信用代码", site.company.license],
              ["联系电话", site.company.phone],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between border-b border-ink/5 pb-2">
                <span className="text-ink/40">{label}</span>
                <span className="text-ink/70 text-right">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h4 className="font-bold text-ink mb-2">经营范围</h4>
            <p className="text-sm text-ink/50 leading-relaxed">
              网络文化经营（许可项目）；个人互联网直播服务、文艺创作、组织文化艺术交流活动、
              非物质文化遗产保护、珠宝首饰制造与零售、传统香料制品经营、
              工艺美术品及礼仪用品制造与销售、日用陶瓷制品制造与销售、
              互联网销售、市场营销策划、信息技术咨询服务等。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
