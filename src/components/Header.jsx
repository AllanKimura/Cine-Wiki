import React from 'react'
import Logo from './Logo.jsx'
import styles from './Header.module.css'

function Header() {
    return (
      <header>
        <nav>
          <Logo />
          <ul className={styles.menu} >
            <li className={styles.menuItem}>Filmes</li>
            <li className={styles.menuItem}>Séries</li>
            <li className={styles.menuItem}>Celebridades</li>
          </ul>
        </nav>
      </header>
    )
}

export default Header