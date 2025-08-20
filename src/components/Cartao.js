function Cartao(props){
    return(
        <div>
            <p>Olá {props.nome}, welcome</p>
            <img src={props.foto} alt="testeteste"/>
            <p>Você trabalha com  {props.prof}!</p>
            <p>Aqui vai um paragrafo </p>
        </div>
    )
}

export default Cartao