import CardCar from '../../components/CardCar';
import CardComment from '../../components/CardComment';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import './styles.css';

export default function Page() {
    return(
        <>
            <Header />
            <main>
                <section id='dsct-cars-container'>
                    <div className='dsct-cars'>
                        <h2>Venha nos visitar</h2>
                        <CardCar />
                        <CardCar />
                    </div>
                </section>
                <section id='dsct-comments-container'>
                    <div className='dsct-comments'>
                        <h2>O que estão dizendo</h2>
                        <CardComment />
                        <CardComment />
                        <CardComment />
                        <CardComment />
                        <CardComment />
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}