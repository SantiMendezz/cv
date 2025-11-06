import React from 'react'

import styles from '../../css/proyectos.module.css'

import UNNE from '/img/LogoUnne_solo.png'
import quorum from '/img/quorum.png';
import asistencia from '/img/asistencia.jpg';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export const Proyectos = () => {
  return (
    <div className={styles['proyectos-container']} id='proyectos'>
      <h2>Proyectos</h2>

      <div className={styles['proyectos-item']}>
        <img src={quorum} className={styles['imagen-proyecto']} alt='Imagen de proyecto control hardware' />
        <div className={styles['proyectos-data']}>
          <h3>Votación de Asamblea Universitaria - Rectorado UNNE</h3>
          <p className={styles['proyectos-desc']}>Web app que permite realizar la gestión de la votación de Asamblea Ordinaria de la UNNE, usado por primera vez en 2025.</p>
          <p><span>Tecnologías:</span> HTML - CSS - JS - React - Express - Node JS - MySQL - Git</p>
          <a href='https://www.linkedin.com/posts/santiago-m%C3%A9ndez-1a8702214_react-nodejs-mysql-activity-7345990500643921920-geYV?utm_source=share&utm_medium=member_desktop&rcm=ACoAADY1opABi2TQWSJ7_X9tlZf_LfIGxmkFp24' target='_blank' rel='noopener noreferrer'>
            <FaLinkedin className={styles["home-icon"]} />
          </a>
          {/* <div>
            <p><span>Links:</span></p>
            <a href="https://github.com/SantiMendezz" className={styles['proyectos-link']} target="_blank" rel="noopener noreferrer">
              <FaGithub className={styles['proyectos-icon']} />
            </a>
          </div> */}
        </div>
      </div>
      <div className={styles['proyectos-item']}>
        <img src={asistencia} className={styles['imagen-proyecto']} alt='Imagen de acreditaciones' />
        <div className={styles['proyectos-data']}>
          <h3>Acreditaciones para eventos - Rectorado UNNE</h3>
          <p className={styles['proyectos-desc']}>Web app que permite realizar la gestión de las acreditaciones para eventos, usado por primera vez en el 3° Congreso de Educación y Tecnologías del Mercosur de 2025 de la UNNE.</p>
          <p><span>Tecnologías:</span> HTML - CSS - JS - React - Express - Node JS - MySQL - Git</p>
          <a href='https://www.linkedin.com/posts/santiago-m%C3%A9ndez-1a8702214_hace-poco-tiempo-con-mi-compa%C3%B1ero-alexis-activity-7380962718691803136-e8ak?utm_source=share&utm_medium=member_desktop&rcm=ACoAADY1opABi2TQWSJ7_X9tlZf_LfIGxmkFp24' target='_blank' rel='noopener noreferrer'>
            <FaLinkedin className={styles["home-icon"]} />
          </a>
          {/* <div>
            <p><span>Links:</span></p>
            <a href="https://github.com/SantiMendezz" className={styles['proyectos-link']} target="_blank" rel="noopener noreferrer">
              <FaGithub className={styles['proyectos-icon']} />
            </a>
          </div> */}
        </div>
      </div>

    </div>
  )
}
