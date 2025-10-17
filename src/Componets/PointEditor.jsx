import React from 'react';
import s from '../styles/pointEditor.module.css';

function PointEditor({ data, setData, indexPoint, setPointModal }) {
    const [err, setErr] = React.useState('');

    const saveChanges = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const name = formData.get('name').trim();
        const amount = formData.get('amount');
        const x = formData.get('x');
        const y = formData.get('y');

        if (!name || !amount || !x || !y) return setErr('Все поля обязательны для заполнения');
        if (isNaN(amount) || isNaN(x) || isNaN(y)) return setErr('Количество и координаты должны быть числами');

        setData(prev => {
            const updateData = Array(prev.length);
            for (let i = 0; i < prev.length; i++) {
                if (i === indexPoint) {
                    updateData[i] = {
                        name: name,
                        amount: Number(amount),
                        x: Number(x),
                        y: Number(y)
                    };
                } else {
                    updateData[i] = prev[i];
                }
            }
            localStorage.setItem('model', JSON.stringify(updateData));
            return updateData;
        });

        setErr('');
        setPointModal('');
    }

    const removePoint = () => {
        setData(prev => {
            const updateData = prev.filter((_, i) => i !== indexPoint);
            localStorage.setItem('model', JSON.stringify(updateData));
            return updateData
        });
        setPointModal('');
    }

    return (
        <form onSubmit={saveChanges} className={s.edit}>
            <button onClick={() => setPointModal('')} className={s.closeEdit} type='button'>X</button>
            <input type="text" name='name' autoComplete='off' placeholder={`Изменить name: ${data[indexPoint]?.name}`} />
            <input type="text" name='amount' autoComplete='off' placeholder={`Изменить amount: ${data[indexPoint]?.amount}`} />
            <input type="text" name='x' autoComplete='off' placeholder={`Изменить x: ${data[indexPoint]?.x}`} />
            <input type="text" name='y' autoComplete='off' placeholder={`Изменить y: ${data[indexPoint]?.y}`} />
            <button type='submit'>Сохранить</button>
            <button onClick={removePoint} type='button'>Удалить локацию</button>
            <p className={s.err}>{err}</p>
        </form>
    );
};

export default PointEditor;