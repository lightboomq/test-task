import React from 'react';
import s from '../styles/pointEditor.module.css';
function AddPoint({ setData, setPointModal }) {
    const [err, setErr] = React.useState('');

    const saveChanges = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const name = formData.get('name').trim();
        const amount = Number(formData.get('amount'));
        const x = Number(formData.get('x'));
        const y = Number(formData.get('y'));

        if (!name || !amount || !x || !y) return setErr('Все поля обязательны для заполнения');
        if (isNaN(amount) || isNaN(x) || isNaN(y)) return setErr('Количество и координаты должны быть числами');

        setData(prev => {
            const updateData = [...prev, { name, amount, x, y }]
            localStorage.setItem('model', JSON.stringify(updateData));
            return updateData
        })


        setErr('');
        setPointModal('');

    }

    return (
        <form onSubmit={saveChanges} className={s.edit}>
            <button onClick={() => setPointModal('')} className={s.closeEdit} type='button'>X</button>
            <input type="text" name='name' autoComplete='off' placeholder={`Введите name: `} />
            <input type="text" name='amount' autoComplete='off' placeholder={`Введите amount: `} />
            <input type="text" name='x' autoComplete='off' placeholder={`Введите x: `} />
            <input type="text" name='y' autoComplete='off' placeholder={`Введите y: `} />
            <button type='submit'>Сохранить</button>
            <p className={s.err}>{err}</p>
        </form>
    );
};

export default AddPoint;