import Header from './components/Header'
import './App.css'
import Slider from './components/Slider'
import SellsAndEarns from './components/SellsAndEarns'
import TopRetailers from './components/TopRetailers'
import SavingAccounts from './components/SavingAccount'
import Loans from './components/Loans'
import Cards from './components/Cards'
import AllTask from './components/AllTask'
import Demat from './components/Demat'
import CompleteProfile from './components/CompleteProfile'
import MembershipPage from './components/MembershipPage'
import Favouritestore from './components/Favouritestore'
import Navbar from './components/Navbar'
import Footer from './components/Footer'


function App() {

  return (
    <>
      <Header/>
      <Slider/>
      <SellsAndEarns/>
      <TopRetailers/>
      <Demat/>
        <SavingAccounts/>
        <Loans/>
        <Cards/>
        <AllTask/>
        <CompleteProfile/>
        <MembershipPage/>
        <Favouritestore/>
           <Navbar/>
        <Footer/>
    </>
  )
}

export default App
