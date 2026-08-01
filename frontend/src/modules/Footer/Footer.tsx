import { RiDiscordFill, RiGithubFill, RiHandHeartFill, RiMailFill, RiTelegram2Fill } from '@remixicon/react';

import { SplitText } from 'gsap/SplitText';
import getText from '../../shared/texts/texts';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

function Footer() {
	const donationUrl = 'https://buymeacoffee.com/sh4man4ik';
	const telegramUrl = 'https://t.me/sh4man4ikk';
	const discordUrl = 'https://discord.com/users/1263492247681237012';
	const gmailUrl = 'mailto:daniil.ignatjev@gmail.com';
	const githubUrl = 'https://github.com/sh4man4ik/KahootBomber';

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
						<p className="gsap-footer">{getText('footer.text')}</p>
					</aside>
					<nav>
						<div className="grid grid-flow-col gap-5">
							<a className="cursor-pointer" href={donationUrl} target="_blank">
								<RiHandHeartFill size={28} />
							</a>
							<a className="cursor-pointer" href={githubUrl} target="_blank">
								<RiGithubFill size={28} />
							</a>
							<a className="cursor-pointer" href={telegramUrl} target="_blank">
								<RiTelegram2Fill size={28} />
							</a>
							<a className="cursor-pointer" href={discordUrl} target="_blank">
								<RiDiscordFill size={28} />
							</a>
							<a className="cursor-pointer" href={gmailUrl} target="_blank">
								<RiMailFill size={28} />
							</a>
						</div>
					</nav>
				</footer>
			</div>
		</>
	);
}

export default Footer;
