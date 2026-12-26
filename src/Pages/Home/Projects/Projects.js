import { Link } from 'react-router-dom'
import Atropos from 'atropos/react'

import './Projects.css'
import 'atropos/css'

import arrow_top_right from '../../../img/icons/arrow_top_right.svg'

export default function Projects () {
  return (
    <div className='Projects'>
      <Atropos
        component={Link}
        to='work/vuzec'
        activeOffset={20}
        shadowScale={1.05}
        className='hoverContainer'
      >
        <div className='project' id='Vuzec'>
          <div className='title'>
            <p>Vuzec</p>
            <img src={arrow_top_right} alt='' aria-hidden='true' />
          </div>
          <div className='chips'>
            <p>Dev</p>
            <p>Design</p>
            <p>App</p>
          </div>
          <p>Web3 asset trading platform</p>
        </div>
      </Atropos>

      <Atropos
        component={Link}
        to='work/applauz'
        activeOffset={20}
        shadowScale={1.05}
        className='hoverContainer'
      >
        <div className='project' id='Applauz'>
          <div className='title'>
            <p>Applauz (NDA)</p>
            <img src={arrow_top_right} alt='' aria-hidden='true' />
          </div>
          <div className='chips'>
            <p>Dev</p>
            <p>App</p>
            <p>Web</p>
          </div>
          <p>Social HR tool</p>
        </div>
      </Atropos>

      <Atropos
        component={Link}
        to='work/fiverr'
        activeOffset={20}
        shadowScale={1.05}
        className='hoverContainer'
      >
        <div className='project' id='Fiverr'>
          <div className='title'>
            <p>Fiverr</p>
            <img src={arrow_top_right} alt='' aria-hidden='true' />
          </div>
          <div className='chips'>
            <p>Design</p>
            <p>App</p>
            <p>App</p>
          </div>
          <p>Freelance UI/UX design</p>
        </div>
      </Atropos>

      <Atropos
        component={Link}
        to='work/smarttenant'
        activeOffset={20}
        shadowScale={1.05}
        className='hoverContainer'
      >
        <div className='project' id='SmartTenant'>
          <div className='title'>
            <p>SmartTenant</p>
            <img src={arrow_top_right} alt='' aria-hidden='true' />
          </div>
          <div className='chips'>
            <p>App</p>
            <p>Design</p>
            <p>Dev</p>
          </div>
          <p>Social property management</p>
        </div>
      </Atropos>
    </div>
  )
}
