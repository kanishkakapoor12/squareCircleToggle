import React, { useState } from 'react';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/themes/prism.css';
import './style.css';

export default function App() {
  const [square, setSquare] = useState(true);
  return (
    <div>
      <div
        style={{
          border: 'solid 1px black',
          height: '100px',
          width: '100px',
          borderRadius: square ? '0' : '50%',
        }}
      ></div>
      <br />
      <button onClick={() => setSquare((prev) => !prev)}>
        {square ? 'switch to circle' : 'switch to square'}
      </button>
    </div>
  );
}
