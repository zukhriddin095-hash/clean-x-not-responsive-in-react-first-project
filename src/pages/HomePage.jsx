import { Fragment } from 'react'
import About from '../components/about/About'
import Articukes from '../components/articules/Articukes'
import Contact from '../components/contact/Contact'
import Footer from '../components/footer/Footer'
import Header from '../components/header/Header'
import Hero from '../components/hero/Hero'
import Services from '../components/services/Services'

function HomePage() {
	return (
		<Fragment>
			<Header />
			<Hero />
			<About />
			<Services />
			<Articukes />
			<Contact />
			<Footer />
		</Fragment>
	)
}

export default HomePage
