import { useState } from "react"


function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
      <div className="w-full h-screen duration-200"
        style={{ backgroundColor: color }}>
        <div className="fixed flex flex-wrap justify-center bottom-5 inset-x-0  px-2">
          <div className="flex flex-wrap justify-center space-x-5  bg-white rounded-3xl px-3 py-2">
            <button className="outline-none px-9 py-3 rounded-full text-white shadow-lg"
              onClick={() => setColor("red")}
              style={{ backgroundColor: "red" }}>
              Red
            </button>

            <button className="outline-none px-9 py-3 rounded-full text-white shadow-lg"
              onClick={() => setColor("green")}
              style={{ backgroundColor: "green" }}>
              Green
            </button>

            <button className="outline-none px-9 py-3 rounded-full text-white shadow-lg"
              onClick={() => setColor("grey")}
              style={{ backgroundColor: "grey" }}>
              Grey
            </button>

            <button className="outline-none px-9 py-3 rounded-full text-cyan-300 shadow-lg"
              onClick={() => setColor("black")}
              style={{ backgroundColor: "black" }}>
              Black
            </button>

            <button className="outline-none px-9 py-3 rounded-full text-black shadow-lg"
              onClick={() => setColor("cyan")}
              style={{ backgroundColor: "cyan" }}>
              Cyan
            </button>

            <button className="outline-none px-9 py-3 rounded-full text-white shadow-lg"
              onClick={() => setColor("pink")}
              style={{ backgroundColor: "pink" }}>
              Blush
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
