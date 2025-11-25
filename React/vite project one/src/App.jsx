import './App.css'
import Navigation from './1_StaticProps'
import DynamicProps from './2_DynamicProps';
import image1 from "./assets/image1.jpeg";
import image2 from "./assets/image2.jpeg";
import image3 from "./assets/image3.jpeg";

function App() {

  return (
    <>
      {/* //1_StaticProps */}
      <Navigation name="Mg Power" image={image1} hide={true} />
      <Navigation name="Mg Powerful" image={image2} hide={true} />
      <Navigation name="Mg Superpower" image={image3} hide="true" />
      
      {/* //2_DynamicProps */}
     <DynamicProps/>
    </>

  )
}

export default App;
