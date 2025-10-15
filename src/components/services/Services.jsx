import covidImg from '../../assets/covid-bl.png'
import services1 from '../../assets/services (1).png'
import services2 from '../../assets/services (2).png'
import services3 from '../../assets/services (3).png'
import Button from '../buttons/Button'
import './services.css'

function Services() {
	return (
		<div className='services'>
			<div className='services-title'>
				<h3>Our Services</h3>
				<Button color={'white'} text={'Explore services'} padding={'medium'} />
			</div>
			<div className='services-cards'>
				<div className='services-card'>
					<img src={services1} alt='card-photo' />
					<h5>House cleaning</h5>
					<p>
						Lorem ipsum dolor sit amet consecte tur adipiscing elit semper
						dalaracc lacus vel facilisis volutpat est.
					</p>
				</div>
				<div className='services-card'>
					<img src={services2} alt='card-photo' />
					<h5>Office cleaning</h5>
					<p>
						Lorem ipsum dolor sit amet consecte tur adipiscing elit semper
						dalaracc lacus vel facilisis volutpat est.
					</p>
				</div>
				<div className='services-card'>
					<img src={services3} alt='card-photo' />
					<h5>Industrial cleaning</h5>
					<p>
						Lorem ipsum dolor sit amet consecte tur adipiscing elit semper
						dalaracc lacus vel facilisis volutpat est.
					</p>
				</div>
			</div>
			<div className='services-covid'>
				<div className='covid-img'>
					<img src={covidImg} alt='photo-covid' />
				</div>
				<div className='covid-title'>
					<h5>Covid-19 sanitization</h5>
					<h3>We follow guidelines to keep you safe from the COVID-19 virus</h3>
					<p>
						Lobortis mattis odio leo eget mauris met aliquet semper molestie
						sollicitudin congue massa mauris lectus.
					</p>
					<Button
						text={'Get a free quote'}
						color={'primary'}
						padding={'medium'}
					/>
				</div>
			</div>
			<div className='span'></div>
		</div>
	)
}

export default Services
