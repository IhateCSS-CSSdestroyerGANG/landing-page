import Card from './Card.jsx';
import '../css/CardsGrid.css';

// mobile
import mobile_curiosity from '../images/mobile/image-curiosity.jpg'
import mobile_earth from '../images/mobile/image-deep-earth.jpg'
import mobile_fisheye from '../images/mobile/image-fisheye.jpg'
import mobile_from_above from '../images/mobile/image-from-above.jpg'
import mobile_grid from '../images/mobile/image-grid.jpg'
import mobile_night_arcade from '../images/mobile/image-night-arcade.jpg'
import mobile_pocket_borealis from '../images/mobile/image-pocket-borealis.jpg'
import mobile_soccer_team from '../images/mobile/image-soccer-team.jpg'

// desktop
import desktop_curiosity from '../images/desktop/image-curiosity.jpg'
import desktop_earth from '../images/desktop/image-deep-earth.jpg'
import desktop_fisheye from '../images/desktop/image-fisheye.jpg'
import desktop_from_above from '../images/desktop/image-from-above.jpg'
import desktop_grid from '../images/desktop/image-grid.jpg'
import desktop_night_arcade from '../images/desktop/image-night-arcade.jpg'
import desktop_pocket_borealis from '../images/desktop/image-pocket-borealis.jpg'
import desktop_soccer_team from '../images/desktop/image-soccer-team.jpg'


function CardsGrid(){

    const cardData = [
        {
            id: 1,
            title_first_line: "Deep",
            title_second_line: "earth",
            mobile_img: mobile_earth,
            desktop_img: desktop_earth,
        },
        {
            id: 2,
            title_first_line: "Night",
            title_second_line: "arcade",
            mobile_img: mobile_night_arcade,
            desktop_img: desktop_night_arcade,
        },
        {
            id: 3,
            title_first_line: "Soccer",
            title_second_line: "team VR",
            mobile_img: mobile_soccer_team,
            desktop_img: desktop_soccer_team,
        },
        {
            id: 4,
            title_first_line: "The",
            title_second_line: "grid",
            mobile_img: mobile_grid,
            desktop_img: desktop_grid,
        },
        {
            id: 5,
            title_first_line: "From up",
            title_second_line: "above VR",
            mobile_img: mobile_from_above,
            desktop_img: desktop_from_above,
        },
        {
            id: 6,
            title_first_line: "Pocket",
            title_second_line: "borealis",
            mobile_img: mobile_pocket_borealis,
            desktop_img: desktop_pocket_borealis,
        },
        {
            id: 7,
            title_first_line: "The",
            title_second_line: "curiosity",
            mobile_img: mobile_curiosity,
            desktop_img: desktop_curiosity,
        },
        {
            id: 8,
            title_first_line: "Make it",
            title_second_line: "fisheye",
            mobile_img: mobile_fisheye,
            desktop_img: desktop_fisheye,
        },
    ]

    const cardList = cardData.map((item)=>{
        return(
            <Card 
                key={item.id} 
                title_first_line={item.title_first_line} 
                title_second_line={item.title_second_line}
                mobile_img={item.mobile_img} 
                desktop_img={item.desktop_img}>
            </Card>
        );
    });

    return(
        <section className='cards__grid'>
            <div className='cards__wrapper'>
                <h1 className='cards__title'>Our creations</h1>
                <div className='cards__list'>
                    {cardList}
                </div>
                <div  className='cards__button'>See all</div>
            </div>
        </section>
    )
}

export default CardsGrid;