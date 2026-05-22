import getText from '../../shared/texts/texts';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';

function Hero() {
	const container = useRef(null);

	useGSAP(
		() => {
			let split = SplitText.create('.gsap-hero', { type: 'words' });

			gsap.from(split.words, {
				opacity: 0,
				duration: 1,
				ease: 'sine.in',
				stagger: 0.1,
				scrollTrigger: '.hero'
			});
		},
		{ scope: container }
	);

	return (
		<>
			<div ref={container}>
				<div className="hero bg-base-100 h-[calc(100vh-47px)] w-[80%] mx-auto">
					<div className="hero-content text-center">
						<div className="max-w-md">
							<h1 className="gsap-hero large-font font-bold">{getText('hero.title')}</h1>
							<p className="gsap-hero py-6 medium-font">{getText('hero.text')}</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default Hero;
