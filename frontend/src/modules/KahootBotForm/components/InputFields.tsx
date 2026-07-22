import GardientButton from '../../../shared/components/GardientButton';
import { RiInformationLine } from '@remixicon/react';
import { SplitText } from 'gsap/SplitText';
import getText from '../../../shared/texts/texts';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

function InputFields(props: any) {
	const container = useRef(null);

	useGSAP(
		() => {
			let split = SplitText.create('.gsap-fieldset', { type: 'words' });

			gsap.from(split.words, {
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
				<div className="flex justify-center" id="dataFieldset">
					<fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-xs border p-4 mr-[10%] ml-[10%] small-font">
						<legend className="fieldset-legend">{getText('fieldset.legend')}</legend>

						<div>
							<label className="gsap-fieldset label pb-[5px]">{getText('fieldset.gamePin.label')}</label>
							<input
								type="number"
								className="input validator small-font outline-none"
								required
								placeholder={getText('fieldset.gamePin.placeholder')}
								value={props.gamePin}
								onChange={(event) => props.setGamePin(event.target.value)}
							/>
							<p className="validator-hint">{getText('fieldset.gamePin.validatorHint')}</p>
						</div>

						<div>
							<label className="gsap-fieldset label pb-[5px]">
								{getText('fieldset.botsNumber.label')}
							</label>
							<input
								type="number"
								className="input validator small-font outline-none"
								required
								placeholder={getText('fieldset.botsNumber.placeholder')}
								min="1"
								max="44"
								value={props.botsNumber}
								onChange={(event) => props.setBotsNumber(event.target.value.replace(/^0+/, ''))}
							/>
							<p className="validator-hint">{getText('fieldset.botsNumber.validatorHint')}</p>
						</div>

						<div>
							<div className="flex">
								<label className="gsap-fieldset label pb-[5px]">
									{getText('fieldset.answerTypes.label')}
								</label>

								<div className="tooltip pl-[5px] pt-[1px]" data-tip={getText('fieldset.tooltip')}>
									<RiInformationLine size={16} color="rgba(214,214,214,0.55)" />
								</div>
							</div>
							<select
								defaultValue=""
								onChange={(event) => props.setAnswerTypes(event.target.value)}
								className="select validator small-font outline-none"
							>
								<option value={''} disabled={true}>
									{getText('fieldset.answerTypes.options.pick')}
								</option>
								<option value={'random'}>{getText('fieldset.answerTypes.options.random')}</option>
								<option value={'correct'}>{getText('fieldset.answerTypes.options.correct')}</option>
							</select>
						</div>

						<GardientButton className="mt-4" onClick={props.sendData}>
							{getText('fieldset.button')}
						</GardientButton>
					</fieldset>
				</div>
			</div>
		</>
	);
}

export default InputFields;
