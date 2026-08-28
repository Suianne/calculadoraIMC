import { useState } from 'react'
import './App.css'

function App() {
    const [nome, setNome] = useState('');
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');
    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState('');

    function classificarIMC(imc){
        if (imc < 18.5) {
            return 'Abaixo do peso';
        } 
        else if (imc >= 18.5 && imc < 25) {
            return 'Peso ideal';
        }
        else if (imc >= 25 && imc < 30) {
            return 'Sobrepeso';
        } 
        else if (imc >= 30 && imc < 35) {
            return 'Obesidade grau I';
        }
        else if (imc >= 35 && imc < 40) {
            return 'Obesidade grau II';
        }
        else {
            return 'Obesidade grau III';
        }
    }

    function calcularIMC(evento) {
        evento.preventDefault();
        const pesoConvertido = Number(peso.replace(',', '.'));
        const alturaConvertida = Number(altura.replace(',', '.'));

        if (nome.trim() == '' || pesoConvertido <= 0 || alturaConvertida <= 0) {
            setErro('Preencha com valores válidos');
            setResultado(null);
            return;
        }

        const imcCalculado = pesoConvertido / (alturaConvertida * alturaConvertida);

        setResultado({
            valor: imcCalculado.toFixed(2),
            classificacao: classificarIMC(imcCalculado)
        });
        setErro('');
    }

    function limpaForm(){
        setNome('');
        setPeso('');
        setAltura('');
        setResultado(null);
        setErro('');
    }

    return (
        <main>
            <h1>Calculadora de IMC</h1>
            <p className='Intoducao'>Informe seu peso e altura para calcular o IMC</p>

            <form onSubmit={calcularIMC}>
                <div className='campo'>
                    <input id='nome' type='text' placeholder='Digite seu nome' value={nome} onChange={(evento) => setNome(evento.target.value)}/>
                    <br/>
                    <input id='peso' type='text' placeholder='Digite seu peso Ex.:86,5' value={peso} onChange={(evento) => setPeso(evento.target.value)}/>
                    <br/>
                    <input id='altura' type='text' placeholder='Digite sua altura Ex.:1,85' value={altura} onChange={(evento) => setAltura(evento.target.value)}/>
                </div>
                <div className='botoes'>
                    <button type='submit'>
                        Calcular IMC
                    </button>
                    <br/>
                    <button type='button' onClick={limpaForm}>
                        Limpar
                    </button>
                </div>
                {erro && <p className='erro'>{erro}</p>}
                {resultado && (
                    <section className='resultado'>
                        <h2>Resultado</h2>
                        <br/>
                        <p> Olá, <strong>{nome}</strong>! </p>
                        <br/>
                        <p>Seu IMC é <strong>{resultado.valor}</strong> Kg/m²</p>
                        <br/>
                        <p>
                            Classificação: {resultado.classificacao}
                        </p>
                    </section>
                )}
            </form>
        </main>
    );
}

export default App