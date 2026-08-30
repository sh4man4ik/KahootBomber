import FAQ from '../modules/FAQ';
import Footer from '../modules/Footer';
import Hero from '../modules/Hero';
import KahootBotForm from '../modules/KahootBotForm';
import Navbar from '../shared/components/Navbar';

function MainPage() {
	return (
		<>
			<Navbar></Navbar>
			<Hero></Hero>
			<KahootBotForm></KahootBotForm>
			<FAQ></FAQ>
			<Footer></Footer>
		</>
	);
}

export default MainPage;
