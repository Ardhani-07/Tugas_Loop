// import cici from './images/cici.jpg'
// import brody from './images/ireng.jpg'
// import cartethyia from './images/wuwa.jpg'

// function Gambar(props) {
//   return (
//     <>
//       <img src={props.name} style={{width : '200px', borderRadius : '10px'}} />
//     </>
//   )
// }

// function App() {
//   return (
//     <>
//     <h1>BELAJAR MENJADI SIGMA</h1>
//       <Gambar name={cici} />
//       <Gambar name={brody} />
//       <Gambar name={cartethyia} />
//     </>
//   )
// }


// belajar looping

// function App() {
//   const users = ['Cici', 'Brody', 'Cartethyia', 'Alvin', 'Rangga', 'Prayoga'];

//   return (
//     <>
//       <h1 className="text-danger text-center mt-3">Daftar Nama User</h1>
//       <h2></h2>
//       <hr />

//       <ul>
//         {users.map((user, index) => (
//           <li key={index} className="list-group-item">
//             {user}
//           </li>
//         ))}
//       </ul>
//     </>
//   )

// }


// looping mneggunakana object

// function App() {
//   const products = [
//     {id: 1, name: 'Laptop', price: 10000000},
//     {id: 2, name: 'Mouse', price: 200000},
//     {id: 5, name: 'Keyboard', price: 500000},
//   ]

//   return (
//     <div>
//       {products.map((product) => (
//         <div key={product.id}>
//           <h3>{product.name}</h3>
//           <p>Rp {product.price.toLocaleString()}</p>
//         </div>
//       ))}



//       <h1 className="text-danger">belajar Looping</h1>
//       <h3>Daftar Produk</h3>
//       <table className="table-borders">
//       <thead>
//         <tr className="bg-dark text-light">
//           <td>No</td>
//           <td>Harga</td>
//           <td>Jumlah</td>
//         </tr>
//       </thead>
//       <tbody>
//         <tr>
//           <td>1</td>
//           <td>Laptop</td>
//           <td>10000000</td>
//         </tr>
//       </tbody>
//       </table>
//     </div>
//   )
// }

import cici from './images/cici.jpg'
import brody from './images/ireng.jpg'
import cartethyia from './images/wuwa.jpg'
import granger from './images/granger.jpg'
import guin from './images/guin.jpg'
import franco from './images/franco.jpg'

function App() {

  const Gambar = [
    {id: 1, name: 'cici', src: cici},
    {id: 2, name: 'brody', src: brody},
    {id: 3, name: 'cartethyia', src: cartethyia},
    {id: 4, name: 'granger', src: granger},
    {id: 5, name: 'guin', src: guin},
    {id: 6, name: 'franco', src: franco}
  ]
  return (
    <div className="align-item bg-dark">
      <h1 className="text-center text-danger mt-3">Gambar Hero ML</h1>
      <hr />

      <div className="container">
        <div className="row justify-content-center">
          {Gambar.slice(0, 3).map((img) => (
            <div key={img.id} className="col-md-3 mb-4">
              <div className="card bg-white border-3 border-white shadow">
                <img src={img.src} alt={img.name} className="card-img-top rounded" />
                <div className="card-body text-center">
                  <h3 className="card-title">{img.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="container">
        <div className="row justify-content-center">
          {Gambar.slice(3, 6).map((img) => (
            <div key={img.id} className="col-md-3 mb-4">
              <div className="card bg-white border-3 border-white shadow">
                <img src={img.src} alt={img.name} className="card-img-top rounded" />
                <div className="card-body text-center">
                  <h3 className="card-title">{img.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}



export default App;