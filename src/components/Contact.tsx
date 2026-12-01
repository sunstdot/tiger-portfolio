import { ArrowUpRight } from './Icons'
import { SectionBar } from './SectionBar'

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <SectionBar
        index="04"
        label="Contact"
        note="Email / GitHub"
        invert
      />

      <div className="container contact-inner">
        <div className="contact-copy">
          <h2 id="contact-title">
            有想法，
            <br />
            聊聊
            <span className="title-mark" aria-hidden="true" />
          </h2>
          <p className="contact-note">
            产品合作、技术交流，或者只是打个招呼。邮件通常回复得最快。
          </p>
        </div>

        <div className="contact-side">
          <p className="contact-label">EMAIL</p>
          <a className="contact-email" href="mailto:sunshitao2@gmail.com">
            sunshitao2@gmail.com
            <ArrowUpRight width={24} height={24} />
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/sunstdot"
              target="_blank"
              rel="noreferrer noopener"
            >
              GitHub
              <ArrowUpRight width={13} height={13} />
            </a>
            <a href="#top">回到顶部 ↑</a>
          </div>
        </div>
      </div>

      <span className="contact-ghost" aria-hidden="true">
        SS
      </span>
    </section>
  )
}
