'use client'

import { useState } from 'react'
import { ArrowUpRight, Menu, X, Zap, ShieldCheck, Boxes, Network } from 'lucide-react'

type Locale = 'en' | 'zh'

const copy = {
  en: {
    nav: ['Products', 'Solutions', 'Ecosystem', 'About us'],
    heroTag: 'WEB3 INFRASTRUCTURE / 2026',
    heroTitle: <>Build the rails<br /><span className="text-accent">for open value.</span></>,
    heroText: 'MAKEO INNOVATE PTE builds next-generation infrastructure for an open economy — faster, safer, and closer to everyone.',
    productsLabel: 'WHAT WE BUILD',
    productsTitle: <>Complex technology,<br />simply at work.</>,
    productsIntro: 'We do not predict the future. We lay its foundations.',
    ecosystemLabel: 'THE ECOSYSTEM',
    ecosystemTitle: <>Open networks create<br />real growth.</>,
    contactLabel: 'BUILD WITH US',
    contactTitle: <>The next layer<br />starts now.</>,
    connect: 'Start a conversation',
    live: 'LIVE NETWORK / 11.4K TPS',
    footer: 'BUILT FOR AN OPEN INTERNET',
    web3Label: 'WHY WEB3',
    web3Title: <>A more open internet<br />needs better rails.</>,
    web3Intro: 'Web3 is not only about tokens. It is a new coordination layer for ownership, identity, and communities.',
    web3Cards: [
      { title: 'Decentralized ownership', text: 'Users can own digital assets and participate in networks without a single gatekeeper.' },
      { title: 'Programmable trust', text: 'Smart contracts turn agreements into transparent, verifiable software.' },
      { title: 'Tokenized coordination', text: 'Incentives can be designed into protocols to align communities around shared value.' },
    ],
  },
  zh: {
    nav: ['产品', '解决方案', '生态', '关于我们'],
    heroTag: 'WEB3 基础设施 / 2026',
    heroTitle: <>重塑价值<br /><span className="text-accent">流动的方式。</span></>,
    heroText: 'MAKEO INNOVATE PTE 为开放经济打造下一代基础设施。更快、更安全，也更接近每一个人。',
    productsLabel: '我们构建什么',
    productsTitle: <>复杂的技术，<br />简单地工作。</>,
    productsIntro: '我们不预测未来。我们为它铺设底层。',
    ecosystemLabel: '生态系统',
    ecosystemTitle: <>开放，才有<br />真正的增长。</>,
    contactLabel: '与我们共建',
    contactTitle: <>下一层，<br />现在开始。</>,
    connect: '开始连接',
    live: '实时网络 / 11.4K TPS',
    footer: '为开放互联网而构建',
    web3Label: '为什么是 WEB3',
    web3Title: <>更开放的互联网，<br />需要更好的底层。</>,
    web3Intro: 'Web3 不只是代币。它是一层关于所有权、身份与社区协作的新型基础设施。',
    web3Cards: [
      { title: '去中心化所有权', text: '用户可以真正拥有数字资产，并参与网络，而不必依赖单一的中心机构。' },
      { title: '可编程的信任', text: '智能合约把协议变成透明、可验证、可自动执行的软件。' },
      { title: '代币化协作', text: '通过协议设计激励机制，让社区围绕共同价值长期协作与成长。' },
    ],
  },
} as const

