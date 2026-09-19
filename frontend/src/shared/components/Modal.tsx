import getText from '../texts/texts.ts';
import { useEffect } from 'react';
import { useRef } from 'react';

function Modal() {
	let donateModal = useRef<HTMLDialogElement>(null);

	let sleep = async (milliseconds: number) => {
		return new Promise((resolve) => setTimeout(resolve, milliseconds));
	};

	let random = (min: number, max: number) => {
		return Math.floor(min + Math.random() * (max - min));
	};

	useEffect(() => {
		let start = async () => {
			let randomSleepTime = random(10_000, 30_000);
			await sleep(randomSleepTime);

			donateModal.current?.showModal();
		};
		start();
	}, []);

	return (
		<>
			<dialog ref={donateModal} className="modal">
				<div className="modal-box max-w-[400px] border-[1px] border-base-content rounded-lg">
					<h3 className="font-bold medium-font text-center pb-[22px]">{getText('modal.title')}</h3>

					<div className="justify-self-center [zoom:0.75]">
						{/* @ts-expect-error */}
						<stripe-buy-button
							buy-button-id="buy_btn_1UHPV0GW1SYUviE962wSjJcu"
							publishable-key="pk_live_51TiIJyGW1SYUviE9O1YNwPqSEw5KPBJFhcAqQnSpQV71Abrgz5wScc0btJ1fPjRGKZBfpTaGdPgxFQP0TjPSPg8R00DlGTvgnf"
						/>
					</div>
				</div>
				<form method="dialog" className="modal-backdrop">
					<button></button>
				</form>
			</dialog>
		</>
	);
}

export default Modal;
