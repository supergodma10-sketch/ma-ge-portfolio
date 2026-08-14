import { StrictMode, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BorderGlow from './components/BorderGlow'
import './style.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const Grainient = lazy(() => import('./components/Grainient'))

const projects = [
  {
    title: 'AGENT / LAB',
    type: 'AI 产品探索',
    note: '把 Agent、开源工具与真实需求连接成可运行的产品原型。',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1440&q=80',
    size: 'project--wide',
  },
  {
    title: 'FIELD LOG',
    type: '运动训练记录',
    note: '持续训练、复盘比赛，在节奏和对抗中建立自己的系统。',
    image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=900&q=80',
    size: 'project--tall',
  },
  {
    title: 'BUILD TO SELL',
    type: '商业化思考',
    note: '不止做 demo，关注能被使用、能持续运转的产品设计。',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1100&q=80',
    size: 'project--regular',
  },
]

const strengths = [
  ['01', '长期主义', '把训练、学习与创造放进一个长期的节奏里，不回避过程中的阵痛。'],
  ['02', '团队领导', '作为队长经历真实比赛与协作，知道如何在压力下为集体负责。'],
  ['03', 'AI 产品化', '善用 Agent、开源项目与工具，把想法推进到可运行的原型。'],
  ['04', '行动密度', '在绿茵场、健身房与电脑前保持同一种专注：持续做，持续迭代。'],
]

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>
}

function GlowCard({ children, className, backgroundColor = '#11140e' }) {
  return (
    <BorderGlow
      className={className}
      backgroundColor={backgroundColor}
      edgeSensitivity={26}
      glowColor="78 92 69"
      borderRadius={0}
      glowRadius={24}
      glowIntensity={0.72}
      coneSpread={22}
      fillOpacity={0.24}
      colors={['#d9fa63', '#7cae1d', '#314d11']}
    >
      {children}
    </BorderGlow>
  )
}

function FloatingNav() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById('nav-sentinel')
    if (!sentinel) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(!entry.isIntersecting && entry.boundingClientRect.top < 88),
      { rootMargin: '-88px 0px 0px 0px', threshold: 0 },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <nav className={`floating-nav${isVisible ? ' is-visible' : ''}`} aria-label="页面导航" aria-hidden={!isVisible}>
      <a className="brand" href="#home" tabIndex={isVisible ? 0 : -1}>MG<span>.</span></a>
      <div className="nav-links">
        <a href="#about" tabIndex={isVisible ? 0 : -1}>关于我</a>
        <a href="#projects" tabIndex={isVisible ? 0 : -1}>项目</a>
        <a href="#strengths" tabIndex={isVisible ? 0 : -1}>优势</a>
      </div>
      <a className="contact-button" href="#contact" tabIndex={isVisible ? 0 : -1}>联系我 <Arrow /></a>
    </nav>
  )
}

function AmbientBackdrop() {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const showBackdrop = () => setIsReady(true)
    const supportsIdleCallback = 'requestIdleCallback' in window
    const handle = supportsIdleCallback
      ? window.requestIdleCallback(showBackdrop, { timeout: 2800 })
      : window.setTimeout(showBackdrop, 1600)

    return () => {
      if (supportsIdleCallback) window.cancelIdleCallback(handle)
      else window.clearTimeout(handle)
    }
  }, [])

  return (
    <div className="grainient-backdrop" aria-hidden="true">
      {isReady && (
        <Suspense fallback={null}>
          <Grainient
            color1="#588c0a"
            color2="#000000"
            color3="#98a604"
            timeSpeed={0.18}
            colorBalance={0.0}
            warpStrength={1.0}
            warpFrequency={5.0}
            warpSpeed={2.0}
            warpAmplitude={50.0}
            blendAngle={0.0}
            blendSoftness={0.05}
            rotationAmount={500.0}
            noiseScale={2.0}
            grainAmount={0.1}
            grainScale={2.0}
            grainAnimated={false}
            contrast={1.5}
            gamma={1.0}
            saturation={1.0}
            centerX={0.0}
            centerY={0.0}
            zoom={0.9}
            maxDpr={1.25}
            maxFps={30}
          />
        </Suspense>
      )}
    </div>
  )
}

