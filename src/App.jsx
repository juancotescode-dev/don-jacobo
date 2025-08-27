import './App.css'
import logo from './assets/web logo.jpg'
import cake from './assets/web3.jpg'
import zepeline from './assets/web7.jpg'
import genovesa from './assets/web2.jpg'
import cobitos from './assets/web1.jpg'
import reposteria from './assets/web4.jpg'
import snacks from './assets/web5.jpg'
import tortas from './assets/web6.jpg'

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
      <main className='bg-[#F7F7F7] pt-2'>
        <section className='flex flex-column items-center justify-center'>
          <img className='w-[95%] rounded-[20px]' src={cake} alt='cake'/>
          <h1 className='absolute text-white top-[42%] text-[60px] font-bold'>Para los gustos, los sabores</h1>
          <h2 className='absolute text-white text-[45px] font-light top-[56%]'>Ahora piña colada</h2>
          <button className='absolute w-[150px] h-[55px] shadow-none text-white bg-red-600 bottom-[20%] rounded-[10px] hover:bg-red-800 duration-150 ease-in-out'>Compra ya</button>
        </section>
        <section className='pt-5'>
          <h2 className='text-center text-[20px] font-bold mb-3'>Carrito de compras</h2>
          
          <div className='grid grid-cols-2 grid-rows-3 gap-y-4 place-items-center p-x-[300px]'>
              <div className='bg-[#E2E1Df] w-[650px] h-[450px] flex flex-col items-center justify-center rounded-[10px] ml-[425px]'>
                <img className='border-white border-2 rounded-full w-[200px] mb-1 mt-1' src={zepeline} alt='zepelina'/>
                <h3 className='text-[16px] font-bold mb-1'>Zepeline</h3>
                <p className='mb-1 text-[14px]'>lorem ipsum dolor sit amet consecteur,adipisicing elt.</p>
                <button className='w-[150px] h-[45px] bg-red-600 rounded-[10px] text-white mb-1 hover:bg-red-800 duration-100 ease-in-out'>Añadir Carrito</button>
              </div>
              <div className='bg-[#E2E1Df] w-[300px] h-[450px] flex flex-col items-center justify-center rounded-[10px] mr-[75px]'>
                <img className='border-white border-2 rounded-full w-[100px] mb-1 mt-1' src={genovesa} alt='genovesa'/>
                <h3 className='text-[16px] font-bold'>Genovesa</h3>
                <p className='mb-1 text-center text-[14px]'>lorem ipsum dolor sit amet consecteur,adipisicing elt.</p>
                <button className='w-[150px] h-[45px] bg-red-600 rounded-[10px] text-white mb-1 hover:bg-red-800 duration-100 ease-in-out'>Añadir Carrito</button>
              </div>
              <div className='bg-[#E2E1Df] w-[300px] h-[450px] flex flex-col items-center justify-center rounded-[10px] ml-[75px]'>
                <img className='border-white border-2 rounded-full w-[100px] mb-1 mt-1' src={cobitos} alt='cobitos'/>
                <h3 className='text-[16px] font-bold'>Cobitos</h3>
                <p className='mb-1 text-[14px] text-center'>lorem ipsum dolor sit amet consecteur,adipisicing elt.</p>
                <button className='w-[150px] h-[45px] bg-red-600 rounded-[10px] text-white mb-1 hover:bg-red-800 duration-100 ease-in-out'>Añadir Carrito</button>
              </div>
              <div className='bg-[#E2E1Df] w-[650px] h-[450px] flex flex-col items-center justify-center rounded-[10px] mr-[425px]'>
                <img className='border-white border-2 rounded-full w-[200px] mb-1 mt-1' src={reposteria} alt='reposteria'/>
                <h3 className='text-[16px] font-bold'>Reposteria</h3>
                <p className='mb-1 text-[14px]'>lorem ipsum dolor sit amet consecteur,adipisicing elt.</p>
                <button className='w-[150px] h-[45px] bg-red-600 rounded-[10px] text-white mb-1 hover:bg-red-800 duration-100 ease-in-out'>Añadir Carrito</button>
              </div>
              <div className='bg-[#E2E1Df] w-[650px] h-[450px] flex flex-col items-center justify-center rounded-[10px] ml-[425px]'>
                <img className='border-white border-2 rounded-full w-[200px] mb-1 mt-1' src={snacks} alt='snacks'/>
                <h3 className='text-[16px] font-bold'>Snacks</h3>
                <p className='mb-1 text-[14px]'>lorem ipsum dolor sit amet consecteur,adipisicing elt.</p>
                <button className='w-[150px] h-[45px] bg-red-600 rounded-[10px] text-white mb-1 hover:bg-red-800 duration-100 ease-in-out'>Añadir Carrito</button>
              </div>
              <div className='bg-[#E2E1Df] w-[300px] h-[450px] flex flex-col items-center justify-center rounded-[10px] mr-[75px]'>
                <img className='border-white border-2 rounded-full w-[100px] mb-1 mt-1' src={tortas} alt='tortas'/>
                <h3 className='text-[16px] font-bold'>Tortas</h3>
                <p className='mb-1 text-[14px] text-center'>lorem ipsum dolor sit amet consecteur,adipisicing elt.</p>
                <button className='w-[150px] h-[45px] bg-red-600 rounded-[10px] text-white mb-1 hover:bg-red-800 duration-100 ease-in-out'>Añadir Carrito</button>
              </div>
          </div>
        </section>
      </main>
      <footer className='pt-5 pb-3 bg-[#F7F7F7] flex items-center justify-center'>
        <div className='flex items-center justify-center p-1 bg-red-800 w-[970px] rounded-full'>
          <p className='text-white'>Copyright © Don Jacobo Postres y Ponqués</p>
        </div>
      </footer>  
    </>
  )
}

export default App
