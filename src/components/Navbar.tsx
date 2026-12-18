import './Navbar.css'
import logo from '../assets/images/logo.png'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { LanguageContext } from '../contexts/LanguageContext'
import useCurrentLanguage from '../hooks/useCurrentLanguage'

function Navbar() {

  const currentLanguage = useCurrentLanguage()
  const languageContext = useContext(LanguageContext)

  const selectLanguage = (lang: string) => {
    languageContext.setLanguage(lang)
  }

  return (
    <>
      <nav className='navbar'>
        <Link to={"/"}><img src={logo} className='navbar__image' /></Link>
          {/* <p className='navbar__text'>{currentLanguage.navbar}</p> */}
          <ul className='navbar__listing'>
            <li><Link to={"/members"} className='navbar__link'>Membres du groupe</Link></li>
            <li><Link to={"/representations"} className='navbar__link'>Nos représentations</Link></li>
            <li><Link to={"/realisations"} className='navbar__link'>Nos réalisations</Link></li>
            <li>
                <select className='language__select' onChange={(e) => {selectLanguage(e.target.value)}}>
                    <option value="fr">Français 🇫🇷</option>
                    <option value="en">English 🇬🇧</option>
                </select>
            </li>
          </ul>
      </nav>
    </>
  )
}

export default Navbar
