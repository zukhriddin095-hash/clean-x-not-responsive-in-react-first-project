import { Fragment } from 'react'
import logo from '../../assets/logo.png'
import Button from '../buttons/Button'
import './header.css'

function Header() {
	return (
		<Fragment>
			<div className='header'>
				<nav className='header-navbar'>
					<a href='/' className='nav-ink'>
						<img src={logo} alt='logo' />
					</a>
					<a href='/' className='nav-link'>
						Home
					</a>
					<a href='/' className='nav-link'>
						About
					</a>
					<a href='/' className='nav-link'>
						Services
					</a>
					<a href='/' className='nav-link'>
						Articles
					</a>
					<a href='/' className='nav-link'>
						Contact
					</a>
				</nav>
				<div className='header-btn'>
					<a href='/'>Cart(0)</a>
					<Button
						text={'Get a free quote'}
						padding={'small'}
						color={'primary'}
					/>
				</div>
			</div>
		</Fragment>
	)
}

export default Header
