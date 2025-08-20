import style from './app.module.scss';

export default function App() {

    const texts = [
        {id: 1, text: 'hello world'},
        {id: 2, text: 'hello world'},
        {id: 3, text: 'hello world'},
        {id: 4, text: 'hello world'},
        {id: 5, text: 'hello world134'},
    ]

    const handler = (text) => {
        alert(text)
    }
     const handlerWithout = () => {
        alert("text")
    }
  return (
    <div className={style.main_container}>
        <div>
            <h1>Hello</h1>
            <h1>Hello</h1>
            <h1>Hello</h1>
            <h1>Hello</h1>
            <h1>Hello</h1>
        </div>

        <div>
            {
            texts && 
                texts.map((item, index) => (
                    <h2 key={index}>{item.text}</h2>
                ))
            }
        </div>
        
        <input type="text" onChange={(e) => {console.log(e.target.value)}} />
        
        <button onClick={() => {alert('hello')}}>Plus</button>

        <button onClick={() => handler('new Text')}>Hello</button>

        <button onClick={handlerWithout}>HelloWithout</button>
    </div>
  )
}
