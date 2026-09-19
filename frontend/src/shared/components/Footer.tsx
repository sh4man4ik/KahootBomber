import { RiGithubFill, RiHandHeartFill } from '@remixicon/react';

import { SplitText } from 'gsap/SplitText';
import getText from '../../shared/texts/texts';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

function Footer() {
	const githubUrl = 'https://github.com/sh4man4ik/KahootBomber';
	const donationUrl = 'https://donate.stripe.com/eVq5kDctRewCgfsf5l0Ba00';

	const container = useRef(null);

	useGSAP(
		() => {
			let split = SplitText.create('.gsap-footer', { type: 'chars' });

			gsap.from(split.chars, {
				opacity: 0,
				duration: 0.4,
				ease: 'sine.inOut',
				stagger: 0.05,
				scrollTrigger: '.footer'
			});
		},
		{ scope: container }
	);

	return (
		<>
			<div ref={container}>
				<footer className="border-t border-base-300 margin-top footer footer-horizontal footer-center p-[20px] gap-5">
					<aside>
						<div className="flex gap-5 items-center">
							<p className="gsap-footer">{getText('footer.text')}</p>

							<a className="cursor-pointer" href={githubUrl} target="_blank">
								<RiGithubFill size={28} />
							</a>
							<a className="cursor-pointer" href={donationUrl} target="_blank">
								<RiHandHeartFill size={28} />
							</a>
						</div>
					</aside>
				</footer>
			</div>
		</>
	);
}

export default Footer;
