import React from 'react'
import logo from '../img/logo.svg'
import styles from './Logo.module.css'

function Logo (){
    return (
      <div className={styles.logo}>
          <img src={logo} className={styles.logoImg} width="38px" height="38px" alt="Logo ícone" />
          <p className={styles.logoTitulo} >Cine Wiki</p>
      </div>
    )
}

export default Logo