const capabilities = {
  en: [
    { icon: Network, eyebrow: '01 / NETWORK', title: 'Move value freely', text: 'An open network connecting the physical world with onchain economies, making every transaction and collaboration more efficient.' },
    { icon: ShieldCheck, eyebrow: '02 / TRUST', title: 'Trust, written in code', text: 'From foundational security to transparent data, we make digital asset infrastructure clear, dependable, and ready to scale.' },
    { icon: Boxes, eyebrow: '03 / BUILD', title: 'Build what comes next', text: 'Modular tools for developers, so teams can focus on products instead of rebuilding the same rails.' },
  ],
  zh: [
    { icon: Network, eyebrow: '01 / NETWORK', title: '让价值自由流动', text: '我们构建连接现实世界与链上经济的开放网络，让每一次交易、协作和创造都更高效。' },
    { icon: ShieldCheck, eyebrow: '02 / TRUST', title: '把信任写进协议', text: '从底层安全到数据透明，让复杂的数字资产基础设施变得清晰、可靠。' },
    { icon: Boxes, eyebrow: '03 / BUILD', title: '为下一代而构建', text: '一套为开发者准备的模块化工具，让团队可以专注于产品，而不是重复造轮子。' },
  ],
} as const

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [locale, setLocale] = useState<Locale>('en')
  const [active, setActive] = useState(0)
  const t = copy[locale]
  const items = t.nav.map((label, index) => ({ label, href: index === 0 ? '#products' : index === 1 ? '#web3' : index === 2 ? '#ecosystem' : '#contact' }))

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="noise" aria-hidden="true" />
      <header className="relative z-20 border-b border-border/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#top" className="flex items-center gap-3" aria-label="MAKEO INNOVATE PTE home">
            <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
              <Zap className="size-4 fill-current" />
            </span>
            <span className="font-mono text-sm font-bold tracking-[0.18em]">MAKEO INNOVATE</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="主导航">
            {items.map((item, index) => (
              <a key={item.label} href={item.href} onClick={() => setActive(index)} className={`text-sm transition-colors ${active === index ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <button type="button" onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')} className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground" aria-label="Switch language">{locale === 'en' ? '中 / EN' : 'EN / 中'}</button>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105">
              {t.connect} <ArrowUpRight className="size-4" />
            </a>
          </div>
          <button className="md:hidden" aria-label={menuOpen ? '关闭菜单' : '打开菜单'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && <nav className="border-t border-border/70 px-6 py-4 md:hidden">{items.map((item) => <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block py-3 text-sm text-muted-foreground">{item.label}</a>)}<button type="button" onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')} className="py-3 font-mono text-[10px] tracking-[0.15em] text-accent">{locale === 'en' ? '切换中文 / SWITCH TO 中文' : 'SWITCH TO ENGLISH / 切换英文'}</button></nav>}
      </header>

      <section id="top" className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-32">
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-accent" /> {t.heroTag}
          </div>
          <h1 className="max-w-3xl text-balance font-sans text-5xl font-medium leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-[6.8rem]">
{t.heroTitle}
          </h1>
          <p className="mt-8 max-w-md text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            {t.heroText}
          </p>
        </div>
        <div className="relative min-h-[400px] lg:min-h-[520px]" aria-label="Nova Layer 网络可视化">
          <div className="absolute inset-0 grid-pattern rounded-[2rem] border border-border/60" />
          <div className="network-orbit network-orbit-one absolute inset-8 rounded-full border border-accent/25" />
          <div className="network-orbit network-orbit-two absolute inset-20 rounded-full border border-accent/20" />
          <div className="network-orbit network-orbit-three absolute inset-32 rounded-full border border-accent/15" />
          <div className="network-scan absolute inset-x-8 top-1/2 h-px bg-accent/50" />
          <div className="network-link network-link-a absolute left-[22%] top-[28%] h-px w-[58%]" />
          <div className="network-link network-link-b absolute left-[22%] top-[28%] h-[48%] w-px" />
          <div className="network-link network-link-c absolute left-[22%] top-[76%] h-px w-[58%]" />
          <div className="network-link network-link-d absolute left-[80%] top-[28%] h-[48%] w-px" />
          <div className="absolute left-1/2 top-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] border border-accent/70 bg-accent/10 shadow-[0_0_80px_var(--accent)]"><span className="network-core absolute inset-3 rounded-[1.25rem] border border-accent/60" /><Zap className="relative z-10 size-10 text-accent" /></div>
          {[['18%', '24%'], ['74%', '24%'], ['18%', '72%'], ['74%', '72%']].map(([x, y], i) => <div key={i} className={`network-node network-node-${i + 1} absolute grid size-14 place-items-center border border-accent/60 bg-background/90 font-mono text-[8px] tracking-[0.12em] text-accent shadow-[0_0_24px_var(--accent)]`} style={{ left: x, top: y }}><span>{['BLOCK', 'VALIDATOR', 'WALLET', 'DAO'][i]}</span></div>)}
          <div className="network-packet absolute size-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
          <div className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.15em] text-muted-foreground">{t.live}</div>
          <div className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.15em] text-accent">MAKEO-01 / ONCHAIN</div>
        </div>
      </section>

      <section id="products" className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="font-mono text-xs tracking-[0.2em] text-accent">{t.productsLabel}</p><h2 className="mt-4 max-w-xl text-4xl font-medium tracking-[-0.045em] sm:text-5xl">{t.productsTitle}</h2></div><p className="max-w-xs text-sm leading-6 text-muted-foreground">{t.productsIntro}</p></div>
          <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">{capabilities[locale].map(({ icon: Icon, eyebrow, title, text }) => <article key={eyebrow} className="group bg-background p-8 transition-colors hover:bg-card md:p-10"><Icon className="mb-16 size-7 text-accent transition-transform group-hover:scale-110" /><p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">{eyebrow}</p><h3 className="mt-4 text-2xl font-medium tracking-tight">{title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{text}</p><ArrowUpRight className="mt-10 size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></article>)}</div>
        </div>
      </section>

      <section id="web3" className="border-y border-border/70 bg-card/40"><div className="mx-auto max-w-7xl px-6 py-24 lg:px-10"><div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><div><p className="font-mono text-xs tracking-[0.2em] text-accent">{t.web3Label}</p><h2 className="mt-4 max-w-2xl text-4xl font-medium tracking-[-0.045em] sm:text-5xl">{t.web3Title}</h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground">{t.web3Intro}</p></div><div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">{t.web3Cards.map((card, index) => <article key={card.title} className="bg-background p-7 md:p-9"><p className="font-mono text-xs text-accent">0{index + 1}</p><h3 className="mt-12 text-xl font-medium tracking-tight">{card.title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{card.text}</p></article>)}</div></div></section>

      <section id="ecosystem" className="mx-auto max-w-7xl px-6 py-24 lg:px-10"><div className="grid gap-12 lg:grid-cols-2"><div><p className="font-mono text-xs tracking-[0.2em] text-accent">{t.ecosystemLabel}</p><h2 className="mt-4 text-4xl font-medium tracking-[-0.045em] sm:text-5xl">{t.ecosystemTitle}</h2></div><div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-border pt-6 font-mono text-xs tracking-[0.15em] text-muted-foreground"><span>POLYGON</span><span>ARBITRUM</span><span>CHAINLINK</span><span>BASE</span><span>OP MAINNET</span><span>+ 120 BUILDERS</span></div></div></section>

      <section id="contact" className="mx-6 mb-6 rounded-[2rem] bg-primary px-6 py-20 text-primary-foreground sm:px-12 lg:mx-10 lg:px-20"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end"><div><p className="font-mono text-xs tracking-[0.2em] text-accent">{t.contactLabel}</p><h2 className="mt-5 max-w-2xl text-4xl font-medium tracking-[-0.05em] sm:text-6xl">{t.contactTitle}</h2><p className="mt-6 max-w-md text-sm leading-6 text-primary-foreground/70">MAKEO INNOVATE PTE<br />417 Ang Mo Kio Avenue 10, #10-1025<br />Teck Ghee Heartlands, Singapore 560417</p></div><a href="mailto:jackie@makeoinnovate.com" className="inline-flex w-fit items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-105">jackie@makeoinnovate.com <ArrowUpRight className="size-4" /></a></div></section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 font-mono text-[10px] tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-10"><span>© 2026 MAKEO INNOVATE PTE</span><span>{t.footer} ↗</span></footer>
    </main>
  )
}