function FooterVideo() {
  const videoRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShouldLoad(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px 450px 0px' },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!shouldLoad || !videoRef.current) return
    const video = videoRef.current
    video.load()
    video.play().catch(() => {})
  }, [shouldLoad])

  return (
    <video ref={videoRef} className="footer-video" autoPlay muted loop playsInline preload="none" aria-hidden="true">
      {shouldLoad && <source src="./penalty-celebration-web.mp4" type="video/mp4" />}
    </video>
  )
}

function App() {
  const appRef = useRef(null)

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add({
      reduceMotion: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 901px)',
    }, (context) => {
      const { reduceMotion, desktop } = context.conditions
      if (reduceMotion) return undefined

      const select = gsap.utils.selector(appRef)
      const heroTiles = select('.hero .collage-tile')
      const heroTitleWords = select('.hero-title-word')
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } })

      intro
        .fromTo(heroTiles,
          { autoAlpha: 0, yPercent: 26, scale: 1.12, clipPath: 'inset(100% 0 0 0)', willChange: 'transform, opacity, clip-path' },
          { autoAlpha: 1, yPercent: 0, scale: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.35, ease: 'expo.out', stagger: { each: 0.075, from: 'random' } },
          0,
        )
        .fromTo(select('.hero-wash'), { autoAlpha: 0.9 }, { autoAlpha: 1, duration: 1.7 }, 0)
        .fromTo(select('.hero .nav'), { autoAlpha: 0, y: -38 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.52)
        .fromTo(select('.hero-eyebrow'), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.85 }, 0.76)
        .fromTo(heroTitleWords,
          { autoAlpha: 0, yPercent: 118, scaleY: 0.58, scaleX: 1.12, transformOrigin: '0% 100%', willChange: 'transform, opacity' },
          { autoAlpha: 1, yPercent: 0, scaleY: 1, scaleX: 1, duration: 1.55, ease: 'expo.out', stagger: 0.12 },
          0.93,
        )
        .fromTo(select('.hero-bottom'), { autoAlpha: 0, y: 38, willChange: 'transform, opacity' }, { autoAlpha: 1, y: 0, duration: 1.05 }, 1.62)
        .set([...heroTiles, ...heroTitleWords, ...select('.hero-bottom')], { clearProps: 'willChange' }, 2.72)

      select('.motion-section').forEach((section) => {
        const title = section.querySelector('.motion-title')
        const copy = section.querySelectorAll('.motion-copy')
        const cards = section.querySelectorAll('.motion-card')
        const motionItems = [title, ...copy, ...cards].filter(Boolean)
        const timeline = gsap.timeline({
          defaults: { ease: 'power4.out' },
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        })

        if (title) {
          timeline.fromTo(title,
            { autoAlpha: 0, yPercent: 120, scaleY: 0.6, transformOrigin: '0% 100%', willChange: 'transform, opacity' },
            { autoAlpha: 1, yPercent: 0, scaleY: 1, duration: 1.45, ease: 'expo.out' },
          )
        }

        if (copy.length) {
          timeline.fromTo(copy,
            { autoAlpha: 0, y: 46, willChange: 'transform, opacity' },
            { autoAlpha: 1, y: 0, duration: 1.05, stagger: 0.1 },
            title ? '<0.22' : 0,
          )
        }

        if (cards.length) {
          timeline.fromTo(cards,
            { autoAlpha: 0, y: 88, scale: 0.94, willChange: 'transform, opacity' },
            { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, stagger: { each: 0.12, from: 'start' } },
            copy.length || title ? '<0.12' : 0,
          )
        }

        timeline.set(motionItems, { clearProps: 'willChange' })
      })

      if (desktop) {
        const heroCollage = select('.hero-collage')
        const heroTitle = select('.hero-title')
        gsap.timeline({
          scrollTrigger: {
            trigger: select('.hero')[0],
            start: 'top top',
            end: 'bottom top',
            scrub: 1.15,
            onToggle: self => gsap.set([...heroCollage, ...heroTitle], { willChange: self.isActive ? 'transform' : 'auto' }),
          },
        })
          .to(heroCollage, { yPercent: 12, scale: 1.045, ease: 'none' }, 0)
          .to(heroTitle, { yPercent: -9, scale: 0.96, ease: 'none' }, 0)

        select('.project .motion-media').forEach((image) => {
          gsap.fromTo(image,
            { yPercent: 9, scale: 1.14 },
            {
              yPercent: -9,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: {
                trigger: image.closest('.project'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
                onToggle: self => gsap.set(image, { willChange: self.isActive ? 'transform' : 'auto' }),
              },
            },
          )
        })
      }
      return undefined
    })

    return () => media.revert()
  }, { scope: appRef })

  return (
    <main ref={appRef}>
      <FloatingNav />
      <section className="hero" id="home">
        <div className="hero-collage" aria-hidden="true">
          <div className="collage-tile tile-field"><img src="https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=800&q=75" alt="" decoding="async" fetchPriority="high" /></div>
          <div className="collage-tile tile-training"><img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=640&q=75" alt="" decoding="async" fetchPriority="low" /></div>
          <div className="collage-tile tile-code"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=75" alt="" decoding="async" fetchPriority="low" /></div>
          <div className="collage-tile tile-portrait"><img src="./avatar.jpg" alt="" decoding="async" fetchPriority="high" /></div>
          <div className="collage-tile tile-video">
            <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=75" alt="" decoding="async" fetchPriority="low" />
          </div>
          <div className="collage-tile tile-night"><img src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=640&q=75" alt="" decoding="async" fetchPriority="low" /></div>
          <div className="collage-tile tile-sprint"><img src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=75" alt="" decoding="async" fetchPriority="low" /></div>
          <div className="collage-tile tile-detail"><img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=960&q=75" alt="" decoding="async" fetchPriority="low" /></div>
        </div>
        <div className="hero-wash" />
        <div className="grain" />
        <nav className="nav shell">
          <a className="brand" href="#home" aria-label="返回首页">MG<span>.</span></a>
          <div className="nav-links">
            <a href="#about">关于我</a>
            <a href="#projects">项目</a>
            <a href="#strengths">优势</a>
          </div>
          <a className="contact-button" href="#contact">联系我 <Arrow /></a>
        </nav>

        <div className="hero-content shell">
          <p className="hero-eyebrow">山东科技大学 / 校足球队 / AI Vibecoder</p>
          <h1 className="hero-title">
            <span className="hero-title-line"><span className="hero-title-word">用</span><span className="hero-title-word hero-title-word--accent">自律</span></span>
            <span className="hero-title-line"><span className="hero-title-word">定义自己</span></span>
          </h1>
          <div className="hero-bottom">
            <p>在绿茵场训练身体<br />在电脑前把想法变成作品</p>
            <a className="scroll-link" href="#about">认识马哥 <span>↗</span></a>
          </div>
        </div>
      </section>

      <div className="post-hero">
        <AmbientBackdrop />

        <div className="post-hero-content">
          <span className="nav-sentinel" id="nav-sentinel" aria-hidden="true" />

          <section className="about shell motion-section" id="about">
            <p className="motion-title" aria-hidden="true">PROFILE</p>
            <GlowCard className="about-stamp-card motion-card" backgroundColor="#10120e">
              <div className="about-stamp-content">
                <img src="./avatar.jpg" alt="马哥的个人照片" loading="lazy" decoding="async" />
                <div className="about-stamp-shade" />
                <span>PROFILE</span><strong>马哥</strong><i>MG</i>
              </div>
            </GlowCard>

            <div className="about-copy motion-copy">
              <p className="section-kicker">不止一种身份</p>
              <h2>大学生、<br />球员、创造者。</h2>
              <p className="body-copy">我是一名山东科技大学的在校大学生，也是一个狂热的足球爱好者和 AI Vibecoder。比起只研究工具本身，我更享受把一个模糊的想法做成真正可以运行，甚至可以盈利的产品。</p>
              <div className="about-links">
                <a href="#contact">发起交流 <Arrow /></a>
                <span>super.god.ma.10@gmail.com</span>
              </div>
            </div>

            <div className="metric-grid">
              <GlowCard className="metric-card motion-card"><div className="metric-card-content"><strong>19</strong><span>岁</span><p>保持好奇，持续生长</p></div></GlowCard>
              <GlowCard className="metric-card motion-card"><div className="metric-card-content"><strong>03</strong><span>种身份</span><p>学生 / 球员 / 创造者</p></div></GlowCard>
              <GlowCard className="metric-card motion-card"><div className="metric-card-content"><strong>∞</strong><span>次迭代</span><p>从想法到能用的东西</p></div></GlowCard>
              <GlowCard className="metric-card motion-card"><div className="metric-card-content"><strong>1%</strong><span>每天</span><p>自律是长期的复利</p></div></GlowCard>
            </div>
          </section>

          <section className="honors motion-section">
            <div className="shell honors-inner">
              <p className="motion-title" aria-hidden="true">ACHIEVEMENTS</p>
              <p>一些已经发生的事</p>
              <div className="honor-rail">
                <GlowCard className="honor-card motion-card"><article><b>省级</b><span>山东省优秀学生干部</span><small>2025</small></article></GlowCard>
                <GlowCard className="honor-card motion-card"><article><b>特等奖</b><span>全国三维数字化文化设计大赛 - 山东省</span><small>第十八届</small></article></GlowCard>
                <GlowCard className="honor-card motion-card"><article><b>最佳射手</b><span>烟台市“市长杯”足球联赛</span><small>队长</small></article></GlowCard>
                <GlowCard className="honor-card motion-card"><article><b>冠军</b><span>山东科技大学乙级足球联赛</span><small>最佳射手</small></article></GlowCard>
              </div>
            </div>
          </section>

          <section className="projects shell motion-section" id="projects">
            <p className="motion-title" aria-hidden="true">SELECTED WORK</p>
            <div className="projects-heading motion-copy">
              <p className="section-kicker">选择正在进行的方向</p>
              <h2>项目不是陈列，<br />而是下一次出发。</h2>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <GlowCard className={`project motion-card ${project.size}`} key={project.title} backgroundColor="#12150e">
                  <article className="project-content">
                    <img className="motion-media" src={project.image} alt="" loading="lazy" decoding="async" fetchPriority="low" />
                    <div className="project-cover" />
                    <div className="project-meta"><span>{project.type}</span><Arrow /></div>
                    <div className="project-caption"><h3>{project.title}</h3><p>{project.note}</p></div>
                  </article>
                </GlowCard>
              ))}
            </div>
          </section>

          <section className="strengths motion-section" id="strengths">
            <div className="shell strengths-inner">
              <p className="motion-title" aria-hidden="true">CAPABILITIES</p>
              <div className="strengths-intro motion-copy">
                <p className="section-kicker">我相信的能力结构</p>
                <h2>把意志，<br />变成行动。</h2>
                <p>每一项能力都不是标签，而是我在真实训练、比赛和创作里反复验证过的习惯。</p>
              </div>
              <div className="strength-list">
                {strengths.map(([num, name, desc]) => (
                  <GlowCard className="strength-card motion-card" key={num}>
                    <article className="strength-card-content"><span>{num}</span><h3>{name}</h3><p>{desc}</p><i>↗</i></article>
                  </GlowCard>
                ))}
              </div>
            </div>
          </section>

          <section className="manifesto shell motion-section">
            <p className="motion-title" aria-hidden="true">MANIFESTO</p>
            <blockquote className="motion-copy">“永远不要忘记<br />成长中的阵痛。”</blockquote>
            <span>在学业、体育与生活的起伏里，我仍然选择向前。</span>
          </section>

          <footer id="contact" className="motion-section">
            <FooterVideo />
            <div className="footer-video-overlay" aria-hidden="true" />
            <div className="contact-orbit motion-title" aria-hidden="true">LET'S / MAKE / IT / REAL / LET'S / MAKE / IT / REAL /</div>
            <div className="shell footer-inner motion-copy">
              <p>有一个值得做的想法？</p>
              <a href="mailto:super.god.ma.10@gmail.com">一起聊聊 <Arrow /></a>
              <div className="footer-meta"><span>© 2026 马哥 / MG</span><span>super.god.ma.10@gmail.com</span><a href="#home">回到顶部 ↗</a></div>
            </div>
          </footer>
        </div>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
