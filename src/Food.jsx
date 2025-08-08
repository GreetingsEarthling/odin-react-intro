import './Food.css';
import steakImg from './assets/steak.jpg';
import pizzaImg from './assets/pizza.webp';
import hotdogImg from './assets/hotdog.jpg';

function JasonsFavFood() {
    return (
        <>
           <h1 className="food-header">Jasons Favorite Food</h1>
           <div className="food-images">
                <img src={steakImg} />
                <img src={pizzaImg} />
                <img src={hotdogImg} /> 
            </div> 
            <h3 className="food-header">Backstory</h3>
            <p className="food-p">For pizza and hotdogs, the story is super simple. Growing up in 
                South Central Los Angeles, food stands were EVERYWHERE. And from these
                stands, the best aroma always came from those who served hotdogs. HUGE FAN.
            </p>
            <p className="food-p"> As for pizza, since elementary my dad would bring 2 boxes of pizza for my family
                and I to eat every Friday to celebrate closing off a successful week at school.
            </p>
            <p className="food-p">
                For steak, I actually didn't get to try it until recently as I became more serious
                about my fitness goals. High protein, lower end of calories is exactly my thing.
                While tasting amazing.
            </p>

        
        </>
    )
}

export default JasonsFavFood;