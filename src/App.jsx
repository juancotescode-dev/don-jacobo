import './App.css'
import Pagina from './pages/inicio'
import logo from './assets/web logo.jpg'

function App() {

  return (
    <>
      <header className='flex flex-row items-center justify-between bg-[#F7F7F7] p-4'>
        <img className='w-[250px] ml-6' src={logo} alt='logo'/>
        <nav className='text-[18px] mt-[120px]'>
          <a className='py-3 px-6 mr-6 bg-transparent hover:bg-red-800 text-xl text-blue-600 hover:text-white rounded-[15px] duration-150 ease-in-out' href='#'>Menu</a>
          <a className='py-3 px-6 mr-6 bg-transparent hover:bg-red-800 text-xl text-blue-600 hover:text-white rounded-[15px] duration-150 ease-in-out' href='#'>Categorias</a>
          <a className='py-3 px-6 mr-6 bg-transparent hover:bg-red-800 text-xl text-blue-600 hover:text-white rounded-[15px] duration-150 ease-in-out' href='#'>Puntos de venta Oficiales</a>
          <a className='py-3 px-6 mr-[120px] bg-transparent hover:bg-red-800 text-xl text-blue-600 hover:text-white rounded-[15px] duration-150 ease-in-out' href='#'>Blog</a>
        </nav>
      </header>

      <Pagina/>

      <footer className='pt-5 pb-3 bg-[#F7F7F7] flex items-center justify-center'>
        <div className='flex items-center justify-center p-1 bg-red-800 w-[970px] rounded-full'>
          <p className='text-white'>Copyright © Don Jacobo Postres y Ponqués</p>
        </div>
      </footer>  
    </>
  )
}

export default App
