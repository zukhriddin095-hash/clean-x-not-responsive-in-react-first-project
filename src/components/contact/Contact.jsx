import call from '../../assets/call.png'
import Button from '../buttons/Button'
import './contact.css'
function Contact() {
	return (
		<div className='contact-us'>
			<div className='contact-title'>
				<h1>Contact Us</h1>
				<p>
					In dignissim euismod pretium amet enim a eu nam ut urna accumsan
					pellentesque lacus duis pharetra eutortor.
				</p>
				<div className='contact-call'>
					<img src={call} alt='call-img' />
					<div className='contact-call-title'>
						<h5>Call us now</h5>
						<h3>(414) 567 - 2109</h3>
					</div>
				</div>
				<div className='span-contact'></div>

				<h5>Not convinced yet?</h5>
				<p>
					Massa bibendum consectetur maurisid gravida purus, dolor dui amet
					morbi non nunc urna purus diam.
				</p>
				<Button
					text={'Browse our packages'}
					padding={'medium'}
					color={'white'}
				/>
			</div>
			<div className='contact-inputs'>
				<form class='contact-form'>
					<div class='form-row'>
						<input type='text' placeholder='Full name' />
						<input type='text' placeholder='Phone number' />
					</div>

					<div class='form-row'>
						<input type='text' placeholder='Address' />
						<input type='email' placeholder='Email' />
					</div>

					<div class='form-row'>
						<input type='text' placeholder='Requested service' />
						<input type='text' placeholder='Day of service' />
					</div>

					<textarea placeholder='Add a note'></textarea>

					<Button text={'Submit message'} color={'primary'} padding={'small'} />
				</form>
			</div>
		</div>
	)
}

export default Contact
