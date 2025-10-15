import heroBside from '../../assets/hero-bside.png'
import Button from '../buttons/Button'
import './hero.css'

function Hero() {
	return (
		<div className='hero'>
			<div className='hero-aside'>
				<h1>Quality cleaning for your home</h1>
				<p>
					Condimentum mauris sit cursus amet id non neque pharetra nulla ornare
					sed facilisis senectus dapibus nibh ultrices eget suscipit aliquet et
					nulla magna lacus penatibus.
				</p>

				<Button
					color={'primary'}
					text={'Get a free quote'}
					padding={'medium'}
				/>
			</div>
			<div className='hero-bside'>
				<img src={heroBside} alt='' />
			</div>
		</div>
	)
}

export default Hero
