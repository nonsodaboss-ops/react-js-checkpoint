function App() {

  return (
    <>
      <div className="App">
        <nav className='flex justify-around bg-amber-200 p-10 text-2xl'>
          <a href="">Home</a>
          <a href="">Contact</a>
          <a href="">About</a>
        </nav>
        <h1 className='text-center pt-7 text-5xl'>My special cards</h1>
        <div className="flex justify-center gap-6 mt-8">
          <div className="bg-gray-200 shadow-lg rounded-lg p-6 w-64 text-center">
            <img src="https://tse3.mm.bing.net/th/id/OIP.91d2zhRkNYzcvczAOFDA1wHaGw?w=1000&h=912&rs=1&pid=ImgDetMain&o=7&rm=3" className='h-50 rounded-xl' alt="" />
            <h3 className="text-lg font-bold pt-2">Fire</h3>
            <p className="text-gray-600"> Embodies passion, energy, and transformation.</p>
          </div>

          <div className="bg-gray-200 shadow-lg rounded-lg p-6 w-64 text-center">
            <img src="https://img.freepik.com/premium-photo/water-element-hands-dark-background-abstraction_990095-3564.jpg" className='h-50 rounded-xl' alt="" />
            <h3 className="text-lg font-bold pt-2">Water</h3>
            <p className="text-gray-600">Represents flow, life, wisdom, change, and rebirth.</p>
          </div>

          <div className="bg-gray-200 shadow-xl rounded-lg p-6 w-64 text-center">
            <img src="https://wallpaperaccess.com/full/567845.png" className='h-50 rounded-xl' alt="" />
            <h3 className="text-lg font-bold pt-2">Air</h3>
            <p className="text-gray-600"> Associated with thought, creativity, and freedom.</p>
          </div>
        </div>
    

      </div>
    </>
  )
}

export default App
