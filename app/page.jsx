import Header from "../components/Header";
import Hero from "../components/hero/Hero";
import Navbar from "../components/Navbar";
import LoadingPage from "../components/loading/LoadingPage";
import About from "../components/about/About";




export default function Home() {
  return (
    <LoadingPage> 
      <main>
          <div className="header_parent bg-[#fafafa]">
            <Header/>
            <Hero/>
            <About/>  
          </div>

  


      </main>
    </LoadingPage>
  );
}
// page -> header , hero , about
// header -> headerleft , navbar , headerright
// hero -> heroCard , heromodel
// about(relative) -> title , cards with props , scroll (position absolute)
// 
// 
