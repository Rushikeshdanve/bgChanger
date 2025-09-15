import React, { useState } from 'react'

const App = () => {
  const [bgColor, setBgColor] = useState('black')
  const colors = ["red", "blue", "green", "purple", "orange", "pink"];

  return (
    <div style={{ backgroundColor: bgColor, minHeight: '100vh', textAlign: 'center', paddingTop: '50px' }}>
      <h1 style={{ color: 'white', marginBottom: '20px' }}>Pick Your Color</h1>
      {colors.map((color, index) => (
        <button 
          key={index} 
          onClick={() => setBgColor(color)}
          style={{
            margin: '10px',
            padding: '10px 20px',
            fontSize: '16px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: color,
            color: 'white',
          }}
        >
          {color}
        </button>
      ))}
    </div>
  )
}

export default App
