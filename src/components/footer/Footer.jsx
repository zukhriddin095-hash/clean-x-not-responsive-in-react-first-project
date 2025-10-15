import footerTop from '../../assets/footer.png'
import logo from '../../assets/logo.png'
import Button from '../buttons/Button'
import './footer.css'

function Footer() {
	return (
		<div className='footer'>
			<div className='footer-top'>
				<div className='footer-top-title'>
					<h2>Quality cleaning for your home</h2>
					<p>
						Lorem ipsum dolor sit amet cteturdo adipiscing elit, sed do eiusmo.
					</p>
					<img src={footerTop} alt='footer' />
				</div>
				<div className='footer-top-contact'>
					<h5>Contact Us</h5>
					<address>
						1827 Nickel Road, Los Angeles, CA, 90017, United States
					</address>
					<a href='tel:+(414) 567 - 2109'>(414) 567 - 2109</a>
					<a href='mailto:contact@cleaning.com'>contact@cleaning.com</a>
				</div>
				<div className='footer-top-workday'>
					<h3>Hours</h3>
					<h5>Monday to Friday</h5>
					<p>6:00 AM - 9:00 PM</p>
					<h5>Saturday & Sunday</h5>
					<p>8:00 AM - 8:00 PM</p>
				</div>
				<div className='calling'>
					<h3>Get a free estimate</h3>
					<h5>(414) 567 - 2109</h5>
					<p>
						Lorem ipsum dolor sit amet ectetur adipiscing elit, sed do eiusmod.
					</p>
					<Button
						color={'primary'}
						text={'Request a free quote'}
						padding={'medium'}
					/>
				</div>
			</div>
			<div className='footer-bottom'>
				<div className='footer-bottom-logo'>
					<img src={logo} alt='logo' />
				</div>
				<div className='footer-bottom-title'>
					<h5>Copyright © Cleaning X | Designed by</h5>
					<a href='/'>BRIX Templates</a>
					<h4>- Powered by</h4>
					<a href='/'>Webflow</a>
					<a href='/'>Licenses</a>
				</div>
			</div>
		</div>
	)
}

export default Footer
