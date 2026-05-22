import getText from '../../../shared/texts/texts';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';

function ResultPanel(props: any) {
	const container = useRef(null);

	useGSAP(
		() => {
			let split = SplitText.create('.gsap-fieldset', { type: 'lines' });

			gsap.from(split.lines, {
				opacity: 0,
				duration: 1,
				ease: 'sine.in',
				stagger: 0.1,
				scrollTrigger: '.fieldset'
			});
		},
		{ scope: container }
	);

	return (
		<>
			<div ref={container}>
				<div className="flex justify-center margin-top" id="dataFieldset">
					<fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-xs border p-4 mr-[10%] ml-[10%] small-font">
						<legend className="fieldset-legend">{getText('result.legend')}</legend>

						<p className="gsap-fieldset small-font">{getText('result.text')}</p>

						<button className="btn btn-outline mt-4 small-font" onClick={props.removeData}>
							{getText('result.removeBotsButton')}
						</button>
					</fieldset>
				</div>
			</div>
		</>
	);
}

export default ResultPanel;
