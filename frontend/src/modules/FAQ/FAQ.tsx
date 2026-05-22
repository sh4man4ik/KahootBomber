import getText from '../../shared/texts/texts';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';

function FAQ() {
	const container = useRef(null);

	useGSAP(
		() => {
			let split = SplitText.create('.gsap-faq', { type: 'words' });

			gsap.from(split.words, {
				opacity: 0,
				duration: 0.2,
				ease: 'sine.in',
				stagger: 0.1,
				scrollTrigger: '.collapse'
			});
		},
		{ scope: container }
	);

	return (
		<>
			<div ref={container}>
				<div className="margin-top w-[80%] max-w-xl mx-auto">
					<div className="collapse collapse-arrow bg-base-100 border border-base-300">
						<input type="radio" name="my-accordion-2" defaultChecked />
						<div className="gsap-faq collapse-title font-semibold medium-font">
							{getText('FAQ.firstQuestion.title')}
						</div>
						<div className="collapse-content small-font">{getText('FAQ.firstQuestion.text')}</div>
					</div>
					<div className="collapse collapse-arrow bg-base-100 border border-base-300">
						<input type="radio" name="my-accordion-2" />
						<div className="gsap-faq collapse-title font-semibold medium-font">
							{getText('FAQ.secondQuestion.title')}
						</div>
						<div className="collapse-content small-font">{getText('FAQ.secondQuestion.text')}</div>
					</div>
					<div className="collapse collapse-arrow bg-base-100 border border-base-300">
						<input type="radio" name="my-accordion-2" />
						<div className="gsap-faq collapse-title font-semibold medium-font">
							{getText('FAQ.thirdQuestion.title')}
						</div>
						<div className="collapse-content small-font">{getText('FAQ.thirdQuestion.text')}</div>
					</div>
					<div className="collapse collapse-arrow bg-base-100 border border-base-300">
						<input type="radio" name="my-accordion-2" />
						<div className="gsap-faq collapse-title font-semibold medium-font">
							{getText('FAQ.fourthQuestion.title')}
						</div>
						<div className="collapse-content small-font">{getText('FAQ.fourthQuestion.text')}</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default FAQ;
