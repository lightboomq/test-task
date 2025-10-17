import React from 'react';
import logoMap from '../assets/tutzing.svg'
import AddPoint from './AddPoint'
import PointEditor from './PointEditor';
import logoPoint from '../assets/point.svg'
import model from '../model.json';
import s from '../styles/map.module.css';

function Map({ setIsAuth }) {
    const refMap = React.useRef(null)
    const [data, setData] = React.useState(localStorage.getItem('model') ? JSON.parse(localStorage.getItem('model')) : model);
    const [pointModal, setPointModal] = React.useState('');
    const [indexPoint, setIndexPoint] = React.useState(null);
    const [draggingIndex, setDraggingIndex] = React.useState(null);


    const target = (e) => {
        e.stopPropagation();
        const index = Number(e.currentTarget.dataset.i)
        setIndexPoint(index);
        setPointModal('Редактировать точку');
    }

    const start = (e) => {
        const index = Number(e.currentTarget.dataset.i);
        setDraggingIndex(index);
        e.preventDefault();
    }

    const move = React.useCallback((e) => {
        if (draggingIndex === null) return;

        const sizeMap = refMap.current.getBoundingClientRect();
        const sizePoint = 20;

        const x = e.clientX - sizeMap.left;
        const y = e.clientY - sizeMap.top;

        const maxWidthMap = sizeMap.width - sizePoint;
        const maxHeigthMap = sizeMap.height - sizePoint;

        const boundedX = Math.max(sizePoint, Math.min(x, maxWidthMap));
        const boundedY = Math.max(sizePoint, Math.min(y, maxHeigthMap));

        const xPercent = (boundedX / sizeMap.width) * 100;
        const yPercent = (boundedY / sizeMap.height) * 100;

        setData(prev => prev.map((point, i) =>
            i === draggingIndex ? { ...point, x: xPercent, y: yPercent } : point
        ));
    }, [draggingIndex]);


    React.useEffect(() => {
        localStorage.setItem('model', JSON.stringify(data));
    }, [data]);

    const end = React.useCallback(() => {
        setDraggingIndex(null);
    }, []);


    React.useEffect(() => {
        if (draggingIndex !== null) {
            document.addEventListener('mousemove', move);
            document.addEventListener('mouseup', end);

            return () => {
                document.removeEventListener('mousemove', move);
                document.removeEventListener('mouseup', end);
            };
        }
    }, [draggingIndex, move, end]);

    const handleLogout = () => {
        localStorage.removeItem('isAuth');
        setIsAuth(false);
    }
    
    return (
        <>

            <div className={s.wrapperBtn}>
                <button onClick={() => setPointModal('Добавить точку')} type='button'>Добавить точку</button>
                <button onClick={()=>setData(model)} type='button'>Сбросить данные</button>
                <button onClick={handleLogout} type='button' >Выйти</button>
            </div>

            {pointModal === 'Добавить точку' && <AddPoint setData={setData} setPointModal={setPointModal} />}
            {pointModal === 'Редактировать точку' && <PointEditor data={data} setData={setData} indexPoint={indexPoint} setPointModal={setPointModal} />}

            <div ref={refMap} className={s.wrapper}>
                <img className={s.map} src={logoMap} alt="map" />
                <ul className={s.wrapperPoints}>
                    {data.map((point, i) =>
                        <li
                            key={point.x + point.amount + i}
                            onClick={target}
                            onMouseDown={start}
                            data-i={i}
                            className={s.point}
                            style={{
                                left: `${point.x}%`,
                                top: `${point.y}%`,
                            }}
                        >
                            <h4>{point.name}({point.amount})</h4>
                            <img src={logoPoint} alt="point" />
                        </li>)}
                </ul>
            </div>
        </>
    );
};

export default Map;