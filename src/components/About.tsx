import { SectionBar } from './SectionBar'
import { SectionHeading } from './SectionHeading'

const skills = [
  {
    label: '产品',
    detail: '从问题定义到可用版本',
  },
  {
    label: '前端',
    detail: 'React · TypeScript · 交互与视觉',
  },
  {
    label: '后端',
    detail: 'API · 数据 · 服务部署',
  },
  {
    label: 'AI 应用',
    detail: '模型接入 · 工作流 · 产品化',
  },
]

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <SectionBar index="03" label="About" note="Profile" />

      <div className="container section-content">
        <SectionHeading
          title="关于"
          id="about-title"
          intro="十二年的工程经验，最后落在两件事上：把问题想清楚，把东西做出来。"
        />

        <div className="about-grid">
          <div className="about-statement">
            <p className="about-lead">
              做了 12 年工程，最喜欢的仍然是：把一个模糊的想法，变成别人可以打开来用的东西。
            </p>

            <div className="about-seal-row">
              <span className="about-seal" aria-hidden="true">
                石
              </span>
              <span className="about-seal-note">
                STONE SUN
                <br />
                PORTFOLIO 2026
              </span>
            </div>

            <p className="about-alias">
              曾用名「重案组之虎」，致敬《逃学威龙》里的吴孟达。名字退休了，做产品的手艺还在。
            </p>
          </div>

          <div className="about-body">
            <p>
              我写过后端服务，也做过前端界面，参与过从 0 到 1
              的产品。现在更常一个人走完整条路：想清楚问题、画出界面、写完代码、部署上线，再根据真实使用继续改。
            </p>
            <p>
              我关心的不是多一个功能，而是能不能少一步操作。好的产品应该让人更快地完成一件事，然后离开。
            </p>

            <dl className="skills">
              {skills.map((skill) => (
                <div className="skill" key={skill.label}>
                  <dt>{skill.label}</dt>
                  <dd>{skill.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
