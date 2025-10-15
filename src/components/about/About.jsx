import card from '../../assets/about1.png'
import card1 from '../../assets/about2.png'
import card2 from '../../assets/about3.png'
import Button from '../buttons/Button'
import './about.css'

function About() {
	return (
		<div className='about'>
			<div className='about-title'>
				<h3>About Us</h3>
				<p>
					Sagittis nibh scelerisque vitae eget vulputate sem elementum sed neque
					nisi felis non ultrices massa id egestas quam velit pretium nu.
				</p>
			</div>
			<div className='about-cards'>
				<div className='about-cart'>
					<img src={card} alt='cart-photo' />
					<h5>1. Schedule online</h5>
					<p>
						Sagittis nibh scelerisque vitae egetolment vulputate sem elementum
						sed n.
					</p>
				</div>
				<div className='about-cart'>
					<img src={card1} alt='cart-photo' />
					<h5>2. Pay online easily</h5>
					<p>
						Vitae ut accumsan blandit ullamcorperolm suscipit dui gravida amet
						at nunc.
					</p>
				</div>
				<div className='about-cart'>
					<img src={card2} alt='cart-photo' />
					<h5>3. Get your house cleaned</h5>
					<p>
						Nunc maecenas sollicitudin metus tellus mattis sed porttitor cursus
						eleifend.
					</p>
				</div>
			</div>
			<div className='about-btns'>
				<Button
					text={'Get a free quote'}
					color={'primary'}
					padding={'medium'}
				/>
				<Button text={'Get a free quote'} color={'white'} padding={'medium'} />
			</div>
		</div>
	)
}

export default About
