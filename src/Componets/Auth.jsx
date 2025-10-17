import React from 'react';
import {useNavigate } from 'react-router-dom';
import s from '../styles/auth.module.css';

function Authorization({setIsAuth}) {
   
    const navigate = useNavigate();
    const [login, setLogin] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [err, setErr] = React.useState('');
  
    const handleAuth = (e) => {
        e.preventDefault();
        if(login === 'test' && password === 'test'){
            localStorage.setItem('isAuth', 'true')
            setIsAuth(true);
            return navigate('/map') 
        }  
        setErr('Не верные данные');
    }
   
    return (
        <form onSubmit={handleAuth} className={s.wrapper}>
            <h3 className={s.regText}>Вход</h3>

            <label className={s.wrapperInput}>
                Логин:
                <input value={login} onChange={e => setLogin(e.target.value)} className={s.input} type='text' />
            </label>

            <label className={s.wrapperInput}>
                Пароль:
                <input
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className={s.input}
                    type='password'
                    autoComplete='off'
                />
            </label>

            <button className={s.btnEnter} type='submit'>
                Войти
            </button>

            <div className={s.error}>{err}</div>
        </form>
    );
}

export default Authorization;
