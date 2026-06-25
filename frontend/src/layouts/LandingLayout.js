import LandingNavbar from "../components/LandingNavbar";


function LandingLayout({children}){


return(

<div>


<LandingNavbar/>


<main>

{children}

</main>


</div>

)

}


export default LandingLayout;
