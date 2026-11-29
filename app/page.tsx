import { homeOptions } from '@/lib/layout.shared';
import { SITE_DESCRIPTION_ZH } from '@/lib/site';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const sample = `UDreamWorldSubsystem* Clock = UDreamWorldSubsystem::Get(this);
Clock->TransitionToTimeOfDay(18.f, 5.f);          // 5 秒内走到傍晚 6 点
Clock->OnSunset.AddDynamic(this, &AMyActor::LightTheLamps);

FDreamWeatherSample W = UDreamWeatherSubsystem::Get(this)->SampleWeather(Location);
float Grip = UDreamSurfaceSubsystem::Get(this)->GetGripAt(Location);  // 结冰的路面只剩一成抓地力
FDreamWindSampleResult Wind = UDreamWindSubsystem::Get(this)->SampleWind(Location);`;

const points = [
  ['一个模型，两边一致', '每个系统的模型是一个同时编译成 HLSL 和 C++ 的头文件：玩法查到的风就是草弯腰的风，脚步踩到的湿度就是材质画出的湿度，不从 GPU 回读。'],
  ['时间的纯函数', '天气日程、风暴、地面状态、云的形状都由世界时间和种子算出：同一时刻在每台机器、每次读档、每段回放里都一样。'],
  ['天空', '自带云渲染器，卡通、写实、手绘三种外观；极光、真实星表、银河、日月食、流星、虹、晕、镜头雨滴与霜。'],
  ['天气', '天气通道、日程、区域与移动的风暴、雾、雨雪冰雹沿追踪好的降落路径落下，雷电、雷达和 HUD 控件。'],
  ['地面与水', '湿、积水、积雪、沙尘、黑冰、霜、雾凇、冰雹落在地面和玻璃上，脚印与水波；水体随雨涨落、变浑、漫上岸。'],
  ['风', '解析风、烘焙与运行时的地形风影、绕墙流动的风流体、风源、尘卷风与龙卷风，材质、Niagara、玩法读同一阵风。'],
];

export default function HomePage() {
  return (
    <HomeLayout {...homeOptions('zh')}>
      <main className="ddw-home">
        <section className="ddw-hero">
          <h1>DreamDynamicWorld</h1>
          <p className="ddw-lede">{SITE_DESCRIPTION_ZH}</p>
          <div className="ddw-actions">
            <Link className="ddw-button ddw-button-primary" href="/docs/start/setup">开始</Link>
            <Link className="ddw-button" href="/docs">概览</Link>
            <Link className="ddw-button" href="/docs/tools/showcase">展示关卡</Link>
          </div>
        </section>
        <section className="ddw-sample">
          <pre><code>{sample}</code></pre>
        </section>
        <section className="ddw-points">
          {points.map(([title, text]) => (
            <div key={title} className="ddw-point">
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          ))}
        </section>
      </main>
    </HomeLayout>
  );
}
