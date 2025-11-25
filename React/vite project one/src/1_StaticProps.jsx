import { useState } from "react";

function Navigation(props) {

    // let purchased;
     let [purchased,setPurchased ]=  useState(false);

    function clickDownload(price) {
        console.log("Downloaded with $", price);
        setPurchased(true);
        console.log("Bell")
    }
    

    return (
        props.name && <div className="mg">
            <h1>{props.name}</h1>
            <img src={props.image} alt="Cat Image"/>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis doloremque qui expedita?
                Placeat molestias labore hic quaerat laborum error nobis.</p>
            <h2>{props.rating}</h2>
            <button onClick={() => clickDownload(10)}>Download</button>
            <p>{purchased ? "Now purchased" : "Available for purchase"}</p>
            <button onClick={props.delete}>Delete</button>
        </div>
    );
}

export default Navigation;