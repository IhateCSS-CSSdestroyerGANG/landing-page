import '../css/Card.css';

function Card({title_first_line, title_second_line, mobile_img, desktop_img}){
    return(
        <div className="card">
            <picture className="card__picture">
                <source media="(min-width: 40rem)" srcSet={desktop_img} />
                <img className="card__img" src={mobile_img} alt="opis obrazka" />
            </picture>
            <div className='card__title'>
                <p className="card__title--first">{title_first_line}</p>
                <p className="card__title--second">{title_second_line}</p>
            </div>
        </div>
    )       
}
export default Card;
