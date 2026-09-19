import FAQ from '../modules/FAQ';
import Footer from '../shared/components/Footer';
import Hero from '../modules/Hero';
import KahootBotForm from '../modules/KahootBotForm';
import Modal from '../shared/components/Modal';
import Navbar from '../shared/components/Navbar';

function MainPage() {
	return (
		<>
			<Navbar></Navbar>
			<Hero></Hero>
			<KahootBotForm></KahootBotForm>
			<FAQ></FAQ>
			<Footer></Footer>
			<Modal></Modal>
		</>
	);
}

export default MainPage;
