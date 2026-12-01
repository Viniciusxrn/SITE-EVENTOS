import './Login.css'
import { useState } from 'react'
import { useEffect } from 'react';



function Login()
{

   // CRIANDO UM VARÍÁVEL DE ESTADO, CHAMADA USUARIOS, QUE É INICIADA COMO UM VETOR VAZIO. E VOU USAR A FUNÇÃO setUsuarios, PARA IR ATUALIZANDO O VALOR DA VARIÁVEL DE ESTADO.

    const[nome,setNome] = useState();// VOU UAR A FUNÇÃO SETNOME, PARA IR ATUALIZANDO O VALOR DA VARIÁVEL DE ESTADO(NOME);
    const[count, setCount] = useState(0);
    const[cep,setCep] = useState();
    const[api, setApi] = useState();

    // VOU USAR A FUNÇÃO SETEMAIL, PARA ATUALIZAR O VALOR DA VARIÁVEL DE ESTADO(EMAIL)
 // EU TENHO UMA VARIÁVEL SENHA, E VOU USAR A FUNÇÃO setSenha, PARA IR ATUZALIZANDO O VALOR DE SENHA;
    
    // A VARIÁVEL DE ESTADO CEP, VAI SER COMEÇAR COMO VAZIA, VOU USAR A FUNÇÃO SETCEP, PARA IR ATUALIZANDO O VALOR DE CEP.
 
    
    // O MÉTODO (USEREF), É USADO PARA PUXAR A COISA Q ESTÁ ESCRITA DENTRO DO CAMPO DE INSERÇÃO E SALVAR DENTRO DE UMA VARIÁVEL 
     // VOU EXTRAIR O Q ESTÁ DENTRO DO CAMPO E, SALVAR DENTRO DA VARIÁVEL inputSenha.


    

    const handleChange = (event) =>
    {
        setNome(event.target.value);//VOU USAR A FUNÇÃO (SETNOME), PARA IR ATUALIZANDO O VALOR DA VARIÁVEL DE ESTADO(NOME);
    }

    const handleChang = (event) =>
    {
        setCep(event.target.value);
    }
    
    const handleClick = () =>
    {
        let newId = count;
        let newNome = nome;
        let validandoCep = cep.length;
        if(validandoCep == 8)
        {
            const objeto = {
                id : newId,
                nome : newNome,
                cep : cep
            }
            console.log(`ID : ${objeto.id}`);
            console.log(`NOME : ${objeto.nome}`);
            console.log(`CEP : ${objeto.cep}`);
            setCount(count + 1);
        }
    }

    useEffect( () => {
        async function chamadaApi()
        {
            let response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            let newResponse = await response.json();
            console.log(newResponse.bairro);
            setApi(newResponse.bairro);
        }

        chamadaApi();

    } , [count]); // ESTOU INFORMANDO QUE O USEEFFECT VAI RODAR, QUANDO A MINHA VARIÁVEL DE ESTADO COUNT, TER ALGUMA ATUALIZAÇÃO DE ESTADO, OU SEJA, QUANDO SEU VALOR FOR ALTERADO.

    


    return (
        <div className='container4' >
            <div className='form' >
                <input type='text' placeholder='ESCREVA SEU NOME ' onChange={ handleChange }  required />
                <br />
                <input type='text' placeholder='ESCREVA SEU CEP' onChange={ handleChang } required />
                <br />
                <p className='end' >ENDEREÇO : {api} </p>
                <br />
                <button className='btnLogin' onClick={ handleClick } >LOGIN </button>
            </div>
        </div>
    )
}

export default Login;