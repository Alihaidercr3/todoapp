import { useState, useEffect } from 'react';
import './App.css';


function App() {
  const [name, setName] = useState('');
  const [collecteddata, setCollecteddata] = useState([]);
  const [id, setId] = useState(1);
  const [editId, setEditId] = useState(null);


  useEffect(() => {
    const storedData = localStorage.getItem('collecteddata');
    const parsedData = storedData ? JSON.parse(storedData) : [];
    setCollecteddata(parsedData);


  }, []);

  const handleNameChange = (e) => setName(e.target.value);


  const handleCollected = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Please enter a todo item');
      return;
    }

    let updatedData;
    if (editId ) {

      updatedData = collecteddata.map((data) =>
        data.id === editId ? { ...data, name } : data
      );
      setEditId(null);
    } else {

      const newData = { id, name };
      updatedData = [...collecteddata, newData];
      setId(id + 1);
    }

    
    setCollecteddata(updatedData);
    localStorage.setItem('collecteddata', JSON.stringify(updatedData));
    setName('');
  };

  const handleDelete = (id) => {
    const filteredData = collecteddata.filter((data) => data.id !== id);
    setCollecteddata(filteredData);
    localStorage.setItem('collecteddata', JSON.stringify(filteredData));
  };

  const handleEdit = (data) => {
    setName(data.name);
    setEditId(data.id);
  };

  return (
    <>
      <h1 className='header'>Todo App</h1>
      <hr />
      <form onSubmit={handleCollected}>
        <div className='input'>
          <input
            type='text'
            placeholder='Enter todos...'
            value={name}
            onChange={handleNameChange}
            className='tab'
          />
        </div>
        <button type='submit' className='submit'>
          {editId ? 'Update' : 'Submit'}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <td className='heading'>Todos</td>
          </tr>
        </thead>
        <tbody>
          {collecteddata.map((data) => (
            <tr key={data.id} className='data'>
              <td className='div'>{data.name}</td>
              <td>
                <button className='edit' onClick={() => handleEdit(data)}>
                  Edit
                </button>
              </td>
              <td>
                <button className='delete' onClick={() => handleDelete(data.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
