import CardCar from '../../components/CardCar';
import Header from '../../components/Header';
import './styles.css';

export default function Page() {
    return(
        <>
            <Header />
            <main>
                <section className='dsct-cars'>
                    <h2>Venha nos visitar</h2>
                    <CardCar />
                    <CardCar />
                </section>
            </main>
        </>
    );
}