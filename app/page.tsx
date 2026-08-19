'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X, Zap, ShieldCheck, Boxes, Network } from 'lucide-react'

const navItems = [
  { label: '产品', href: '#products' },
  { label: '解决方案', href: '#products' },
  { label: '生态', href: '#ecosystem' },
  { label: '关于我们', href: '#contact' },
]

const capabilities = [
  {
    icon: Network,
    eyebrow: '01 / NETWORK',
    title: '让价值自由流动',
    text: '我们构建连接现实世界与链上经济的开放网络，让每一次交易、协作和创造都更高效。',
  },
  {
    icon: ShieldCheck,
    eyebrow: '02 / TRUST',
    title: '把信任写进协议',
    text: '从底层安全到数据透明，Nova Layer 让复杂的数字资产基础设施变得清晰、可靠。',
  },
  {
    icon: Boxes,
    eyebrow: '03 / BUILD',
    title: '为下一代而构建',
    text: '一套为开发者准备的模块化工具，让团队可以专注于产品，而不是重复造轮子。',
  },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('产品')

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="noise" aria-hidden="true" />
      <header className="relative z-20 border-b border-border/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#top" className="flex items-center gap-3" aria-label="Nova Layer 首页">
            <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
              <Zap className="size-4 fill-current" />
            </span>
            <span className="font-mono text-sm font-bold tracking-[0.18em]">NOVA LAYER</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="主导航">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setActive(item.label)} className={`text-sm transition-colors ${active === item.label ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105 md:flex">
            开始连接 <ArrowUpRight className="size-4" />
          </a>
          <button className="md:hidden" aria-label={menuOpen ? '关闭菜单' : '打开菜单'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && <nav className="border-t border-border/70 px-6 py-4 md:hidden">{navItems.map((item) => <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block py-3 text-sm text-muted-foreground">{item.label}</a>)}</nav>}
      </header>

      <section id="top" className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-32">
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-accent" /> WEB3 INFRASTRUCTURE / 2026
          </div>
          <h1 className="max-w-3xl text-balance font-sans text-5xl font-medium leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-[6.8rem]">
            重塑价值<br /><span className="text-accent">流动的方式。</span>
          </h1>
          <p className="mt-8 max-w-md text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            Nova Layer 为开放经济打造下一代基础设施。更快、更安全，也更接近每一个人。
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#products" className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:gap-5">探索产品 <ArrowUpRight className="size-4" /></a>
            <a href="#ecosystem" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium transition-colors hover:bg-card">阅读白皮书 <ArrowUpRight className="size-4" /></a>
          </div>
        </div>
        <div className="relative min-h-[400px] lg:min-h-[520px]" aria-label="Nova Layer 网络可视化">
          <div className="absolute inset-0 grid-pattern rounded-[2rem] border border-border/60" />
          <div className="absolute inset-8 rounded-full border border-accent/25" />
          <div className="absolute inset-20 rounded-full border border-accent/20" />
          <div className="absolute inset-32 rounded-full border border-accent/15" />
          <div className="absolute left-1/2 top-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent/50 bg-accent/10 shadow-[0_0_80px_var(--accent)]"><Zap className="size-10 text-accent" /></div>
          {[['18%', '24%'], ['74%', '18%'], ['22%', '76%'], ['78%', '70%']].map(([x, y], i) => <span key={i} className="absolute size-3 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" style={{ left: x, top: y }} />)}
          <div className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.15em] text-muted-foreground">LIVE NETWORK / 11.4K TPS</div>
          <div className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.15em] text-accent">NOVA-01</div>
        </div>
      </section>

      <section id="products" className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="font-mono text-xs tracking-[0.2em] text-accent">WHAT WE BUILD</p><h2 className="mt-4 max-w-xl text-4xl font-medium tracking-[-0.045em] sm:text-5xl">复杂的技术，<br />简单地工作。</h2></div><p className="max-w-xs text-sm leading-6 text-muted-foreground">我们不预测未来。我们为它铺设底层。</p></div>
          <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">{capabilities.map(({ icon: Icon, eyebrow, title, text }) => <article key={eyebrow} className="group bg-background p-8 transition-colors hover:bg-card md:p-10"><Icon className="mb-16 size-7 text-accent transition-transform group-hover:scale-110" /><p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">{eyebrow}</p><h3 className="mt-4 text-2xl font-medium tracking-tight">{title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{text}</p><ArrowUpRight className="mt-10 size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></article>)}</div>
        </div>
      </section>

      <section id="ecosystem" className="mx-auto max-w-7xl px-6 py-24 lg:px-10"><div className="grid gap-12 lg:grid-cols-2"><div><p className="font-mono text-xs tracking-[0.2em] text-accent">THE ECOSYSTEM</p><h2 className="mt-4 text-4xl font-medium tracking-[-0.045em] sm:text-5xl">开放，才有<br />真正的增长。</h2></div><div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-border pt-6 font-mono text-xs tracking-[0.15em] text-muted-foreground"><span>POLYGON</span><span>ARBITRUM</span><span>CHAINLINK</span><span>BASE</span><span>OP MAINNET</span><span>+ 120 BUILDERS</span></div></div></section>

      <section id="contact" className="mx-6 mb-6 rounded-[2rem] bg-primary px-6 py-20 text-primary-foreground sm:px-12 lg:mx-10 lg:px-20"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end"><div><p className="font-mono text-xs tracking-[0.2em] text-accent">BUILD WITH US</p><h2 className="mt-5 max-w-2xl text-4xl font-medium tracking-[-0.05em] sm:text-6xl">下一层，<br />现在开始。</h2></div><a href="mailto:hello@novalayer.xyz" className="inline-flex w-fit items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-105">hello@novalayer.xyz <ArrowUpRight className="size-4" /></a></div></section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 font-mono text-[10px] tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-10"><span>© 2026 NOVA LAYER FOUNDATION</span><span>BUILT FOR AN OPEN INTERNET ↗</span></footer>
    </main>
  )
}
