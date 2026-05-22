import MainPage from './pages/MainPage';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollToPlugin, ScrollTrigger);

function App() {
	return (
		<>
			<MainPage></MainPage>
		</>
	);
}

export default App;
