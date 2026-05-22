import getText from '../../shared/texts/texts';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import GardientButton from './GardientButton';

function Navbar() {
	let handleClick = () => {
		gsap.to(window, {
			duration: 2,
			scrollTo: '#dataFieldset',
			ease: 'expo.out'
		});
	};

	const container = useRef(null);

	useGSAP(
		() => {
			let split = SplitText.create('.gsap-navbar', { type: 'chars' });

			gsap.from(split.chars, {
				opacity: 0,
				duration: 0.5,
				ease: 'sine.in',
				stagger: 0.1,
				scrollTrigger: '.navbar'
			});
		},
		{ scope: container }
	);

	return (
		<>
			<div ref={container}>
				<div className="navbar bg-base-100 border-b border-base-300 flex justify-between">
					<a className="gsap-navbar medium-font font-bold ml-[20px]">{getText('navbar.title')}</a>

					<GardientButton className="mr-[20px]" onClick={handleClick}>
						{getText('hero.button')}
					</GardientButton>
				</div>
			</div>
		</>
	);
}

export default Navbar;
