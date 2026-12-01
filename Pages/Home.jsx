import './Home.css';
import { Link } from 'react-router-dom'


function Home()
{

    const Imagem = "fotoUnijorge.png";

    return(
        <div className='container3' >
            <header >
                <h1 className='nameApp' >  UNI-JORGE </h1>
                <br />
                <nav>
                    <ul className='lista' >
                        <Link to='/Evento' className='Links' > EVENTOS  </Link>
                        <Link  className='Links' to='/Login' > LOGIN  </Link>
                    </ul>
                </nav>
            </header>
            <main>
                <img className='Imagem' src={ Imagem } />
            </main>

        </div>
    )
}

export default Home;