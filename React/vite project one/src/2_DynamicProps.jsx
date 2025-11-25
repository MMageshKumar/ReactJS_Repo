import { useState } from 'react';
import Navigation from './1_StaticProps'
import image1 from "./assets/image1.jpeg";
import image2 from "./assets/image2.jpeg";
import image3 from "./assets/image3.jpeg";

function DynamicProps() {

    const [My_API_Setup, set_My_API_Setup] = useState([{
        id: 1,
        name: "Mg Power",
        image: image1,
        rating: 3
    }, {
        id: 2,
        name: "Mg Powerful",
        image: image2,
        rating: 2
    }, {
        id: 3,
        name: "Mg Superpower",
        image: image3,
        rating: 5
    }, {
        id: 4,
        name: "Mg Superpower",
        image: image3,
        rating: 5
    }]);
    
    function deleteHandles(id) {
        console.log(id);
        const new_My_API_Setup = My_API_Setup.filter((na) => na.id != id);
        set_My_API_Setup(new_My_API_Setup);
    }

    // My_API_Setup.sort((y, x) => x.rating - y.rating);

    // const Filtered_My_API_Setup = My_API_Setup.filter((na)=> na.rating >= 1)

     const DynamicPropList = My_API_Setup.map((bottle, index) => (
         <Navigation key={index} name={bottle.name}
             image={bottle.image} rating={bottle.rating} hide={bottle.hide} delete={()=>deleteHandles(bottle.id)} />
         ));
        

    return (
        <>{DynamicPropList}</>
    );
}

export default DynamicProps;