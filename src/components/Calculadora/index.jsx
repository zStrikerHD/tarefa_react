import { useState } from "react";
import style from './calculadora.module.css';

const Calculadora = () => {
    const [altura, setAltura] = useState(0);
    const [peso, setPeso] = useState(0);
    const [nome, setNome] = useState('');
    const [resultado, setResultado] = useState('');

    const alterarNome = (evento) => setNome(evento.target.value);

    const calcularImc = () => {
        if (altura > 0 && peso > 0) {
        const imc = peso / (altura * altura);
        let classificacao = '';

        if (imc <= 18.5) classificacao = 'Abaixo do Peso';
        else if (imc <= 24.9) classificacao = 'Normal';
        else if (imc <= 29.9) classificacao = 'Sobrepeso';
        else if (imc <= 34.9) classificacao = 'Obesidade Grau I';
        else if (imc <= 39.9) classificacao = 'Obesidade Grau II';
        else classificacao = 'Obesidade Grau III';

        setResultado(`Olá ${nome}, seu IMC é ${imc.toFixed(2)} — ${classificacao}`);
        } else {
        setResultado('Preencha altura e peso corretamente!');
        }
    };

    return (
        <div className={style.calculadoraContainer}>
            <div className={style.calculadoraCard}>
                <h1 className={style.calculadoraTitulo}>Calculadora de IMC</h1>
                
                <div className={style.calculadoraForm}>
                    <div className={style.formGrupo}>
                        <label className={style.formLabel}>Nome</label>
                        <input 
                            type="text" 
                            placeholder="Digite seu nome" 
                            onChange={alterarNome}
                            className={style.formInput}
                        />
                    </div>

                    <div className={style.formGrupo}>
                        <label className={style.formLabel}>Altura (m)</label>
                        <input
                            type="number"
                            placeholder="Ex: 1.75"
                            step="0.01"
                            onChange={e => setAltura(parseFloat(e.target.value))}
                            className={style.formInput}
                        />
                    </div>

                    <div className={style.formGrupo}>
                        <label className={style.formLabel}>Peso (kg)</label>
                        <input
                            type="number"
                            placeholder="Ex: 70.5"
                            step="0.1"
                            onChange={e => setPeso(parseFloat(e.target.value))}
                            className={style.formInput}
                        />
                    </div>

                    <button 
                        type="button" 
                        onClick={calcularImc}
                        className={style.btnCalcular}
                    >
                        Calcular IMC
                    </button>

                    {resultado && (
                        <div className={style.resultadoContainer}>
                            <p className={style.resultadoTexto}>{resultado}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Calculadora;