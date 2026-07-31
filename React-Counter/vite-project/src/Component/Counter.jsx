import React, { useState } from 'react'
import './Counter.css'

const Counter = () => {
    const [count, setCount] = useState(0)

    const handleIncrease = () => {
        setCount(count + 1)
    }
    const handleDecrease = () => {
        if (count > 0) {
            setCount(count - 1)
        }
    }
    const handleReset = () => {
        setCount(0)
    }

    return (
        <div className="counter-card">
            <h1 className="counter-title">Counter</h1>
            <div className="counter-value">{count}</div>
            <div className="button-group">
                <button className="btn btn-increase" onClick={handleIncrease}>Increase</button>
                <button className="btn" disabled={count === 0} onClick={handleReset}>Reset</button>
                <button className="btn btn-decrease" disabled={count === 0} onClick={handleDecrease}>Decrease</button>
            </div>
        </div>
    )
}

export default Counter

