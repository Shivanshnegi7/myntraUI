import React, {useState} from "react";
import reactDom from "react-dom/client";
import Header from "./component/header";
import Card from "./component/body";
import Footer from "./component/footer";
import dummydata from "./utils/dummy";


function App(){

     let [sorted_data,setsorted_data]= useState(dummydata);

    function sortdata(){
        sorted_data.sort((a,b)=>a.price-b.price);
        // setsorted_data(sorted_data);  if you exe this , sorting has happened but it wont be visible in ui becoz useState check value in stack and here value is changed in heap in stack address remain same and thats why sorting wont be displayed
        setsorted_data([...sorted_data]); // here , we create a clone or a new array and its address will be different than the non sorted array and thats why it will be displayed in ui

    }
return(
    <>
    <Header onsort={sortdata}/>
    {/* <button onClick={sortdata}>sort by price</button> have created this in header  */}
    <div style={{display:"flex",flexWrap:"wrap", justifyContent:"center" , backgroundColor:"rgba(219, 216, 216, 0.947)"}}>
    {          //in jsx you cann't iterate simply by loop beacuse lopp does not return any value where as map return array
       sorted_data.map((value,index)=> <Card key={value.id} cloth={value.cloth} offer={value.offer} price={value.price} img={value.img}/> )
    }
    {/*  array.map((value,index,array)) */ }
    </div>
    <Footer/>
    </>
)
}

const Root = reactDom.createRoot(document.getElementById('root'));
Root.render(<App/>);