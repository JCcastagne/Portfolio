import './Resume.css'

import resume_hero_colored from '../../img/resume_hero_colored.svg'
import arrow_top_right_light from '../../img/icons/arrow_top_right_light.svg'

export default function Resume () {
  return (
    <div className='Resume'>
      <header className='resume-header'>
        <h1>
          <img src={resume_hero_colored} alt='Resume' className='resume_hero' />
        </h1>
      </header>

      <div className='details'>
        <div className='resume-main'>
          <section className='work'>
            <h2 className='header'>Experience</h2>

            <div className='jobs'>
              <article className='job'>
                <div className='title'>
                  <h3 className='name'>
                    Department of Fisheries and Oceans (DFO, Gov. of Canada)
                  </h3>
                  <p className='position'>
                    Software Solutions Analyst (IT-02)
                  </p>
                  <p className='date'>Aug 2025 — Present</p>
                </div>
                <ul className='responsibilities'>
                  <li>
                    Develop and maintain the public-facing Enterprise Grant and
                    Contribution System (EGCS) using .NET 8 (MVC), Microsoft
                    Dataverse, and Power Apps, modernizing the grant application
                    process from paper-based to digital and improving service
                    delivery.
                  </li>
                  <li>
                    Provide technical guidance on solution design, development,
                    testing, integration, and deployment for EGCS, supporting
                    program officers and stakeholders.
                  </li>
                  <li>
                    Led the mobile responsiveness initiative for EGCS by analyzing
                    application architecture, defining technical requirements,
                    decomposing work into deliverable stories, estimating effort
                    and timelines, coordinating implementation activities, and
                    tracking project progress.
                  </li>
                  <li>
                    Mentored team members on mobile-first development practices,
                    delivered technical presentations on responsive design
                    approaches, and conducted code reviews to support consistent
                    implementation across the application.
                  </li>
                  <li>
                    Configure and manage CI/CD and release pipelines using Azure
                    DevOps, Power Apps, and Kubernetes, supporting application
                    deployment across development and production environments.
                  </li>
                  <li>
                    Establish coding standards, Git workflows, and architecture
                    documentation, improving code quality, consistency, and team
                    efficiency.
                  </li>
                  <li>
                    Communicate project status, milestones, and technical
                    decisions to management and stakeholders throughout
                    development.
                  </li>
                </ul>
              </article>

              <article className='job'>
                <div className='title'>
                  <h3 className='name'>The Interactive Abode</h3>
                  <p className='position'>Frontend Developer</p>
                  <p className='date'>May 2023 — Mar 2024</p>
                </div>
                <ul className='responsibilities'>
                  <li>
                    Developed cross-platform Android/iOS mobile app from scratch,
                    including front-end features from the existing web app;
                    launched on Apple and Google App Stores.
                  </li>
                  <li>
                    Collaborated with project managers on technical solutions,
                    issue resolution, product launch, and evaluation of emerging
                    technologies.
                  </li>
                </ul>
              </article>

              <article className='job'>
                <div className='title'>
                  <h3 className='name'>Applauz</h3>
                  <p className='position'>Full Stack Developer</p>
                  <p className='date'>Nov 2022 — Jan 2023</p>
                </div>
                <ul className='responsibilities'>
                  <li>
                    Resolved bugs, implemented new features, and improved
                    functionality across web and mobile applications.
                  </li>
                  <li>Created administrative dashboard to manage customer data.</li>
                </ul>
              </article>

              <article className='job'>
                <div className='title'>
                  <h3 className='name'>Vuzec Inc</h3>
                  <p className='position'>
                    Senior Frontend Developer & UI/UX Designer
                  </p>
                  <p className='date'>May 2022 — Oct 2022</p>
                </div>
                <ul className='responsibilities'>
                  <li>
                    Fully model and develop custom web3 applications for buying,
                    selling and exchanging financial assets. Fully engineer UI/UX
                    prototypes for company solutions.
                  </li>
                  <li>
                    Created fully reusable and responsive React/NextJS trading
                    application with custom components, forms, and hooks.
                  </li>
                </ul>
              </article>

              <article className='job'>
                <div className='title'>
                  <h3 className='name'>Applied Client Project</h3>
                  <p className='position'>
                    Design Lead and Full Stack Developer
                  </p>
                  <p className='date'>Jan 2021 — Apr 2022</p>
                </div>
                <ul className='responsibilities'>
                  <li>
                    Developed Android/iOS social media app with a team to connect
                    tenants.
                  </li>
                  <li>
                    Guided team through complete UI/UX process: research,
                    information architecture, wireframing, prototyping, testing,
                    and iterations.
                  </li>
                </ul>
              </article>

              <article className='job'>
                <div className='title'>
                  <h3 className='name'>Fiverr</h3>
                  <p className='position'>Freelance UI/UX Designer</p>
                  <p className='date'>Apr 2021 — May 2023</p>
                </div>
              </article>
            </div>
          </section>

          <section className='awards-achievements'>
            <h2 className='header'>Awards and achievements</h2>

            <ul className='awards'>
              <li className='award'>
                <p className='position'>
                  Algonquin College ReAction 2022 Showcase Awards - 1st
                  Place winner
                </p>
                <p className='date'>Apr 2022</p>
              </li>

              <li className='award'>
                <p className='position'>
                  Dean’s Honour List for Academic Excellence - 4/4
                </p>
                <p className='date'>2020-2022</p>
              </li>

              <li className='award'>
                <p className='position'>Class Representative</p>
                <p className='date'>Jan 2021, Sept 2021, Jan 2022</p>
              </li>

              <li className='award'>
                <p className='position'>ESL Teaching Certificate - TESOL</p>
                <p className='date'>2018</p>
              </li>
            </ul>
          </section>
        </div>
        <div className='resume-sidebar'>
          <section className='education'>
            <h2 className='header'>Education</h2>
            <div className='title'>
              <h3 className='name'>Algonquin College</h3>
              <p className='position'>Mobile Application Development and Design</p>
              <p className='date'>Sep 2020 — Apr 2022</p>
            </div>
            <ul className='resume-list'>
              <li>College Diploma, GPA: 4.0</li>
              <li>
                Cross-Platform Application Development, JS Application
                Development, User Experience Design, User Interface Design,
                Android/iOS Development
              </li>
            </ul>
          </section>

          <section className='skills'>
            <h2 className='header'>Skills</h2>
            <ul className='resume-list'>
              <li>Full-Stack Development</li>
              <li>Frontend and Backend Development</li>
              <li>UI/UX Design and Development</li>
              <li>Management &amp; Project Management</li>
              <li>Communication and Collaboration</li>
              <li>Agile and Scrum-Based Development</li>
            </ul>
          </section>

          <section className='technical-skills'>
            <h2 className='header'>Technical skills</h2>
            <ul className='resume-list'>
              <li>React Native, ReactJS, NextJS</li>
              <li>NodeJS, ExpressJS, MongoDB, Firebase</li>
              <li>C#, JavaScript, TypeScript, HTML, CSS, SASS</li>
              <li>REST APIs, API Integration</li>
              <li>
                .NET 8 (MVC), Microsoft Dataverse, Microsoft Power Apps, Power
                Platform
              </li>
              <li>Azure DevOps, Kubernetes, CI/CD, Git</li>
              <li>Web Accessibility (WCAG 2.1 AA), Responsive Web Development</li>
              <li>Web3, EthersJS</li>
              <li>Adobe Suite, Figma, Affinity Suite</li>
              <li>
                Visual Design, Interactive Prototyping, Wireframing, User Flows,
                Mockups
              </li>
              <li>
                User Research, Usability Testing, Information Architecture
              </li>
            </ul>
          </section>

          <section className='languages'>
            <h2 className='header'>Languages</h2>
            <dl className='language-list'>
              <div>
                <dt>English</dt>
                <dd>Native proficiency</dd>
              </div>
              <div>
                <dt>French</dt>
                <dd>Native proficiency</dd>
              </div>
              <div>
                <dt>Japanese</dt>
                <dd>Elementary proficiency</dd>
              </div>
              <div>
                <dt>Tagalog</dt>
                <dd>Elementary proficiency</dd>
              </div>
            </dl>
          </section>
          <a
            className='resume-download'
            href='https://drive.google.com/file/d/1Y69oZh3mHmJ0-x2PM4wO17jFRjotH7Bg/view?usp=drivesdk'
            target='_blank'
            rel='noopener noreferrer'
          >
            Download PDF
            <img src={arrow_top_right_light} alt='' aria-hidden='true' />
          </a>
        </div>
      </div>
    </div>
  )
}
