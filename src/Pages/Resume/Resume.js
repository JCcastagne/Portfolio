import './Resume.css'

import resume_hero_colored from '../../img/resume_hero_colored.svg'
import arrow_top_right_light from '../../img/icons/arrow_top_right_light.svg'

export default function Resume () {
  return (
    <div className='Resume'>
      <img src={resume_hero_colored} alt='resume' className='resume_hero' />

      <div className='details'>
        <div className='side'>
          <section className='education'>
            <p className='header'>Education</p>
            <div className='title'>
              <div>
                <p className='name'>Algonquin College</p>
              </div>
              <p className='position'>Mobile Application Development and Design</p>
              <p className='date'>Sep 2020 — Apr 2022</p>
            </div>
            <ul>
              <li>College Diploma, GPA: 4.0</li>
              <li>
                Cross-Platform Application Development, JS Application
                Development, User Experience Design, User Interface Design,
                Android/iOS Development
              </li>
            </ul>
          </section>

          <section className='skills'>
            <p className='header'>Skills</p>
            <ul>
              <li>Full-Stack Development</li>
              <li>Frontend and Backend Development</li>
              <li>UI/UX Design and Development</li>
              <li>Management &amp; Project Management</li>
              <li>Communication and Collaboration</li>
              <li>Agile and Scrum-Based Development</li>
            </ul>
          </section>

          <section className='technical-skills'>
            <p className='header'>Technical</p>
            <ul>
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
            <p className='header'>Languages</p>
            <ul>
              <li>English — Native proficiency</li>
              <li>French — Native proficiency</li>
              <li>Japanese — Elementary proficiency</li>
              <li>Tagalog — Elementary proficiency</li>
            </ul>
          </section>

          <section className='download'>
            <p className='header'>Download</p>
            <a
              href='https://drive.google.com/file/d/1Y69oZh3mHmJ0-x2PM4wO17jFRjotH7Bg/view?usp=drivesdk'
              target='_blank'
              rel='noopener noreferrer'
            >
              Download PDF <img src={arrow_top_right_light} alt='arrow' />
            </a>
          </section>
        </div>

        <div className='side'>
          <section className='work'>
            <p className='header'>Work</p>

            <div className='jobs'>
              <div className='job'>
                <div className='title'>
                  <div>
                    <p className='name'>
                      Department of Fisheries and Oceans (DFO, Gov. of Canada)
                    </p>
                    <p className='position'>
                      Software Solutions Analyst (IT-02)
                    </p>
                  </div>
                  <p className='date'>Aug 2025 — Present</p>
                </div>
                <p>
                  Develop and maintain the public-facing Enterprise Grant and
                  Contribution System (EGCS) using .NET 8 (MVC), Microsoft
                  Dataverse, and Power Apps, modernizing the grant application
                  process from paper-based to digital and improving service
                  delivery.
                </p>
                <p>
                  Provide technical guidance on solution design, development,
                  testing, integration, and deployment for EGCS, supporting
                  program officers and stakeholders.
                </p>
                <p>
                  Led the mobile responsiveness initiative for EGCS by analyzing
                  application architecture, defining technical requirements,
                  decomposing work into deliverable stories, estimating effort
                  and timelines, coordinating implementation activities, and
                  tracking project progress.
                </p>
                <p>
                  Mentored team members on mobile-first development practices,
                  delivered technical presentations on responsive design
                  approaches, and conducted code reviews to support consistent
                  implementation across the application.
                </p>
                <p>
                  Configure and manage CI/CD and release pipelines using Azure
                  DevOps, Power Apps, and Kubernetes, supporting application
                  deployment across development and production environments.
                </p>
                <p>
                  Establish coding standards, Git workflows, and architecture
                  documentation, improving code quality, consistency, and team
                  efficiency.
                </p>
                <p>
                  Communicate project status, milestones, and technical
                  decisions to management and stakeholders throughout
                  development.
                </p>
              </div>

              <div className='job'>
                <div className='title'>
                  <div>
                    <p className='name'>The Interactive Abode</p>
                    <p className='position'>Frontend Developer</p>
                  </div>
                  <p className='date'>May 2023 — Mar 2024</p>
                </div>
                <p>
                  Developed cross-platform Android/iOS mobile app from scratch,
                  including front-end features from the existing web app;
                  launched on Apple and Google App Stores.
                </p>
                <p>
                  Collaborated with project managers on technical solutions,
                  issue resolution, product launch, and evaluation of emerging
                  technologies.
                </p>
              </div>

              <div className='job'>
                <div className='title'>
                  <div>
                    <p className='name'>Applauz</p>
                    <p className='position'>Full Stack Developer</p>
                  </div>
                  <p className='date'>Nov 2022 — Jan 2023</p>
                </div>
                <p>
                  Resolved bugs, implemented new features, and improved
                  functionality across web and mobile applications.
                </p>
                <p>Created administrative dashboard to manage customer data.</p>
              </div>

              <div className='job'>
                <div className='title'>
                  <div>
                    <p className='name'>Vuzec Inc</p>
                    <p className='position'>
                      Senior Frontend Developer & UI/UX Designer
                    </p>
                  </div>
                  <p className='date'>May 2022 — Oct 2022</p>
                </div>
                <p>
                  Fully model and develop custom web3 applications for buying,
                  selling and exchanging financial assets. Fully engineer UI/UX
                  prototypes for company solutions.
                </p>
                <p>
                  Created fully reusable and responsive React/NextJS trading
                  application with custom components, forms, and hooks.
                </p>
              </div>

              <div className='job'>
                <div className='title'>
                  <div>
                    <p className='name'>Applied Client Project</p>
                    <p className='position'>
                      Design Lead and Full Stack Developer
                    </p>
                  </div>
                  <p className='date'>Jan 2021 — Apr 2022</p>
                </div>
                <p>
                  Developed Android/iOS social media app with a team to connect
                  tenants.
                </p>
                <p>
                  Guided team through complete UI/UX process: research,
                  information architecture, wireframing, prototyping, testing,
                  and iterations.
                </p>
              </div>

              <div className='job'>
                <div className='title'>
                  <div>
                    <p className='name'>Fiverr</p>
                    <p className='position'>Freelance UI/UX Designer</p>
                  </div>
                  <p className='date'>Apr 2021 — May 2023</p>
                </div>
              </div>
            </div>
          </section>

          <section className='awards-achievements'>
            <p className='header'>Awards</p>

            <div className='awards'>
              <div className='award'>
                <div className='title'>
                  <div>
                    <p className='position'>
                      Algonquin College ReAction 2022 Showcase Awards - 1st
                      Place winner
                    </p>
                  </div>
                  <p className='date'>Apr 2022</p>
                </div>
              </div>

              <div className='award'>
                <div className='title'>
                  <div>
                    <p className='position'>
                      Dean’s Honour List for Academic Excellence - 4/4
                    </p>
                  </div>
                  <p className='date'>2020-2022</p>
                </div>
              </div>

              <div className='award'>
                <div className='title'>
                  <div>
                    <p className='position'>Class Representative</p>
                  </div>
                  <p className='date'>Jan 2021, Sept 2021, Jan 2022</p>
                </div>
              </div>

              <div className='award'>
                <div className='title'>
                  <div>
                    <p className='position'>ESL Teaching Certificate - TESOL</p>
                  </div>
                  <p className='date'>2018</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
