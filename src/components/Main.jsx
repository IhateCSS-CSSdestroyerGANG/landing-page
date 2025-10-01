import '../css/Main.css'
import vr_img from '../images/mobile/image-interactive.jpg'

function Main(){
    return(
        <section className='main'>
            <div className='main__wrapper'>
                <img className='main__img' src={vr_img} alt="" />
                <div className='main__content'>
                    <h1 className='main__title'>The leader in interactive VR</h1>
                    <p className='main__paragraph'>
                        Founded in 2011, Loopstudios has been producing world-class virtual reality 
                        projects for some of the best companies around the globe. Our award-winning 
                        creations have transformed businesses through digital experiences that bind 
                        to their brand.
                    </p>   
                </div>
                
            </div>  
        </section>
    )
}

export default Main;