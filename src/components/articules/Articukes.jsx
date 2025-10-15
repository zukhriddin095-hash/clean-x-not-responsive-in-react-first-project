import cardImg from '../../assets/Frame (1).png'
import cardImg1 from '../../assets/Frame (2).png'
import Button from '../buttons/Button'
import './articules.css'

function Articukes() {
	return (
		<div className='articles'>
			<div className='title-btn'>
				<h3>Articles & resources</h3>
				<div className='btn'>
					<Button
						text={'Get a free quote'}
						color={'primary'}
						padding={'medium'}
					/>
					<Button text={'Browse articles'} color={'white'} padding={'medium'} />
				</div>
			</div>
			<div className='articles-cards'>
				<div className='articles-card'>
					<div className='articles-card-img'>
						<img src={cardImg} alt='card-img' />
					</div>
					<div className='articles-card-title'>
						<h3>
							8 best vacuum cleaners to clean any mess for your home in 2022
						</h3>
						<p>
							Lorem ipsum dolor sit amet conse ctetur adip iscing elit justo
							quis odio sit sit ac port titor sit males.
						</p>
						<h5>Jan 28, 2022</h5>
					</div>
				</div>
				<div className='articles-card'>
					<div className='articles-card-img'>
						<img src={cardImg1} alt='card-img' />
					</div>
					<div className='articles-card-title'>
						<h3>How to properly disinfect your phone and other electronics</h3>
						<p>
							Lorem ipsum dolor sit amet conse ctetur adip iscing elit justo
							quis odio sit sit ac port titor sit males.
						</p>
						<h5>Feb 1, 2022</h5>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Articukes
