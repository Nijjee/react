import { useState } from "react";
function UserCard() {
    const [inputName, setInputName] = useState('');
    const [inputAge, setInputAge] = useState(0);
    
    const [savedName, setSavedName] = useState('');
    const [savedAge, setSavedAge] = useState(0);
    
    function handler(event) {
      event.preventDefault();
      setSavedName(inputName);
      setSavedAge(inputAge);
    }
  
    return (
      <div>
        <div className="card">
          <h2>{savedName}</h2>
          <p>Возраст: {savedAge}</p>
          <form onSubmit={handler}>
              <input
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="Введи имя"
                required="true"
              />
              <input
                type='number'
                value={inputAge}
                onChange={(e) => setInputAge(e.target.value)}
                placeholder="Введи возраст"
                min={5}
                max={100}
              />
  
              <button type='submit'>Сохранить</button>
          </form>
        </div>
        
      </div>
    );
}

export default UserCard
